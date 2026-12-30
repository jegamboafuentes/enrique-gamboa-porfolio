import express from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";
import { PAGE_META, resolveTabFromPath } from "./src/pageMeta";

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function getBaseOrigin(req: express.Request): string {
  const forwardedProto = req.headers["x-forwarded-proto"];
  const proto = Array.isArray(forwardedProto)
    ? forwardedProto[0]
    : (forwardedProto || req.protocol || "https").split(",")[0].trim();
  const forwardedHost = req.headers["x-forwarded-host"] || req.headers.host;
  const host = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost || "")
    .split(",")[0]
    .trim();

  if (host && !/^localhost(?::\d+)?$/i.test(host) && !/^127\.0\.0\.1(?::\d+)?$/.test(host)) {
    return `${proto}://${host}`;
  }
  if (process.env.APP_URL) {
    return process.env.APP_URL.replace(/\/+$/, "");
  }
  return host ? `${proto}://${host}` : "https://enriquegamboa.info";
}

function extractRssTag(itemXml: string, tag: string): string {
  const escapedTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const cdataMatch = new RegExp(
    `<${escapedTag}><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${escapedTag}>`
  ).exec(itemXml);
  if (cdataMatch) return cdataMatch[1];
  const plainMatch = new RegExp(`<${escapedTag}>([\\s\\S]*?)<\\/${escapedTag}>`).exec(itemXml);
  return plainMatch ? plainMatch[1] : "";
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)));
}

function extractFirstImageSrc(html: string): string | null {
  const match = /<img\b[^>]*\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/i.exec(html);
  const src = match ? (match[1] || match[2] || "").trim() : "";
  return src || null;
}

