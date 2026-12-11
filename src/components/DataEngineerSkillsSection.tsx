import { useState } from 'react';
import {
  Database,
  Cloud,
  Workflow,
  BarChart3,
  ShieldCheck,
  BrainCircuit,
  Award,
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

type DataCategory =
  | 'all'
  | 'cloud'
  | 'pipelines'
  | 'databases'
  | 'ai_ml'
  | 'compliance';

interface DomainRadarPoint {
  domain: string;
  depth: number;
  summary: string;
  tools: string;
}

interface ExperienceBarPoint {
  skill: string;
  years: number;
  roles: string;
  tools: string;
  color: string;
}

interface RoleTenurePoint {
  company: string;
  sector: string;
  period: string;
  years: number;
  highlight: string;
  stack: string;
  color: string;
}

interface SkillModule {
  id: string;
  category: Exclude<DataCategory, 'all'>;
  categoryLabel: string;
  title: string;
  level: number; // out of 10 blocks
  yearsLabel: string;
  tools: string[];
  evidence: string;
}

const DOMAIN_RADAR_DATA: DomainRadarPoint[] = [
  {
    domain: 'Cloud DW',
    depth: 96,
    summary: 'Enterprise warehousing & Synapse-to-Fabric migration',
    tools: 'Azure Synapse, Microsoft Fabric, BigQuery, MS SQL Server',
  },
  {
    domain: 'ETL / ELT',
    depth: 95,
    summary: 'Scalable batch & automated data pipelines across 3 clouds',
    tools: 'Python, SQL, Azure Data Factory, AWS Glue, Talend, Airflow, Dataiku',
  },
  {
    domain: 'Integration',
    depth: 94,
    summary: 'ERP, EDC, LIMS, SAP & company-wide workflow automation',
    tools: 'MuleSoft, Dell Boomi, Workato, REST APIs, MCP',
  },
  {
    domain: 'BI & Analytics',
    depth: 88,
    summary: 'Curated datasets & executive operational reporting',
    tools: 'Power BI, Tableau, Looker Studio, Alteryx Designer',
  },
  {
    domain: 'ML & AI Agents',
    depth: 85,
    summary: 'Predictive modeling & governed warehouse AI agents',
    tools: 'Microsoft Copilot Studio, Scikit-learn, TensorFlow, SPSS',
  },
  {
    domain: 'GxP & Security',
    depth: 92,
    summary: 'Lineage, access controls & regulated audit readiness',
    tools: 'FDA GxP, HIPAA, NIST, SOC 2, GDPR',
  },
];

const CORE_STACK_YEARS: ExperienceBarPoint[] = [
  {
    skill: 'SQL & Relational DBs',
    years: 12,
    roles: 'Grupo Salinas → Ultragenyx',
    tools: 'MS SQL Server, SSMS, PostgreSQL, BigQuery, MySQL',
    color: '#4ade80',
  },
  {
    skill: 'Python Data Pipelines',
    years: 10,
    roles: 'Air Products, Versum, Covanta, Ultragenyx',
    tools: 'Python ETL jobs, Dataiku, SPSS, automated cleansing',
    color: '#22c55e',
  },
  {
    skill: 'Middleware & Automation',
    years: 8,
    roles: 'Versum Materials & Ultragenyx',
    tools: 'MuleSoft, Dell Boomi, Workato Admin, Zapier',
    color: '#38bdf8',
  },
  {
    skill: 'Cloud Data Platforms',
    years: 7,
    roles: 'Covanta (AWS) & Ultragenyx (Azure / Fabric / GCP)',
    tools: 'Microsoft Fabric, Azure Synapse, ADF, AWS Glue, GCP Functions',
    color: '#60a5fa',
  },
  {
    skill: 'BI & Visual Analytics',
    years: 6,
    roles: 'Versum, Covanta & Ultragenyx',
    tools: 'Power BI, Tableau, Alteryx Designer, Looker Studio',
    color: '#34d399',
  },
  {
    skill: 'ML & Enterprise AI Agents',
    years: 5,
    roles: 'Utica M.S. Capstone, Versum & Ultragenyx',
    tools: 'Copilot Studio, MCP, Scikit-learn, TensorFlow, KNN/ANN',
    color: '#fbbf24',
  },
];

const ROLE_DATA_SCOPE: RoleTenurePoint[] = [
  {
    company: 'Ultragenyx',
    sector: 'Biotech / Pharma (FDA GxP)',
    period: 'Oct 2021 – Nov 2026',
    years: 5.1,
    highlight: 'Led Azure Synapse → Microsoft Fabric migration, MuleSoft MCP, Workato Admin & Copilot Studio agents',
    stack: 'Azure Synapse · Microsoft Fabric · MuleSoft · Workato · Power BI · Python · Copilot Studio',
    color: '#4ade80',
  },
  {
    company: 'Versum Materials',
    sector: 'Manufacturing / Supply Chain',
    period: 'Oct 2017 – Dec 2020',
    years: 3.2,
    highlight: 'Shipment forecasting & cost optimization models; Fleet Analytics big data migration; SAP via Dell Boomi',
    stack: 'Python · SPSS · Dataiku · Dell Boomi · SAP · REST APIs',
    color: '#38bdf8',
  },
  {
    company: 'Air Products',
    sector: 'Industrial Gases / Engineering',
    period: 'Aug 2016 – Oct 2017',
    years: 1.2,
    highlight: 'Evonik migration project, SharePoint cloud transition & custom SQL/Python ETL automation',
    stack: 'Python · SQL ETL · SharePoint · Metalogix · Cloud Migration',
    color: '#60a5fa',
  },
  {
    company: 'Covanta',
    sector: 'Energy & Sustainability',
    period: 'Dec 2020 – Oct 2021',
    years: 0.9,
    highlight: 'AWS-hosted operational data pipelines, Talend ETL scheduling & Power BI financial/ops dashboards',
    stack: 'AWS · Talend ETL · Power BI · Automated Scheduling',
    color: '#fbbf24',
  },
];

const SKILL_MODULES: SkillModule[] = [
  {
    id: 'cloud-warehousing',
    category: 'cloud',
    categoryLabel: 'CLOUD & WAREHOUSING',
    title: 'Cloud Data Platforms & Migrations',
    level: 10,
    yearsLabel: '7+ yrs',
    tools: [
      'Microsoft Azure',
      'Azure Synapse',
      'Microsoft Fabric',
      'Amazon Web Services (AWS)',
      'Google Cloud Platform (GCP)',
      'Google Cloud Functions',
    ],
    evidence:
      'Led Ultragenyx enterprise data warehouse transition from Azure Synapse to Microsoft Fabric with full reconciliation and reporting continuity.',
  },
  {
    id: 'etl-pipelines',
    category: 'pipelines',
    categoryLabel: 'PIPELINES & MIDDLEWARE',
    title: 'ETL / ELT & Workflow Orchestration',
    level: 10,
    yearsLabel: '10+ yrs',
    tools: [
      'Azure Data Factory',
      'AWS Glue',
      'Apache Airflow',
      'Talend',
      'Dataiku',
      'Python',
      'Bash',
    ],
    evidence:
      'Architected mission-critical pipelines ingesting lab, clinical, manufacturing, sustainability, and finance systems into centralized warehouses.',
  },
  {
    id: 'enterprise-middleware',
    category: 'pipelines',
    categoryLabel: 'PIPELINES & MIDDLEWARE',
    title: 'Enterprise Integration & iPaaS',
    level: 9,
    yearsLabel: '8+ yrs',
    tools: [
      'MuleSoft',
      'Dell Boomi',
      'Workato (Primary Admin)',
      'MCP Development',
      'RESTful APIs',
      'Zapier',
    ],
    evidence:
      'Orchestrated ERP, EDC, LIMS, and SAP integrations; implemented Workato company-wide and built MCP integrations over MuleSoft APIs.',
  },
  {
    id: 'databases-modeling',
    category: 'databases',
    categoryLabel: 'DATABASES & BI',
    title: 'Relational & Analytical Databases',
    level: 10,
    yearsLabel: '12+ yrs',
    tools: [
      'MS SQL Server',
      'SSMS',
      'PostgreSQL',
      'BigQuery',
      'MySQL',
      'SQL',
    ],
    evidence:
      'Designed data models, curated warehouse schemas, query optimizations, and automated SQL transformation workflows across 6 enterprises.',
  },
  {
    id: 'bi-visualization',
    category: 'databases',
    categoryLabel: 'DATABASES & BI',
    title: 'Business Intelligence & Analytics',
    level: 9,
    yearsLabel: '6+ yrs',
    tools: [
      'Power BI',
      'Tableau',
      'Looker Studio',
      'Alteryx Designer',
      'Tableau Analytics',
    ],
    evidence:
      'Delivered automated downstream reporting datasets for biotech operations, energy finance, and supply chain performance tracking.',
  },
  {
    id: 'ml-ai-automation',
    category: 'ai_ml',
    categoryLabel: 'ML & AI AGENTS',
    title: 'Machine Learning & Governed AI Agents',
    level: 8,
    yearsLabel: '5+ yrs',
    tools: [
      'Microsoft Copilot Studio',
      'Scikit-learn',
      'TensorFlow',
      'SPSS',
      'Alteryx',
      'R',
    ],
    evidence:
      'Built Copilot Studio agents wired to enterprise warehouse APIs; authored predictive models (KNN, ANN, Linear Regression) for pricing & forecasting.',
  },
  {
    id: 'compliance-governance',
    category: 'compliance',
    categoryLabel: 'GOVERNANCE & CERTS',
    title: 'Regulated Data Governance & Security',
    level: 9,
    yearsLabel: '6+ yrs',
    tools: ['FDA GxP', 'HIPAA', 'NIST', 'SOC 2', 'GDPR'],
    evidence:
      'Implemented traceable data lineage, access controls, and compliant architectures across FDA-regulated biotech and financial environments.',
  },
];

const DATA_CERTIFICATIONS: Array<{
  year: string;
  name: string;
  issuer: string;
  url?: string;
}> = [
  {
    year: '2026',
    name: 'AI Engineer for Data Scientists Associate',
    issuer: 'DataCamp',
    url: 'https://www.datacamp.com/certificate/AEDS0012488868816',
  },
  {
    year: '2025',
    name: 'Workato Automation Pro Certification',
    issuer: 'Workato',
    url: 'https://verify.skilljar.com/c/6xqazwanzwpi',
  },
  {
    year: '2023',
    name: 'Microsoft Certified: Azure Data Fundamentals',
    issuer: 'Microsoft (Credly Verified)',
    url: 'https://www.credly.com/badges/e723abce-e489-44ba-9f96-d7f8aa83c734?source=linked_in_profile',
  },
  {
    year: '2023',
    name: 'Microsoft Azure AI Fundamentals',
    issuer: 'Microsoft',
  },
  {
    year: '2020',
    name: 'Master of Science in Data Science',
    issuer: 'Utica University (Airbnb NYC AI Pricing Capstone)',
  },
  {
    year: '2020',
    name: 'TensorFlow in Practice Specialization',
    issuer: 'DeepLearning.AI / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/specialization/5QBPKVX7BF2J',
  },
  {
    year: '2020',
    name: 'Machine Learning',
    issuer: 'Stanford University / Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/SW64M8M8B2UE',
  },
];

const FILTER_OPTIONS: { id: DataCategory; label: string }[] = [
  { id: 'all', label: '--all' },
  { id: 'cloud', label: '--cloud' },
  { id: 'pipelines', label: '--etl-ipaas' },
  { id: 'databases', label: '--db-bi' },
  { id: 'ai_ml', label: '--ai-ml' },
  { id: 'compliance', label: '--compliance' },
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

function RadarTooltip({ active, payload }: CustomTooltipProps<DomainRadarPoint>) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="bg-black border border-green-500 px-3 py-2.5 text-xs font-mono max-w-[260px] shadow-[0_0_15px_rgba(34,197,94,0.2)]">
      <div className="flex items-center justify-between gap-4 border-b border-green-900 pb-1 mb-1.5">
        <span className="text-white font-bold">{item.domain}</span>
        <span className="text-green-400 tabular-nums">{item.depth}/100</span>
      </div>
      <p className="text-green-300/90 leading-snug mb-1.5">{item.summary}</p>
      <p className="text-blue-400 text-[11px] leading-snug">{item.tools}</p>
    </div>
  );
}

