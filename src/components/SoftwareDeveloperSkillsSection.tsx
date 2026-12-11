import { useState } from 'react';
import {
  Terminal,
  Cpu,
  Server,
  GitBranch,
  Trophy,
  Code2,
  ExternalLink,
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';

type SoftwareCategory =
  | 'all'
  | 'languages'
  | 'backend'
  | 'devops'
  | 'apis_ai'
  | 'opensource';

interface SoftwareRadarPoint {
  domain: string;
  depth: number;
  summary: string;
  tools: string;
}

interface LanguageExperiencePoint {
  stack: string;
  years: number;
  context: string;
  tools: string;
  color: string;
}

interface SystemMilestonePoint {
  system: string;
  era: string;
  org: string;
  components: number;
  architecture: string;
  outcome: string;
  color: string;
}

interface SoftwareSkillModule {
  id: string;
  category: Exclude<SoftwareCategory, 'all'>;
  categoryLabel: string;
  title: string;
  level: number;
  yearsLabel: string;
  tools: string[];
  evidence: string;
}

const SOFTWARE_RADAR_DATA: SoftwareRadarPoint[] = [
  {
    domain: 'Backend & APIs',
    depth: 95,
    summary: 'High-availability REST, SOAP, Flask, WCF (.NET), Java & MuleSoft services',
    tools: 'Python, Java, C#/.NET (WCF), Flask, RESTful APIs, SOAP, Postman',
  },
  {
    domain: 'Distributed Sys',
    depth: 88,
    summary: 'Fault-tolerant financial messaging & multi-threaded microservices',
    tools: 'Apache Kafka, Akka Actors, Zookeeper, Multi-threading, Event Pipelines',
  },
  {
    domain: 'DevOps & IaC',
    depth: 87,
    summary: 'Containerized cloud-native infrastructure & CI/CD automation',
    tools: 'Docker, Kubernetes, Terraform, GitHub Actions, Git, Bash',
  },
  {
    domain: 'MCP & AI Agents',
    depth: 90,
    summary: 'Protocol-level API exposure & governed enterprise workflow agents',
    tools: 'Model Context Protocol (MCP), Microsoft Copilot Studio, Workato',
  },
  {
    domain: 'Full-Stack Tools',
    depth: 84,
    summary: 'Internal platforms, SharePoint apps, cloud portals & Web3/Bitcoin apps',
    tools: 'JavaScript, Python, SQL, SharePoint, Bitcoin Lightning Network',
  },
  {
    domain: 'Testing & Ops',
    depth: 89,
    summary: 'Unit/integration test suites, logging frameworks & reliability',
    tools: 'Unit & Integration Testing, Logging, Observability, Jira, Confluence',
  },
];

const STACK_SPAN_DATA: LanguageExperiencePoint[] = [
  {
    stack: 'SQL & Persistence',
    years: 12,
    context: 'Grupo Salinas → Ultragenyx',
    tools: 'MS SQL Server, PostgreSQL, MySQL, BigQuery, ETL Automation',
    color: '#4ade80',
  },
  {
    stack: 'Python & Flask',
    years: 10,
    context: 'Air Products, Versum, Covanta, Ultragenyx',
    tools: 'Flask APIs, automation services, internal tools, data workflows',
    color: '#22c55e',
  },
  {
    stack: 'REST / SOAP & APIs',
    years: 10,
    context: 'Grupo Salinas, Versum, Ultragenyx',
    tools: 'RESTful APIs, SOAP, MuleSoft, Dell Boomi, Postman, MCP',
    color: '#38bdf8',
  },
  {
    stack: 'Git & CI/CD',
    years: 9,
    context: 'Enterprise & Lightning Bounties',
    tools: 'Git, GitHub Actions, VS Code, Jira, Confluence',
    color: '#60a5fa',
  },
  {
    stack: 'JavaScript & Bash',
    years: 6,
    context: 'Full-stack tools & Linux automation',
    tools: 'JavaScript, Bash scripting, internal web portals, CLI workflows',
    color: '#34d399',
  },
  {
    stack: 'Docker / K8s / Terraform',
    years: 5,
    context: 'Cloud-native infrastructure across Azure, AWS & GCP',
    tools: 'Docker, Kubernetes, Terraform, GitHub Actions',
    color: '#a78bfa',
  },
  {
    stack: 'Java / .NET / Kafka',
    years: 4,
    context: 'Oracle Java OCP · Grupo Salinas · Goldman Sachs',
    tools: 'Java, Akka, Kafka, Zookeeper, WCF (.NET) microservices',
    color: '#fbbf24',
  },
];

const SYSTEM_MILESTONES: SystemMilestonePoint[] = [
  {
    system: 'Take Turn APIs',
    era: '2014–2015',
    org: 'Grupo Salinas',
    components: 5,
    architecture: 'WCF (.NET) · Java · SOAP & REST · Logging · Error Handling',
    outcome: 'National retail branch queuing system with real-time branch status & HQ control.',
    color: '#38bdf8',
  },
  {
    system: 'Brake Hub',
    era: '2015–2016',
    org: 'Goldman Sachs',
    components: 6,
    architecture: 'Java · Kafka · Akka Actors · Zookeeper · Multi-threading · Unit/Int Tests',
    outcome: 'High-throughput, fault-tolerant real-time financial messaging microservices.',
    color: '#fbbf24',
  },
  {
    system: 'Evonik Platform',
    era: '2016–2017',
    org: 'Air Products',
    components: 5,
    architecture: 'Full-Stack · SharePoint · Python · SQL ETL · Metalogix',
    outcome: 'Large-scale cloud migration & internal engineering knowledge-base tools.',
    color: '#60a5fa',
  },
  {
    system: 'MuleSoft + MCP',
    era: '2021–2026',
    org: 'Ultragenyx',
    components: 7,
    architecture: 'MuleSoft · MCP · Flask/Python · Workato · Copilot Studio · Azure/Fabric · GxP',
    outcome: 'Enterprise API fabric, MCP server integration & AI agents over warehouse APIs.',
    color: '#4ade80',
  },
  {
    system: 'Lightning Bounties',
    era: '2024–2025',
    org: 'MIT Hackathon (1st)',
    components: 5,
    architecture: 'Bitcoin Lightning Network · GitHub Actions · APIs · Micro-Incentives · OSS',
    outcome: '1st Place at MIT Bitcoin Hackathon 2024; invited Judge for 30+ projects in 2025.',
    color: '#a78bfa',
  },
];

const SOFTWARE_MODULES: SoftwareSkillModule[] = [
  {
    id: 'programming-languages',
    category: 'languages',
    categoryLabel: 'LANGUAGES & SCRIPTING',
    title: 'Multi-Paradigm Programming Stack',
    level: 10,
    yearsLabel: '12+ yrs',
    tools: ['Python', 'SQL', 'Java', 'JavaScript', 'Bash', 'C# / .NET (WCF)', 'R'],
    evidence:
      'B.S. in Computer Science & Oracle Certified Professional (Java SE 6); production systems shipped in Python, Java, .NET, SQL, JS, and Bash.',
  },
  {
    id: 'distributed-backend',
    category: 'backend',
    categoryLabel: 'BACKEND & DISTRIBUTED',
    title: 'Event-Driven & Microservice Architecture',
    level: 9,
    yearsLabel: 'Goldman Sachs · Salinas',
    tools: [
      'Apache Kafka',
      'Akka Actors & Supervision',
      'Apache Zookeeper',
      'Multi-threaded Services',
      'WCF (.NET)',
      'Java Web Services',
    ],
    evidence:
      'Engineered fault-tolerant Kafka/Akka messaging modules for Goldman Sachs Brake Hub and high-availability national banking APIs at Grupo Salinas.',
  },
  {
    id: 'apis-mcp-agents',
    category: 'apis_ai',
    categoryLabel: 'APIS, MCP & AI',
    title: 'API Engineering, MCP & AI Integration',
    level: 10,
    yearsLabel: '10+ yrs',
    tools: [
      'RESTful APIs',
      'SOAP',
      'Flask',
      'MCP Development',
      'Postman',
      'MuleSoft',
      'Dell Boomi',
      'Microsoft Copilot Studio',
    ],
    evidence:
      'Designed secure REST/SOAP interfaces, developed a Model Context Protocol (MCP) integration for MuleSoft APIs, and wired Copilot Studio agents to internal APIs.',
  },
  {
    id: 'devops-cloud-infra',
    category: 'devops',
    categoryLabel: 'DEVOPS & CLOUD INFRA',
    title: 'Containers, IaC & CI/CD Automation',
    level: 9,
    yearsLabel: '5+ yrs',
    tools: [
      'Docker',
      'Kubernetes',
      'Terraform',
      'GitHub Actions',
      'Git',
      'VS Code',
      'Jira',
      'Confluence',
    ],
    evidence:
      'Containerized, cloud-native systems with Docker, Kubernetes, and Terraform alongside GitHub Actions workflows and agile delivery.',
  },
  {
    id: 'fullstack-internal',
    category: 'backend',
    categoryLabel: 'BACKEND & DISTRIBUTED',
    title: 'Full-Stack Delivery, Testing & Observability',
    level: 9,
    yearsLabel: '12+ yrs',
    tools: [
      'Unit & Integration Testing',
      'Logging & Error Handling',
      'SharePoint Apps',
      'Metalogix',
      'Internal Developer Tools',
    ],
    evidence:
      'Delivered front- and back-end internal tools at Air Products, logging/observability frameworks at Grupo Salinas, and automated test suites at Goldman Sachs.',
  },
  {
    id: 'opensource-blockchain',
    category: 'opensource',
    categoryLabel: 'OPEN SOURCE & RECOGNITION',
    title: 'Lightning Bounties & MIT Bitcoin Ecosystem',
    level: 9,
    yearsLabel: '2024–2025',
    tools: [
      'Bitcoin Lightning Network',
      'GitHub Actions Automation',
      'Decentralized Micro-Payments',
      'Payjoin & Taproot Evaluation',
    ],
    evidence:
      'Founded Lightning Bounties (1st Place, MIT Bitcoin Hackathon 2024) to reward GitHub issue resolution via Bitcoin Lightning; served as MIT Hackathon Judge in 2025.',
  },
];

const SOFTWARE_RECOGNITIONS: Array<{
  year: string;
  title: string;
  detail: string;
  url?: string;
  linkLabel?: string;
}> = [
  {
    year: '2025',
    title: 'Judge — MIT Bitcoin Hackathon (MIT Bitcoin Expo, Cambridge, MA)',
    detail: 'Evaluated 30+ projects including Payjoin and Taproot systems on architecture, feasibility, and innovation.',
    url: 'https://mitbitcoin2025.devpost.com/',
    linkLabel: 'View Devpost',
  },
  {
    year: '2024',
    title: '1st Place — MIT Bitcoin Hackathon (Founder, Lightning Bounties)',
    detail: 'Built decentralized open-source bounty platform using Bitcoin Lightning Network & GitHub Actions.',
    url: 'https://jegamboafuentes.medium.com/our-epic-win-at-the-mit-bitcoin-hackathon-2024-34fab944e78d',
    linkLabel: 'Read Win Story',
  },
  {
    year: '2018',
    title: 'LaunchX — Becoming an Entrepreneur (MIT on edX)',
    detail: 'Venture architecture and product execution methodology.',
    url: 'https://courses.edx.org/certificates/d7ea74cde0ea428b8b628306e087cb29',
    linkLabel: 'Verify Certificate',
  },
  {
    year: '2013',
    title: 'Oracle Certified Professional, Java SE 6 Programmer',
    detail: 'Oracle Credly badge & B.S. in Computer Science (Universidad Autónoma del Estado de Hidalgo).',
    url: 'https://www.credly.com/badges/9758b141-7851-43e9-a46d-92fc38bb94c2/linked_in_profile',
    linkLabel: 'Verify Badge',
  },
];

const FILTER_OPTIONS: { id: SoftwareCategory; label: string }[] = [
  { id: 'all', label: '--all' },
  { id: 'languages', label: '--languages' },
  { id: 'backend', label: '--backend' },
  { id: 'apis_ai', label: '--apis-mcp' },
  { id: 'devops', label: '--devops-iac' },
  { id: 'opensource', label: '--oss-awards' },
];

function renderAsciiBar(filled: number, total = 10) {
  const clamped = Math.max(0, Math.min(total, filled));
  return `[${'█'.repeat(clamped)}${'░'.repeat(total - clamped)}]`;
}

interface CustomTooltipProps<T> {
  active?: boolean;
  payload?: Array<{
    payload?: T;
    value?: number | string;
  }>;
}

function SoftwareRadarTooltip({ active, payload }: CustomTooltipProps<SoftwareRadarPoint>) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="bg-black border border-blue-400 px-3 py-2.5 text-xs font-mono max-w-[270px] shadow-[0_0_15px_rgba(56,189,248,0.2)]">
      <div className="flex items-center justify-between gap-4 border-b border-green-900 pb-1 mb-1.5">
        <span className="text-white font-bold">{item.domain}</span>
        <span className="text-blue-400 tabular-nums">{item.depth}/100</span>
      </div>
      <p className="text-green-300/90 leading-snug mb-1.5">{item.summary}</p>
      <p className="text-blue-400 text-[11px] leading-snug">{item.tools}</p>
    </div>
  );
}

