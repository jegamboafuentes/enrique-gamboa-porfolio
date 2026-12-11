/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { Share2, Check } from 'lucide-react';
import { Typewriter } from './components/Typewriter';
import { ResumeSection } from './components/ResumeSection';
import { DataEngineerSkillsSection } from './components/DataEngineerSkillsSection';
import { SoftwareDeveloperSkillsSection } from './components/SoftwareDeveloperSkillsSection';
import { GitHubSection } from './components/GitHubSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ORDERED_TABS, PAGE_META, resolveTabFromPath, type TabId } from './pageMeta';

function updateDocumentMeta(tab: TabId) {
  const meta = PAGE_META[tab];
  const origin = window.location.origin;
  const fullUrl = `${origin}${meta.path}`;
  const fullImage = `${origin}${meta.ogImage}`;

  document.title = meta.title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', meta.description);
  setMeta('meta[property="og:title"]', meta.title);
  setMeta('meta[property="og:description"]', meta.description);
  setMeta('meta[property="og:url"]', fullUrl);
  setMeta('meta[property="og:image"]', fullImage);
  setMeta('meta[property="og:image:alt"]', meta.ogImageAlt);
  setMeta('meta[property="og:type"]', meta.ogType);
  setMeta('meta[name="twitter:title"]', meta.title);
  setMeta('meta[name="twitter:description"]', meta.description);
  setMeta('meta[name="twitter:image"]', fullImage);
  setMeta('meta[name="twitter:image:alt"]', meta.ogImageAlt);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', fullUrl);
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>(() =>
    resolveTabFromPath(window.location.pathname)
  );
  const [copied, setCopied] = useState(false);

  const navigateToTab = useCallback((nextTab: TabId) => {
    setActiveTab(nextTab);
    setCopied(false);
    const targetPath = PAGE_META[nextTab].path;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ tab: nextTab }, '', targetPath);
    }
  }, []);

  useEffect(() => {
    updateDocumentMeta(activeTab);
  }, [activeTab]);

  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(resolveTabFromPath(window.location.pathname));
      setCopied(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleCopyShareLink = async () => {
    const shareUrl = `${window.location.origin}${PAGE_META[activeTab].path}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = shareUrl;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const activeMeta = PAGE_META[activeTab];
  const terminalPathLabel =
    activeMeta.path === '/' ? '~' : `~${activeMeta.path}`;

  return (
    <div className="min-h-screen bg-neutral-900 p-2 sm:p-6 md:p-8 flex items-center justify-center font-mono selection:bg-green-500/30 selection:text-green-300">
      <div className="w-full max-w-6xl bg-black rounded-lg shadow-2xl overflow-hidden border border-neutral-700 flex flex-col h-[94vh] sm:h-[90vh]">
        
        {/* Title Bar (macOS/Linux style) */}
        <div className="bg-neutral-800 px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 shrink-0 border-b border-neutral-900">
          <div className="flex space-x-1.5 sm:space-x-2 shrink-0">
            <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-red-500 border border-red-600"></div>
            <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-yellow-500 border border-yellow-600"></div>
            <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-green-500 border border-green-600"></div>
          </div>
          <div className="flex-1 text-center text-neutral-300 text-xs sm:text-sm font-medium tracking-wider truncate px-1">
            guest@portfolio:{terminalPathLabel}
          </div>
          <button
            type="button"
            onClick={handleCopyShareLink}
            title={`Copy shareable link for ${activeMeta.commandLabel}`}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] sm:text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              copied
                ? 'border-green-400 bg-green-500/20 text-green-300 font-bold'
                : 'border-neutral-600 bg-neutral-900/80 text-neutral-300 hover:border-green-500 hover:text-green-400'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 shrink-0" />
                <span>COPIED</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                <span>SHARE</span>
              </>
            )}
          </button>
        </div>

        {/* Tab Navigation Menu — fits all 5 tabs cleanly on mobile screens without horizontal clipping */}
        <nav
          aria-label="Portfolio terminal sections"
          className="bg-[#0c0c0c] px-3 sm:px-6 py-2.5 border-b border-green-900/50 flex flex-wrap md:flex-nowrap items-center gap-x-3 gap-y-2 md:gap-x-6 text-[11px] sm:text-xs md:text-sm shrink-0"
        >
          {ORDERED_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <a
                key={tab.id}
                href={tab.path}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigateToTab(tab.id);
                  }
                }}
                className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white pb-0.5 ${
                  isActive
                    ? 'text-green-400 font-bold border-b border-green-400'
                    : 'text-neutral-500'
                }`}
              >
                {tab.commandLabel}
              </a>
            );
          })}
        </nav>

        {/* Console Content Area */}
        <div className="p-4 sm:p-8 md:p-10 overflow-y-auto flex-1 bg-black text-green-500 scrollbar-thin scrollbar-thumb-green-900 scrollbar-track-black">
          <Typewriter />
          
          <div className="mt-6 sm:mt-8">
            {activeTab === 'resume' && <ResumeSection />}
            {activeTab === 'data_engineer_skills' && <DataEngineerSkillsSection />}
            {activeTab === 'software_developer_skills' && <SoftwareDeveloperSkillsSection />}
            {activeTab === 'github' && <GitHubSection />}
            {activeTab === 'projects' && <ProjectsSection />}
          </div>
        </div>

      </div>
    </div>
  );
}