function YearsTooltip({ active, payload }: CustomTooltipProps<ExperienceBarPoint>) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="bg-black border border-green-500 px-3 py-2.5 text-xs font-mono max-w-[270px] shadow-[0_0_15px_rgba(34,197,94,0.2)]">
      <div className="flex items-center justify-between gap-4 border-b border-green-900 pb-1 mb-1.5">
        <span className="text-white font-bold">{item.skill}</span>
        <span className="text-green-400 tabular-nums">{item.years} yrs</span>
      </div>
      <p className="text-amber-300 text-[11px] mb-1">Roles: {item.roles}</p>
      <p className="text-green-300/90 text-[11px] leading-snug">{item.tools}</p>
    </div>
  );
}

function RoleTooltip({ active, payload }: CustomTooltipProps<RoleTenurePoint>) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload;
  if (!item) return null;

  return (
    <div className="bg-black border border-green-500 px-3 py-2.5 text-xs font-mono max-w-[310px] shadow-[0_0_15px_rgba(34,197,94,0.2)]">
      <div className="flex items-center justify-between gap-4 border-b border-green-900 pb-1 mb-1.5">
        <span className="text-white font-bold">{item.company}</span>
        <span className="text-green-400 tabular-nums">{item.period}</span>
      </div>
      <p className="text-blue-400 text-[11px] mb-1">{item.sector}</p>
      <p className="text-green-300/90 leading-snug mb-1.5">{item.highlight}</p>
      <p className="text-green-600 text-[11px] leading-snug">{item.stack}</p>
    </div>
  );
}