function extractMediumSnippet(html: string): string {
  const snippetMatch =
    /<p\b[^>]*class="[^"]*medium-feed-snippet[^"]*"[^>]*>([\s\S]*?)<\/p>/i.exec(html);
  const source = snippetMatch ? snippetMatch[1] : html;
  const cleanText = decodeHtmlEntities(source.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
  if (!cleanText) return "";
  return cleanText.length > 150 ? `${cleanText.substring(0, 150)}...` : cleanText;
}

function injectPageMeta(html: string, pathname: string, origin: string): string {
  const tabId = resolveTabFromPath(pathname);
  const meta = PAGE_META[tabId];
  const canonicalUrl = `${origin}${meta.path}`;
  const absoluteOgImage = `${origin}${meta.ogImage}`;

  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeCanonical = escapeHtmlAttr(canonicalUrl);
  const safeImage = escapeHtmlAttr(absoluteOgImage);
  const safeAlt = escapeHtmlAttr(meta.ogImageAlt);
  const safeType = escapeHtmlAttr(meta.ogType);

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${safeCanonical}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${safeType}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${safeImage}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${safeAlt}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${safeImage}" />`
    )
    .replace(
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image:alt" content="${safeAlt}" />`
    );
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // GitHub API proxy
  app.get("/api/github", async (req, res) => {
    try {
      const response = await fetch("https://api.github.com/users/jegamboafuentes/repos?sort=updated&direction=desc&per_page=100");
      if (!response.ok) throw new Error(`GitHub API responded with status: ${response.status}`);
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Error fetching GitHub repos:", error);
      res.status(500).json({ error: "Failed to fetch GitHub data" });
    }
  });

  // Verified historical archive for older Medium articles beyond Medium's 10-post RSS feed cap.
  // Live RSS data always takes precedence when an article is present in the feed.
  const MEDIUM_ARCHIVE_BY_ID: Record<string, {
    title: string;
    description: string;
    mainImage: string | null;
    link: string;
    categories: string[];
    pubDate: string;
  }> = {
    "34fab944e78d": {
      title: "🚀 Our Epic Win at the MIT Bitcoin Hackathon 2024! 🎉",
      description: "Our team built Lightning Bounties and won first place in Track 1 at the MIT Bitcoin Hackathon 2024, using GitHub Actions and the Lightning Network to reward open-source contributions.",
      mainImage: "https://miro.medium.com/v2/resize:fit:1200/1*ABetlejazdTYsIvW-VeHEw.jpeg",
      link: "https://jegamboafuentes.medium.com/our-epic-win-at-the-mit-bitcoin-hackathon-2024-34fab944e78d",
      categories: ["bitcoin", "lightning-network", "mit-hackathon", "github-actions"],
      pubDate: "2024-05-05T12:00:00.000Z",
    },
    "51b23fdfc834": {
      title: "How I Programmed My Apple Watch ⌚to Automatically MINT an NFT with the Action Button 🌟",
      description: "In an era where technology seamlessly integrates into our lives, I’ve embarked on a fascinating project that combines Apple Shortcuts, Zapier, DALL-E 3, and Crossmint APIs...",
      mainImage: "https://miro.medium.com/v2/resize:fit:1200/1*1-lzVhHTQYjsorkHoSiseg.png",
      link: "https://jegamboafuentes.medium.com/how-i-programmed-my-apple-watch-to-automatically-mint-an-nft-with-the-action-button-51b23fdfc834",
      categories: ["apple-watch", "nft", "zapier", "dall-e-3", "web3"],
      pubDate: "2024-03-06T18:32:50.000Z",
    },
    "66156e450339": {
      title: "A Hackathon Tale: Turning Internet Text into Visual Stories with Text-to-Image-Phi2",
      description: "A hackathon project utilizing Microsoft's Phi-2 small language model as a bridge to transform internet text into visual stories with generative text-to-image AI...",
      mainImage: "https://miro.medium.com/v2/resize:fit:1200/1*R5ffzUHdAEeLImuq5ua4ng.png",
      link: "https://jegamboafuentes.medium.com/a-hackathon-tale-turning-internet-text-into-visual-stories-with-text-to-image-phi2-66156e450339",
      categories: ["hackathon", "phi-2", "generative-ai", "text-to-image"],
      pubDate: "2024-02-15T04:13:22.000Z",
    },
    "cd427f05cfac": {
      title: "Unveiling Satosh-E: Fusing AI Imagery with Lightning Network Micro-payments at MIT Bitcoin Hackathon",
      description: "Fusing AI-generated imagery with Bitcoin Lightning Network micro-payments in a hackathon project built at the MIT Bitcoin Hackathon...",
      mainImage: "https://miro.medium.com/v2/resize:fit:1200/1*IH9VttenKEqVKpOgerDyLQ.jpeg",
      link: "https://jegamboafuentes.medium.com/unveiling-satosh-e-fusing-ai-imagery-with-lightning-network-micro-payments-at-mit-bitcoin-cd427f05cfac",
      categories: ["bitcoin", "lightning-network", "generative-ai", "mit-hackathon"],
      pubDate: "2023-10-05T15:44:30.000Z",
    },
    "6b8f5fe900d5": {
      title: "My Exciting Journey at the Google Cloud Vertex AI Hackathon 2023 🏆",
      description: "We created a Chrome Extension powered by Google Cloud Vertex AI and PaLM 2 that automatically creates tweets from any text on the web...",
      mainImage: "https://miro.medium.com/v2/resize:fit:700/1*twHMLyhaP3IpkZqvEw3Scg.png",
      link: "https://jegamboafuentes.medium.com/my-exciting-journey-at-the-google-cloud-vertex-ai-hackathon-2023-6b8f5fe900d5",
      categories: ["google-cloud", "vertex-ai", "hackathon", "chrome-extension"],
      pubDate: "2023-07-10T12:00:00.000Z",
    },
    "9b7bb30a25a0": {
      title: "Add a Touch of Magic to Your Desk 🪄⌨️",
      description: "Adafruit PyRuler as a Customizable Hotkey Keyboard! Ever wished for a magic wand to instantly control your PC's shortcuts and workflows from your desk...",
      mainImage: "https://miro.medium.com/v2/1*-y-EOziwwBp2vFkIlaRz3A.jpeg",
      link: "https://jegamboafuentes.medium.com/add-a-touch-of-magic-to-your-desk-%EF%B8%8F-9b7bb30a25a0",
      categories: ["adafruit", "hardware", "iot", "diy", "python"],
      pubDate: "2023-05-26T12:00:00.000Z",
    },
    "1b4d1ebad742": {
      title: "🚀 Powering Your Dashboards with OpenAI API",
      description: "A Power BI custom visual for natural language processing (NLP) analysis of your data powered directly by the OpenAI API...",
      mainImage: "https://miro.medium.com/v2/resize:fit:700/1*cH0RzgK6D9RKc40WpVWPBg.png",
      link: "https://jegamboafuentes.medium.com/powering-your-dashboards-with-openai-api-1b4d1ebad742",
      categories: ["openai", "power-bi", "nlp", "data-analytics"],
      pubDate: "2023-05-25T12:00:00.000Z",
    },
    "28bfded312c0": {
      title: "I created my own subway arrival board with real-time data to not miss my train anymore.",
      description: "Building a custom real-time MBTA subway arrival board using Matrix Portal, Python, and live public transit API data so I never miss my train...",
      mainImage: "https://miro.medium.com/v2/resize:fit:700/1*XI8J5BgmNh4ubyOabupwsQ.jpeg",
      link: "https://jegamboafuentes.medium.com/i-created-my-own-subway-arrival-board-with-real-time-data-to-dont-miss-my-train-anymore-28bfded312c0",
      categories: ["iot", "mbta", "python", "matrix-portal", "boston"],
      pubDate: "2022-04-06T12:00:00.000Z",
    },
    "8ab07c97d0e5": {
      title: "Consuming an API and transforming JSON payload to Excel (xlsx) in Mulesoft",
      description: "Step-by-step guide walking through how to consume an external REST API and transform its JSON payload into an Excel (xlsx) file using MuleSoft...",
      mainImage: "https://miro.medium.com/v2/resize:fit:700/1*yWodK52b9ABwVOoy32QZDg.png",
      link: "https://jegamboafuentes.medium.com/consuming-an-api-and-transforming-json-payload-to-xlsx-excel-in-mulesoft-8ab07c97d0e5",
      categories: ["mulesoft", "api", "json", "data-integration"],
      pubDate: "2021-12-19T12:00:00.000Z",
    },
    "bad9e6623f48": {
      title: "Building an IoT flowerpot from scratch",
      description: "IoT DIY to measure water, moisture, and temperature levels from plants, using Python coding, a PyPortal Titano device and Adafruit IO.",
      mainImage: "https://miro.medium.com/v2/resize:fit:1200/1*pzhBOXuASMD8aH-A0iorog.jpeg",
      link: "https://jegamboafuentes.medium.com/building-an-iot-flowerpot-from-scratch-bad9e6623f48",
      categories: ["iot", "python", "adafruit-io", "pyportal", "diy"],
      pubDate: "2021-10-14T12:00:00.000Z",
    },
    "14ea2fec5200": {
      title: "This is how I create my personal own Soccer AI coach from scratch, using Google’s AutoML with almost no code",
      description: "Walking through the steps I took to build a custom Soccer AI coach using Google’s AutoML Video Intelligence and a Coral Dev Board with almost no code...",
      mainImage: "https://miro.medium.com/v2/resize:fit:700/1*aEpg5419UQv9QHEcXfRCnA.png",
      link: "https://jegamboafuentes.medium.com/this-is-how-i-create-my-personal-own-soccer-ai-coach-from-scratch-using-googles-automl-with-14ea2fec5200",
      categories: ["google-automl", "machine-learning", "computer-vision", "ai"],
      pubDate: "2020-12-07T12:00:00.000Z",
    },
  };

  // Medium RSS + Sitemap aggregator with browser User-Agent, rss2json fallback, archive merge, and caching
  let cachedMediumArticles: any[] = [];
  let lastMediumFetch = 0;
  const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes cache

  const extractMediumPostId = (url: string): string => {
    const cleanUrl = url.split("?")[0].replace(/\/+$/, "");
    const match = cleanUrl.match(/-([0-9a-f]{8,16})$/i);
    return match ? match[1].toLowerCase() : cleanUrl.toLowerCase();
  };

  const titleFromMediumSlug = (url: string): string => {
    const cleanUrl = url.split("?")[0].replace(/\/+$/, "");
    const slug = cleanUrl.split("/").pop() || "";
    const withoutId = slug.replace(/-[0-9a-f]{8,16}$/i, "");
    try {
      return decodeURIComponent(withoutId)
        .replace(/-/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase())
        .trim() || "Medium Article";
    } catch {
      return withoutId.replace(/-/g, " ").trim() || "Medium Article";
    }
  };

  app.get("/api/medium", async (req, res) => {
    const now = Date.now();
    if (cachedMediumArticles.length > 0 && now - lastMediumFetch < CACHE_TTL_MS) {
      return res.json(cachedMediumArticles);
    }

    const browserHeaders = {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "en-US,en;q=0.9",
    };

    // Helper: parse raw Medium RSS XML into article items
    const parseRssXml = (xmlText: string) => {
      const items: any[] = [];
      const itemRegex = /<item>([\s\S]*?)<\/item>/g;
      let match;
      while ((match = itemRegex.exec(xmlText)) !== null) {
        const itemContent = match[1];
        const titleMatch = /<title><!\[CDATA\[(.*?)\]\]><\/title>|<title>(.*?)<\/title>/.exec(itemContent);
        const title = titleMatch ? (titleMatch[1] || titleMatch[2]).trim() : "Untitled";
        // Medium sometimes omits <content:encoded> and only sends a teaser in <description>.
        const contentHtml = extractRssTag(itemContent, "content:encoded");
        const descriptionHtml = extractRssTag(itemContent, "description");
        const articleHtml = contentHtml || descriptionHtml;
        const mainImage = extractFirstImageSrc(contentHtml) || extractFirstImageSrc(descriptionHtml);
        const description = extractMediumSnippet(articleHtml);
        const linkMatch = /<link>(.*?)<\/link>/.exec(itemContent);
        const link = linkMatch ? linkMatch[1] : "";
        const pubDateMatch = /<pubDate>(.*?)<\/pubDate>/.exec(itemContent);
        const pubDate = pubDateMatch ? pubDateMatch[1] : "";
        const categories: string[] = [];
        const categoryRegex = /<category><!\[CDATA\[(.*?)\]\]><\/category>|<category>(.*?)<\/category>/g;
        let categoryMatch;
        while ((categoryMatch = categoryRegex.exec(itemContent)) !== null) {
          const cat = categoryMatch[1] || categoryMatch[2];
          if (cat) categories.push(cat);
        }
        items.push({ title, description, mainImage, link, categories, pubDate });
      }
      return items;
    };

    // Step 1: Fetch the 10 newest articles from live Medium RSS (with rss2json fallback)
    let feedItems: any[] = [];
    try {
      const response = await fetch("https://jegamboafuentes.medium.com/feed", { headers: browserHeaders });
      if (response.ok) {
        const xmlText = await response.text();
        feedItems = parseRssXml(xmlText);
      }
    } catch (err) {
      console.warn("Direct Medium feed fetch failed, attempting fallback:", err);
    }

    if (feedItems.length === 0) {
      try {
        const fallbackRes = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https://jegamboafuentes.medium.com/feed");
        if (fallbackRes.ok) {
          const jsonData = await fallbackRes.json();
          if (jsonData.status === "ok" && Array.isArray(jsonData.items)) {
            feedItems = jsonData.items.map((it: any) => {
              const contentHtml = it.content || "";
              const descriptionHtml = it.description || "";
              const articleHtml = contentHtml || descriptionHtml;
              const mainImage =
                it.thumbnail ||
                extractFirstImageSrc(contentHtml) ||
                extractFirstImageSrc(descriptionHtml);
              return {
                title: (it.title || "Untitled").trim(),
                description: extractMediumSnippet(articleHtml),
                mainImage,
                link: it.link || "",
                categories: it.categories || [],
                pubDate: it.pubDate || "",
              };
            });
          }
        }
      } catch (err) {
        console.warn("Fallback RSS2JSON failed:", err);
      }
    }

    // Step 2: Fetch Medium sitemap to discover all historical & future articles beyond the 10-post RSS cap
    const sitemapEntries: Array<{ loc: string; lastmod: string }> = [];
    const sitemapUrls = [
      "https://jegamboafuentes.medium.com/sitemap/sitemap.xml",
      "https://jegamboafuentes.medium.com/sitemap/sitemap.xml",
    ];
    for (const sitemapUrl of sitemapUrls) {
      if (sitemapEntries.length > 0) break;
      try {
        const smRes = await fetch(sitemapUrl, { headers: browserHeaders });
        if (!smRes.ok) {
          console.warn(`Medium sitemap fetch failed for ${sitemapUrl}: ${smRes.status}`);
          continue;
        }
        const smXml = await smRes.text();
        if (!smXml.includes("<urlset") && !smXml.includes("<url>")) {
          console.warn(`Medium sitemap response for ${sitemapUrl} was not XML`);
          continue;
        }
        const urlRegex = /<url>([\s\S]*?)<\/url>/g;
        let match;
        while ((match = urlRegex.exec(smXml)) !== null) {
          const block = match[1];
          const locMatch = /<loc>(https:\/\/[^<]+)<\/loc>/.exec(block);
          const lastmodMatch = /<lastmod>([^<]+)<\/lastmod>/.exec(block);
          if (locMatch) {
            const loc = locMatch[1].trim();
            if (loc !== "https://jegamboafuentes.medium.com" && !loc.endsWith("/about")) {
              sitemapEntries.push({ loc, lastmod: lastmodMatch ? lastmodMatch[1].trim() : "" });
            }
          }
        }
      } catch (err) {
        console.warn(`Medium sitemap fetch failed for ${sitemapUrl}:`, err);
      }
    }

    // Step 3: Merge live RSS + verified archive + any newly aged-out sitemap URLs, deduplicated by Medium post ID
    const articlesById = new Map<string, any>();

    // Seed with verified historical archive first
    for (const [id, article] of Object.entries(MEDIUM_ARCHIVE_BY_ID)) {
      articlesById.set(id, article);
    }

    // Add any newly discovered sitemap articles not yet in archive
    for (const entry of sitemapEntries) {
      const id = extractMediumPostId(entry.loc);
      if (!articlesById.has(id)) {
        articlesById.set(id, {
          title: titleFromMediumSlug(entry.loc),
          description: "Published on Medium — click below to read the full article and project walkthrough.",
          mainImage: null,
          link: entry.loc,
          categories: [],
          pubDate: entry.lastmod ? `${entry.lastmod}T12:00:00.000Z` : "",
        });
      }
    }

    // Live RSS feed items override archive/sitemap with the richest live data
    for (const item of feedItems) {
      const id = extractMediumPostId(item.link || item.title);
      articlesById.set(id, item);
    }

    const mergedArticles = Array.from(articlesById.values()).sort((a, b) => {
      const timeA = a.pubDate ? new Date(a.pubDate).getTime() : 0;
      const timeB = b.pubDate ? new Date(b.pubDate).getTime() : 0;
      return (isNaN(timeB) ? 0 : timeB) - (isNaN(timeA) ? 0 : timeA);
    });

    if (mergedArticles.length > 0) {
      cachedMediumArticles = mergedArticles;
      lastMediumFetch = now;
      return res.json(mergedArticles);
    }

    if (cachedMediumArticles.length > 0) {
      return res.json(cachedMediumArticles);
    }

    res.status(500).json({ error: "Failed to fetch Medium data from all sources" });
  });

  // Dedicated routes for AI scrapers and search bots with CORS and explicit headers
  app.get("/llms.txt", (req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.sendFile(path.join(process.cwd(), "public", "llms.txt"));
  });

  app.get("/robots.txt", (req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Cache-Control", "public, max-age=3600");
    res.sendFile(path.join(process.cwd(), "public", "robots.txt"));
  });

  // Serve static files from public/ (images, OG share cards, resume PDF, icons)
  app.use(express.static(path.join(process.cwd(), "public")));

  const PAGE_ROUTES = [
    "/",
    "/resume",
    "/resume.sh",
    "/data-engineer-skills",
    "/data_engineer_skills",
    "/data-engineering",
    "/software-developer-skills",
    "/software_developer_skills",
    "/software-engineering",
    "/github",
    "/github.sh",
    "/projects",
    "/projects.sh",
  ];

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);

    app.get(PAGE_ROUTES, async (req, res, next) => {
      try {
        const indexPath = path.join(process.cwd(), "index.html");
        let template = fs.readFileSync(indexPath, "utf-8");
        template = await vite.transformIndexHtml(req.originalUrl, template);
        const html = injectPageMeta(template, req.path, getBaseOrigin(req));
        res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath, { index: false }));
    const distIndexHtml = fs.readFileSync(path.join(distPath, "index.html"), "utf-8");

    app.get("*", (req, res) => {
      const html = injectPageMeta(distIndexHtml, req.path, getBaseOrigin(req));
      res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