function StackSpanTooltip({ active, payload }: CustomTooltipProps<LanguageExperiencePoint>) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="bg-black border border-green-500 px-3 py-2.5 text-xs font-mono max-w-[270px] shadow-[0_0_15px_rgba(34,197,94,0.2)]">
      <div className="flex items-center justify-between gap-4 border-b border-green-900 pb-1 mb-1.5">
        <span className="text-white font-bold">{item.stack}</span>
        <span className="text-green-400 tabular-nums">{item.years} yrs</span>
      </div>
      <p className="text-amber-300 text-[11px] mb-1">{item.context}</p>
      <p className="text-green-300/90 text-[11px] leading-snug">{item.tools}</p>
    </div>
  );
}

function SystemMilestoneTooltip({ active, payload }: CustomTooltipProps<SystemMilestonePoint>) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="bg-black border border-green-500 px-3 py-2.5 text-xs font-mono max-w-[310px] shadow-[0_0_15px_rgba(34,197,94,0.2)]">
      <div className="flex items-center justify-between gap-4 border-b border-green-900 pb-1 mb-1.5">
        <span className="text-white font-bold">
          {item.system} ({item.org})
        </span>
        <span className="text-green-400 tabular-nums">{item.era}</span>
      </div>
      <p className="text-green-300/90 leading-snug mb-1.5">{item.outcome}</p>
      <p className="text-blue-400 text-[11px] leading-snug">{item.architecture}</p>
    </div>
  );
}

