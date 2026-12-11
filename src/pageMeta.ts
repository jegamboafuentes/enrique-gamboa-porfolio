export type TabId =
  | 'resume'
  | 'data_engineer_skills'
  | 'software_developer_skills'
  | 'github'
  | 'projects';

export interface PageMetaConfig {
  id: TabId;
  path: string;
  aliases: string[];
  commandLabel: string;
  shortLabel: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: string;
}

export const PAGE_META: Record<TabId, PageMetaConfig> = {
  resume: {
    id: 'resume',
    path: '/',
    aliases: ['/resume', '/resume.sh'],
    commandLabel: './resume.sh',
    shortLabel: './resume.sh',
    title: 'Enrique Gamboa – Senior Data Engineer & Integration Architect',
    description:
      'Portfolio and resume of Jorge Enrique Gamboa Fuentes — 12+ years building cloud data warehouses (Azure Synapse, Microsoft Fabric, AWS, GCP), MuleSoft, Workato, and Copilot Studio agents.',
    ogImage: '/og/resume.jpg',
    ogImageAlt: 'Enrique Gamboa Linux Terminal Portfolio and Resume Preview',
    ogType: 'profile',
  },
  data_engineer_skills: {
    id: 'data_engineer_skills',
    path: '/data-engineer-skills',
    aliases: ['/data_engineer_skills', '/data-engineering'],
    commandLabel: './data_engineer_skills',
    shortLabel: './data_engineer_skills',
    title: 'Data Engineering Skills – Enrique Gamboa',
    description:
      'Interactive breakdown of Enrique Gamboa’s Data Engineering stack: Azure Synapse to Microsoft Fabric, AWS, GCP, MuleSoft, Dell Boomi, Workato, Power BI, FDA GxP, and HIPAA.',
    ogImage: '/og/data-engineer-skills.jpg',
    ogImageAlt: 'Enrique Gamboa Data Engineering Skills and Charts Preview',
    ogType: 'website',
  },
  software_developer_skills: {
    id: 'software_developer_skills',
    path: '/software-developer-skills',
    aliases: ['/software_developer_skills', '/software-engineering'],
    commandLabel: './software_developer_skills',
    shortLabel: './software_developer_skills',
    title: 'Software Developer Skills – Enrique Gamboa',
    description:
      'Interactive overview of Enrique Gamboa’s Software Engineering stack: Python, Java, Kafka, Akka, Docker, Kubernetes, Terraform, MCP, and MIT Bitcoin Hackathon 1st Place.',
    ogImage: '/og/software-developer-skills.jpg',
    ogImageAlt: 'Enrique Gamboa Software Developer Skills and Architecture Preview',
    ogType: 'website',
  },
  github: {
    id: 'github',
    path: '/github',
    aliases: ['/github.sh'],
    commandLabel: './github.sh',
    shortLabel: './github.sh',
    title: 'GitHub Repositories – Enrique Gamboa',
    description:
      'Explore open-source repositories, contribution activity, and production code by Jorge Enrique Gamboa Fuentes across Data Engineering, AI, and Bitcoin Lightning.',
    ogImage: '/og/github.jpg',
    ogImageAlt: 'Enrique Gamboa GitHub Repositories and Contributions Preview',
    ogType: 'website',
  },
  projects: {
    id: 'projects',
    path: '/projects',
    aliases: ['/projects.sh'],
    commandLabel: './projects.sh',
    shortLabel: './projects.sh',
    title: 'Projects & Technical Articles – Enrique Gamboa',
    description:
      'Published Medium articles and hands-on engineering projects by Enrique Gamboa covering AI, cloud data pipelines, MuleSoft, IoT, and MIT Bitcoin Hackathon builds.',
    ogImage: '/og/projects.jpg',
    ogImageAlt: 'Enrique Gamboa Technical Projects and Medium Publications Preview',
    ogType: 'website',
  },
};

export const ORDERED_TABS: PageMetaConfig[] = [
  PAGE_META.resume,
  PAGE_META.data_engineer_skills,
  PAGE_META.software_developer_skills,
  PAGE_META.github,
  PAGE_META.projects,
];

export function resolveTabFromPath(pathname: string): TabId {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  for (const page of ORDERED_TABS) {
    if (page.path === normalized || page.aliases.includes(normalized)) {
      return page.id;
    }
  }
  return 'resume';
}