export function DataEngineerSkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<DataCategory>('all');

  const filteredModules =
    selectedCategory === 'all'
      ? SKILL_MODULES
      : SKILL_MODULES.filter((module) => module.category === selectedCategory);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-green-500">
      {/* Terminal Command Header */}
      <div className="border-b border-green-900 pb-6 space-y-5">
        <div className="text-xs text-green-600 break-all">
          <span className="text-blue-400">guest@portfolio</span>:
          <span className="text-blue-400">~</span>$ ./data_engineer_skills --source=resume_v6 --format=visual
        </div>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <Database className="w-8 h-8 text-green-400 shrink-0 mt-0.5" />
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Data Engineering &amp; Cloud Architecture
              </h2>
              <p className="text-sm text-green-400/90 mt-1">
                Cloud-native data warehouses, ETL/ELT pipelines, enterprise iPaaS, and governed AI automation.
              </p>
            </div>
          </div>
        </div>

        {/* Resume-Grounded Metric Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
          <div className="border border-green-900 bg-green-950/15 px-4 py-3">
            <div className="text-[11px] text-green-600 uppercase tracking-wider">Enterprise Tenure</div>
            <div className="text-xl font-bold text-white tabular-nums mt-1">12+ YRS</div>
            <div className="text-xs text-green-400/80 mt-0.5">Biotech · Finance · Energy</div>
          </div>
          <div className="border border-green-900 bg-green-950/15 px-4 py-3">
            <div className="text-[11px] text-green-600 uppercase tracking-wider">Multi-Cloud Stack</div>
            <div className="text-xl font-bold text-blue-400 tabular-nums mt-1">3 CLOUDS</div>
            <div className="text-xs text-green-400/80 mt-0.5">Azure/Fabric · AWS · GCP</div>
          </div>
          <div className="border border-green-900 bg-green-950/15 px-4 py-3">
            <div className="text-[11px] text-green-600 uppercase tracking-wider">Regulated Compliance</div>
            <div className="text-xl font-bold text-amber-400 tabular-nums mt-1">5 STANDARDS</div>
            <div className="text-xs text-green-400/80 mt-0.5">FDA GxP · HIPAA · NIST · SOC 2 · GDPR</div>
          </div>
          <div className="border border-green-900 bg-green-950/15 px-4 py-3">
            <div className="text-[11px] text-green-600 uppercase tracking-wider">Graduate Credential</div>
            <div className="text-xl font-bold text-green-400 tabular-nums mt-1">M.S. DATA</div>
            <div className="text-xs text-green-400/80 mt-0.5">Data Science · Utica University</div>
          </div>
        </div>
      </div>

      {/* Primary Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Competency Radar */}
        <div className="border border-green-900 bg-[#050a06] p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-green-900/70 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <Cloud className="w-4 h-4 text-blue-400 shrink-0" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                [CHART_01] Domain Architecture Coverage
              </h3>
            </div>
            <span className="text-[11px] text-green-600 tabular-nums">6 AXES</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="72%" data={DOMAIN_RADAR_DATA}>
                <PolarGrid stroke="#14532d" strokeDasharray="3 3" />
                <PolarAngleAxis
                  dataKey="domain"
                  tick={{ fill: '#86efac', fontSize: 11, fontFamily: 'monospace' }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 100]}
                  tick={{ fill: '#15803d', fontSize: 10, fontFamily: 'monospace' }}
                  axisLine={false}
                />
                <Tooltip content={<RadarTooltip />} />
                <Radar
                  name="Domain Depth"
                  dataKey="depth"
                  stroke="#4ade80"
                  strokeWidth={2}
                  fill="#22c55e"
                  fillOpacity={0.25}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-green-600 mt-2">
            &gt; Hover any vertex to inspect production tools and architecture focus from resume.
          </p>
        </div>

        {/* Chart 2: Production Experience by Core Data Skill */}
        <div className="border border-green-900 bg-[#050a06] p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-green-900/70 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-green-400 shrink-0" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                [CHART_02] Years by Core Data Discipline
              </h3>
            </div>
            <span className="text-[11px] text-green-600 tabular-nums">2014–2026</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={CORE_STACK_YEARS}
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
                  dataKey="skill"
                  width={150}
                  tick={{ fill: '#d1fae5', fontSize: 11, fontFamily: 'monospace' }}
                  stroke="#166534"
                />
                <Tooltip
                  cursor={{ fill: 'rgba(34, 197, 94, 0.08)' }}
                  content={<YearsTooltip />}
                />
                <Bar dataKey="years" radius={[0, 2, 2, 0]} barSize={18}>
                  {CORE_STACK_YEARS.map((entry) => (
                    <Cell key={entry.skill} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-green-600 mt-2">
            &gt; Derived from documented production roles across 2014–2026. Hover bars for stack details.
          </p>
        </div>
      </div>

      {/* Chart 3: Data Engineering Impact Across Regulated Sectors */}
      <div className="border border-green-900 bg-[#050a06] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-green-900/70 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Workflow className="w-4 h-4 text-amber-400 shrink-0" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              [CHART_03] Production Data Engineering Tenure by Organization
            </h3>
          </div>
          <span className="text-[11px] text-green-600 tabular-nums">YEARS IN ROLE</span>
        </div>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ROLE_DATA_SCOPE}
              margin={{ top: 10, right: 20, left: 0, bottom: 8 }}
            >
              <CartesianGrid stroke="#14532d" strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="company"
                tick={{ fill: '#d1fae5', fontSize: 12, fontFamily: 'monospace' }}
                stroke="#166534"
              />
              <YAxis
                unit="y"
                domain={[0, 6]}
                tick={{ fill: '#4ade80', fontSize: 11, fontFamily: 'monospace' }}
                stroke="#166534"
              />
              <Tooltip
                cursor={{ fill: 'rgba(34, 197, 94, 0.08)' }}
                content={<RoleTooltip />}
              />
              <Bar dataKey="years" radius={[2, 2, 0, 0]} barSize={48}>
                {ROLE_DATA_SCOPE.map((entry) => (
                  <Cell key={entry.company} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mt-4 pt-4 border-t border-green-900/60 text-xs">
          {ROLE_DATA_SCOPE.map((role) => (
            <div key={role.company} className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-white">{role.company}</span>
                <span className="text-green-500 tabular-nums">{role.years.toFixed(1)}y</span>
              </div>
              <div className="text-blue-400 text-[11px]">{role.sector}</div>
              <div className="text-green-600 text-[11px] leading-snug">{role.period}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Filterable Terminal Skill Matrix */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-white">
            --- DATA ENGINEERING SKILL MATRIX ---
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
                      ? 'border-green-400 bg-green-500/20 text-white font-bold'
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
              className="border border-green-900 hover:border-green-500 transition-colors bg-green-950/10 p-5 flex flex-col justify-between space-y-4"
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
                <span className="text-green-600 mr-2">$ stack:</span>
                {mod.tools.join(' · ')}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certifications & Regulated Frameworks Footer Block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="border border-green-900 bg-[#050a06] p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-green-900/70 pb-3">
            <Award className="w-4 h-4 text-amber-400 shrink-0" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Data &amp; AI Credentials
            </h3>
          </div>
          <ul className="space-y-3 text-xs">
            {DATA_CERTIFICATIONS.map((cert) => (
              <li
                key={`${cert.year}-${cert.name}`}
                className="flex items-start justify-between gap-4 border-b border-green-950 pb-2.5 last:border-b-0 last:pb-0"
              >
                <div className="min-w-0">
                  {cert.url ? (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-green-300 font-bold hover:text-white hover:underline inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>{cert.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    </a>
                  ) : (
                    <div className="text-green-300 font-bold">{cert.name}</div>
                  )}
                  <div className="text-green-600 mt-0.5">{cert.issuer}</div>
                </div>
                <span className="text-amber-400 tabular-nums shrink-0 font-bold">
                  [{cert.year}]
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-green-900 bg-[#050a06] p-5 space-y-4">
          <div className="flex items-center gap-2 border-b border-green-900/70 pb-3">
            <ShieldCheck className="w-4 h-4 text-green-400 shrink-0" />
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Enterprise Platform Highlights
            </h3>
          </div>
          <ul className="space-y-3 text-xs text-green-400/90 leading-relaxed">
            <li className="flex gap-2">
              <span className="text-blue-400 shrink-0">&gt;</span>
              <span>
                <strong className="text-white">Synapse → Microsoft Fabric:</strong> Led enterprise warehouse transition with end-to-end validation and reconciliation for uninterrupted BI reporting.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400 shrink-0">&gt;</span>
              <span>
                <strong className="text-white">Company-Wide Workato Admin:</strong> Deployed enterprise automation platform across Data Management and cross-functional departments.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400 shrink-0">&gt;</span>
              <span>
                <strong className="text-white">AI Agents &amp; MCP:</strong> Built Microsoft Copilot Studio agents connected to warehouse APIs and developed Model Context Protocol (MCP) integrations for MuleSoft APIs.
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400 shrink-0">&gt;</span>
              <span>
                <strong className="text-white">GxP &amp; HIPAA Ready:</strong> Traceable clinical, lab (LIMS/EDC), and ERP data workflows aligned with FDA GxP, HIPAA, NIST, SOC 2, and GDPR.
              </span>
            </li>
          </ul>
          <div className="pt-2 border-t border-green-900/60 flex items-center gap-2 text-[11px] text-green-600">
            <BrainCircuit className="w-3.5 h-3.5 text-green-500 shrink-0" />
            <span>M.S. Data Science Capstone: NYC Airbnb Pricing Prediction (KNN, ANN, Linear Regression)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