export function SoftwareDeveloperSkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SoftwareCategory>('all');

  const filteredModules =
    selectedCategory === 'all'
      ? SOFTWARE_MODULES
      : SOFTWARE_MODULES.filter((mod) => mod.category === selectedCategory);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-green-500">
      {/* Terminal Command Header */}
      <div className="border-b border-green-900 pb-6 space-y-5">
        <div className="text-xs text-green-600 break-all">
          <span className="text-blue-400">guest@portfolio</span>:
          <span className="text-blue-400">~</span>$ ./software_developer_skills --stack=backend,fullstack,devops --format=visual
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Terminal className="w-8 h-8 text-blue-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Software Engineering &amp; Distributed Systems
              </h2>
              <p className="text-sm text-green-400/90 mt-1">
                High-throughput microservices, enterprise APIs, cloud-native DevOps, MCP servers, and open-source innovation.
              </p>
            </div>
          </div>
        </div>

        {/* Resume-Grounded Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="border border-green-900 bg-green-950/15 px-4 py-3">
            <div className="text-[11px] text-green-600 uppercase tracking-wider">Core Languages</div>
            <div className="text-xl font-bold text-white tabular-nums mt-1">6+ LANGS</div>
            <div className="text-xs text-green-400/80 mt-0.5">Python · Java · SQL · JS · Bash · .NET</div>
          </div>
          <div className="border border-green-900 bg-green-950/15 px-4 py-3">
            <div className="text-[11px] text-green-600 uppercase tracking-wider">MIT Hackathon 2024</div>
            <div className="text-xl font-bold text-amber-400 tabular-nums mt-1">1ST PLACE</div>
            <div className="text-xs text-green-400/80 mt-0.5">Founder · Lightning Bounties</div>
          </div>
          <div className="border border-green-900 bg-green-950/15 px-4 py-3">
            <div className="text-[11px] text-green-600 uppercase tracking-wider">MIT Hackathon 2025</div>
            <div className="text-xl font-bold text-blue-400 tabular-nums mt-1">30+ APPS</div>
            <div className="text-xs text-green-400/80 mt-0.5">Invited Judge · Payjoin &amp; Taproot</div>
          </div>
          <div className="border border-green-900 bg-green-950/15 px-4 py-3">
            <div className="text-[11px] text-green-600 uppercase tracking-wider">CS Foundation</div>
            <div className="text-xl font-bold text-green-400 tabular-nums mt-1">B.S. CS + OCP</div>
            <div className="text-xs text-green-400/80 mt-0.5">Oracle Java SE 6 Certified</div>
          </div>
        </div>
      </div>

      {/* Primary Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Software Engineering Architecture Radar */}
        <div className="border border-green-900 bg-[#050a06] p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-green-900/70 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-blue-400 shrink-0" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                [CHART_01] Engineering Architecture Radar
              </h3>
            </div>
            <span className="text-[11px] text-green-600 tabular-nums">6 DOMAINS</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="72%" data={SOFTWARE_RADAR_DATA}>
                <PolarGrid stroke="#14532d" strokeDasharray="3 3" />
                <PolarAngleAxis
                  dataKey="domain"
                  tick={{ fill: '#93c5fd', fontSize: 11, fontFamily: 'monospace' }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: '#15803d', fontSize: 10, fontFamily: 'monospace' }}
                  axisLine={false}
                />
                <Tooltip content={<SoftwareRadarTooltip />} />
                <Radar
                  name="Engineering Depth"
                  dataKey="depth"
                  stroke="#38bdf8"
                  strokeWidth={2}
                  fill="#38bdf8"
                  fillOpacity={0.22}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-green-600 mt-2">
            &gt; Hover any axis to inspect backend, distributed systems, DevOps, and AI/MCP tooling.
          </p>
        </div>

        {/* Chart 2: Languages & Software Stack Production Span */}
        <div className="border border-green-900 bg-[#050a06] p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-green-900/70 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-green-400 shrink-0" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                [CHART_02] Production Span by Tech Stack
              </h3>
            </div>
            <span className="text-[11px] text-green-600 tabular-nums">YEARS ACTIVE</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={STACK_SPAN_DATA}
                layout="vertical"
                margin={{ top: 4, right: 24, left: 8, bottom: 4 }}
              >
                <CartesianGrid stroke="#14532d" strokeDasharray="3 3" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 13]}
                  unit="y"
                  tick={{ fill: '#4ade80', fontSize: 11, fontFamily: 'monospace' }}
                  stroke="#166534"
                />
                <YAxis
                  type="category"
                  dataKey="stack"
                  width={158}
                  tick={{ fill: '#d1fae5', fontSize: 11, fontFamily: 'monospace' }}
                  stroke="#166534"
                />
                <Tooltip
                  cursor={{ fill: 'rgba(56, 189, 248, 0.08)' }}
                  content={<StackSpanTooltip />}
                />
                <Bar dataKey="years" radius={[0, 2, 2, 0]} barSize={16}>
                  {STACK_SPAN_DATA.map((entry) => (
                    <Cell key={entry.stack} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-green-600 mt-2">
            &gt; Hover bars to view organizations and production deliverables per technology layer.
          </p>
        </div>
      </div>

      {/* Chart 3: Production Software Systems Shipped Across Career */}
      <div className="border border-green-900 bg-[#050a06] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-green-900/70 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-amber-400 shrink-0" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              [CHART_03] Production Systems Architecture Breadth (Technologies Integrated per Platform)
            </h3>
          </div>
          <span className="text-[11px] text-green-600 tabular-nums">5 FLAGSHIP SYSTEMS</span>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={SYSTEM_MILESTONES}
              margin={{ top: 10, right: 20, left: 0, bottom: 8 }}
            >
              <CartesianGrid stroke="#14532d" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="system"
                tick={{ fill: '#d1fae5', fontSize: 11, fontFamily: 'monospace' }}
                stroke="#166534"
              />
              <YAxis
                domain={[0, 8]}
                allowDecimals={false}
                tick={{ fill: '#4ade80', fontSize: 11, fontFamily: 'monospace' }}
                stroke="#166534"
              />
              <Tooltip
                cursor={{ fill: 'rgba(34, 197, 94, 0.08)' }}
                content={<SystemMilestoneTooltip />}
              />
              <Bar dataKey="components" radius={[2, 2, 0, 0]} barSize={46}>
                {SYSTEM_MILESTONES.map((entry) => (
                  <Cell key={entry.system} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-4 pt-4 border-t border-green-900/60 text-xs">
          {SYSTEM_MILESTONES.map((item) => (
            <div key={item.system} className="space-y-1">
              <div className="font-bold text-white">{item.system}</div>
              <div className="text-blue-400 text-[11px]">{item.org}</div>
              <div className="text-green-600 text-[11px] tabular-nums">{item.era}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filterable Terminal Skill Matrix */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-white">
            --- SOFTWARE ENGINEERING SKILL MATRIX ---
          </h3>
          <div className="flex flex-wrap gap-2">
            {FILTER_OPTIONS.map((filter) => {
              const isActive = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedCategory(filter.id)}
                  className={`px-3 py-1 text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-blue-400 bg-blue-500/20 text-white font-bold'
                      : 'border-green-900 text-green-500 hover:border-green-500 hover:text-green-300'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredModules.map((mod) => (
            <div
              key={mod.id}
              className="border border-green-900 hover:border-blue-400 transition-colors bg-green-950/10 p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="text-blue-400 font-bold tracking-wider">
                    {mod.categoryLabel}
                  </span>
                  <span className="text-green-400 tabular-nums font-bold">
                    {renderAsciiBar(mod.level)} {mod.yearsLabel}
                  </span>
                </div>
                <h4 className="text-base font-bold text-white">{mod.title}</h4>
                <p className="text-xs text-green-400/85 leading-relaxed">
                  {mod.evidence}
                </p>
              </div>

              <div className="pt-3 border-t border-green-900/60 text-xs text-green-300 leading-relaxed">
                <span className="text-green-600 mr-2">$ tools:</span>
                {mod.tools.join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recognition & Distributed Systems Highlights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-green-900 bg-[#050a06] p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-green-900/70 pb-3">
            <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Leadership, Awards &amp; Certifications
            </h3>
          </div>
          <ul className="space-y-3 text-xs">
            {SOFTWARE_RECOGNITIONS.map((rec) => (
              <li
                key={`${rec.year}-${rec.title}`}
                className="flex items-start justify-between gap-4 border-b border-green-950 pb-2.5 last:border-b-0 last:pb-0"
              >
                <div className="min-w-0">
                  {rec.url ? (
                    <a
                      href={rec.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-green-300 font-bold hover:text-white hover:underline inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{rec.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    </a>
                  ) : (
                    <div className="text-green-300 font-bold">{rec.title}</div>
                  )}
                  <div className="text-green-600 mt-0.5 leading-snug">{rec.detail}</div>
                </div>
                <span className="text-amber-400 tabular-nums shrink-0 font-bold">
                  [{rec.year}]
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-green-900 bg-[#050a06] p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-green-900/70 pb-3">
            <GitBranch className="w-4 h-4 text-blue-400 shrink-0" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Production Architecture Log
            </h3>
          </div>
          <ul className="space-y-3 text-xs text-green-400/90 leading-relaxed">
            <li className="flex gap-2">
              <span className="text-blue-400 shrink-0">&gt;</span>
              <span>
                <strong className="text-white">Goldman Sachs (Brake Hub):</strong> Built Kafka Producer/Consumer services coordinated with Zookeeper and Akka Actor supervision strategies for resilient financial event processing.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400 shrink-0">&gt;</span>
              <span>
                <strong className="text-white">Grupo Salinas (Take Turn):</strong> Developed national retail branch queuing backend with WCF (.NET), Java, real-time SOAP/REST APIs, and centralized error observability.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400 shrink-0">&gt;</span>
              <span>
                <strong className="text-white">Ultragenyx (MCP &amp; Agents):</strong> Built Model Context Protocol (MCP) integration over MuleSoft APIs and configured Copilot Studio agents for governed enterprise automation.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400 shrink-0">&gt;</span>
              <span>
                <strong className="text-white">Lightning Bounties:</strong> Open-source GitHub issue bounty platform pairing Bitcoin Lightning microtransactions with automated GitHub Actions workflows.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
