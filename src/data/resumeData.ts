export type DomainId = 'all' | 'cloud' | 'automation' | 'security' | 'virtualization';

export interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
  domain: DomainId;
}

export interface ArchitectureNode {
  id: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  domain: Exclude<DomainId, 'all'>;
  x: number;
  y: number;
  metrics: string[];
  technologies: string[];
  summary: string;
  proofPoints: string[];
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label: string;
}

export interface ExperienceBullet {
  text: string;
  highlight?: string;
  domains: Exclude<DomainId, 'all'>[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  industry: string;
  scaleBadge: string;
  bullets: ExperienceBullet[];
}

export interface SkillPillar {
  id: Exclude<DomainId, 'all'>;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
}

export interface ProjectItem {
  name: string;
  repo: string;
  tagline: string;
  language: string;
  category: Exclude<DomainId, 'all'>;
  highlights: string[];
}

export const PROFILE = {
  name: 'Chad Rothermel',
  initials: 'CR',
  headline: 'Enterprise Systems Architect',
  subheadline: 'Senior Cloud, Infrastructure & AI-Enabled Automation Engineer',
  location: 'Millersburg, PA (Remote / Hybrid)',
  phone: '(717) 991-0868',
  phoneHref: 'tel:+17179910868',
  email: 'crothermel@gmail.com',
  emailHref: 'mailto:crothermel@gmail.com',
  githubUsername: 'chadrothermel-dev',
  githubUrl: 'https://github.com/chadrothermel-dev',
  availability:
    'Open to Principal / Staff / Architect, Senior Cloud Infrastructure & Senior Systems Administrator Roles',
  summary:
    'Enterprise Systems Architect and Senior Cloud & Infrastructure Engineer with over 20 years of experience designing, migrating, securing, and automating hybrid Microsoft Azure, supporting AWS, Microsoft 365, and virtualized data center environments supporting 1,200+ users and 2,000+ servers across regulated insurance and banking sectors. Proven track record leading zero-disruption Dell Apex and cloud migrations, cutting SIEM ingestion overhead across Cribl, Elastic, and Microsoft Sentinel, securing enterprise and AI data with Microsoft Purview, automating hybrid estates with PowerShell, Terraform, Ansible, and Azure DevOps, and applying modern AI platforms (Copilot Studio, Azure AI Foundry, GitHub Copilot, Claude Code, Antigravity) to accelerate engineering and operational planning.',
};

export const EXECUTIVE_METRICS: MetricItem[] = [
  {
    value: '20+ yrs',
    label: 'Enterprise Architecture',
    sublabel: 'Regulated Insurance & Banking',
    domain: 'all',
  },
  {
    value: '2,000+',
    label: 'Hybrid Server Footprint',
    sublabel: 'Zero-downtime Dell Apex & Azure Arc',
    domain: 'virtualization',
  },
  {
    value: '~$85K/yr',
    label: 'SaaS Spend Eliminated',
    sublabel: '4 redundant platforms retired to M365',
    domain: 'cloud',
  },
  {
    value: '-30% / -40%',
    label: 'SIEM Volume & MTTD',
    sublabel: 'Cribl + Elastic + Sentinel optimization',
    domain: 'security',
  },
  {
    value: '15+ hrs/wk',
    label: 'Engineering Time Saved',
    sublabel: 'PowerShell, Terraform, Ansible & CI/CD',
    domain: 'automation',
  },
  {
    value: '99.95%',
    label: 'Uptime & 6 Clean Audits',
    sublabel: 'Zero critical regulatory findings',
    domain: 'security',
  },
];

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: 'hybrid-cloud',
    shortTitle: 'Hybrid Cloud & Identity',
    title: 'Hybrid Cloud, Identity & Endpoint Governance',
    subtitle: 'Azure Arc · AWS · Entra ID · M365 · Intune',
    domain: 'cloud',
    x: 190,
    y: 90,
    metrics: ['1,200+ users governed', '~$85K/yr SaaS savings', 'Zero customer outages'],
    technologies: [
      'Microsoft Azure (IaaS, PaaS, Azure Arc)',
      'AWS Infrastructure Administration',
      'Microsoft Entra ID',
      'Microsoft 365 & Exchange Online',
      'Microsoft Intune',
      'SaaS Rationalization',
    ],
    summary:
      'Unified hybrid cloud control plane spanning Azure, Azure Arc, and AWS paired with Zero Trust identity and endpoint management.',
    proofPoints: [
      'Architected and governed hybrid Azure (Azure Arc), AWS, M365, and Intune for 1,200+ users.',
      'Retired 4 redundant third-party SaaS platforms into native M365 capabilities, cutting spend by ~$85K/year.',
      'Spearheaded bank-wide migration to Azure, M365, Entra ID, and Intune across 500+ users with zero customer-facing outages.',
    ],
  },
  {
    id: 'ai-automation',
    shortTitle: 'IaC & AI Automation',
    title: 'Infrastructure-as-Code & AI-Enabled Operations',
    subtitle: 'Terraform · PowerShell · Ansible · Copilot Studio · Foundry',
    domain: 'automation',
    x: 530,
    y: 90,
    metrics: ['15+ eng hrs/wk saved', '~50% faster audit prep', 'Zero config drift'],
    technologies: [
      'PowerShell',
      'Terraform',
      'Ansible',
      'Azure DevOps (IaC & CI/CD)',
      'Copilot Studio & Azure AI Foundry',
      'GitHub Copilot, Claude Code & Antigravity',
    ],
    summary:
      'Declarative provisioning, configuration-drift elimination, and practical AI agent workflows accelerating compliance and daily operations.',
    proofPoints: [
      'Automated hybrid provisioning across 2,000+ Windows, RHEL, and virtual systems using PowerShell, Terraform, Ansible, and Azure DevOps.',
      'Applied Copilot Studio, Azure AI Foundry, GitHub Copilot, Claude Code, and Antigravity for automation, compliance reporting, and operational planning.',
      'Built PowerShell automation frameworks cutting monthly audit-prep and Veeam backup validation effort by ~50%.',
    ],
  },
  {
    id: 'observability',
    shortTitle: 'Observability & SIEM',
    title: 'Telemetry Routing & SIEM Pipeline Optimization',
    subtitle: 'Cribl Stream · Microsoft Sentinel · Elastic · SolarWinds',
    domain: 'security',
    x: 530,
    y: 255,
    metrics: ['~30% less SIEM noise', '~40% faster detection', '2,000+ servers covered'],
    technologies: [
      'Cribl Stream',
      'Microsoft Sentinel',
      'Elastic Stack',
      'SolarWinds',
      'SIEM & Log Pipeline Optimization',
      'ServiceNow High-Severity RCA',
    ],
    summary:
      'High-efficiency log routing and observability pipelines that strip noisy telemetry before ingestion while sharpening threat detection.',
    proofPoints: [
      'Engineered and tuned enterprise observability and security log pipelines across Cribl, Elastic, Microsoft Sentinel, and SolarWinds for 2,000+ servers.',
      'Reduced noisy SIEM log ingestion volume by ~30%, curbing ingestion costs without sacrificing audit visibility.',
      'Cut average incident detection time by ~40% and reduced repeat P1/P2 infrastructure incidents by ~35%.',
    ],
  },
  {
    id: 'security-dr',
    shortTitle: 'Data Security & DR',
    title: 'Purview Governance, PAM & Cyber Resilience',
    subtitle: 'Microsoft Purview · CyberArk · Rubrik · Veeam · Avamar',
    domain: 'security',
    x: 190,
    y: 255,
    metrics: ['Zero compliance findings', '6 consecutive clean audits', '3-site validated DR'],
    technologies: [
      'Microsoft Purview (Data Security & Governance)',
      'CyberArk (PAM)',
      'Rubrik Security Cloud',
      'Veeam Backup & Replication',
      'EMC Avamar / Data Domain',
      'Disaster Recovery & Continuity',
    ],
    summary:
      'Defense-in-depth data governance for enterprise and AI workloads, privileged access management, and immutable multi-site recovery.',
    proofPoints: [
      'Designed and enforced Microsoft Purview data security, governance, compliance controls, and lifecycle policies across 1,200+ accounts with zero findings.',
      'Governed CyberArk-integrated systems and Rubrik Security Cloud alongside ServiceNow change governance.',
      'Passed 6 consecutive annual financial regulatory audits with zero critical findings and authored repeatable 3-site DR failover runbooks.',
    ],
  },
  {
    id: 'virtualization-core',
    shortTitle: 'Virtualization & HCI',
    title: 'Data Center Virtualization & HCI Core',
    subtitle: 'Dell Apex · VMware vSphere · VxRail · Cisco UCS · RHEL',
    domain: 'virtualization',
    x: 360,
    y: 172,
    metrics: ['40+ critical apps migrated', 'Zero unplanned downtime', '99.95% uptime SLA'],
    technologies: [
      'Dell Apex',
      'VMware vSphere',
      'Dell EMC VxRail (HCI)',
      'Cisco UCS',
      'Windows Server & RHEL',
      'Active Directory, GPO, DNS, DHCP, SAN',
    ],
    summary:
      'Resilient core compute and storage backbone engineered for zero-disruption migrations and high-availability regulated workloads.',
    proofPoints: [
      'Led end-to-end architectural planning and production cutover across a 2,000+ server footprint to Dell Apex (40+ business-critical apps, zero unplanned downtime).',
      'Sustained 99.95% uptime across enterprise VMware vSphere and hyper-converged infrastructure clusters.',
      'Administered multi-site Cisco UCS blade servers, vSphere clusters, SAN storage, AD, and 6-node Exchange DAGs.',
    ],
  },
];

export const ARCHITECTURE_EDGES: ArchitectureEdge[] = [
  { from: 'hybrid-cloud', to: 'virtualization-core', label: 'Azure Arc / Hybrid' },
  { from: 'ai-automation', to: 'virtualization-core', label: 'Terraform & Ansible' },
  { from: 'ai-automation', to: 'hybrid-cloud', label: 'IaC & AI Workflows' },
  { from: 'virtualization-core', to: 'observability', label: 'Cribl Telemetry' },
  { from: 'virtualization-core', to: 'security-dr', label: 'Rubrik / Veeam / PAM' },
  { from: 'hybrid-cloud', to: 'security-dr', label: 'Purview & Entra' },
  { from: 'observability', to: 'ai-automation', label: 'RCA & Automation' },
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    id: 'cloud',
    title: 'Cloud, Identity & AI Platforms',
    subtitle: 'Hybrid cloud landing zones, Zero Trust identity, and practical AI platforms',
    skills: [
      'Microsoft Azure (IaaS, PaaS, Azure Arc)',
      'AWS (Infrastructure Administration)',
      'Microsoft Entra ID',
      'Microsoft 365',
      'Microsoft Intune',
      'Exchange Online',
      'Microsoft Purview (Data Security & Governance)',
      'Copilot Studio',
      'Azure AI Foundry',
      'GitHub Copilot',
      'Claude Code',
      'Antigravity',
      'SaaS Rationalization',
    ],
  },
  {
    id: 'automation',
    title: 'Automation, IaC & Architecture Leadership',
    subtitle: 'Drift-free hybrid estates, CI/CD pipelines, and governance workflows',
    skills: [
      'PowerShell',
      'Terraform',
      'Ansible',
      'Azure DevOps (IaC & CI/CD)',
      'ServiceNow (Incident, Change, High-Severity RCA)',
      'Financial & Regulatory Audit Alignment',
      'Technical Architecture Documentation & SOPs',
      'Roadmapping & Capacity Workflows',
      'Vendor Evaluation',
      'Technical Mentoring',
    ],
  },
  {
    id: 'security',
    title: 'Observability, Security & Continuity',
    subtitle: 'SIEM cost optimization, PAM, immutable backups, and rapid recovery',
    skills: [
      'Cribl',
      'Microsoft Sentinel',
      'Elastic',
      'SolarWinds',
      'SIEM & Log Pipeline Optimization',
      'CyberArk (PAM)',
      'Rubrik Security Cloud',
      'Veeam Backup & Replication',
      'EMC Avamar / Data Domain',
      'Disaster Recovery & Continuity',
    ],
  },
  {
    id: 'virtualization',
    title: 'Virtualization, Compute & Core Systems',
    subtitle: 'Enterprise HCI, hybrid Windows/Linux fleets, and core network services',
    skills: [
      'VMware vSphere',
      'Dell EMC VxRail (HCI)',
      'Dell Apex',
      'Cisco UCS',
      'Windows Server',
      'Red Hat Enterprise Linux (RHEL)',
      'Active Directory',
      'Group Policy',
      'DNS & DHCP',
      'SAN Storage',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'church-mutual',
    role: 'Senior Systems Engineer',
    company: 'Church Mutual Insurance',
    location: 'Merrill, WI (Hybrid / Remote)',
    period: 'January 2024 – December 2026',
    industry: 'Regulated Insurance',
    scaleBadge: '2,000+ Servers · 1,200+ Users',
    bullets: [
      {
        highlight: 'Zero-Downtime Dell Apex Cutover',
        text: 'Led end-to-end architectural planning, design, and production cutover of virtual workloads across a 2,000+ server footprint to Dell Apex, migrating 40+ business-critical applications with zero unplanned downtime and full data integrity.',
        domains: ['virtualization', 'cloud'],
      },
      {
        highlight: '~$85K/yr SaaS Rationalization',
        text: 'Architected and governed hybrid Microsoft Azure (Azure Arc), supporting AWS infrastructure, Microsoft 365, and Microsoft Intune for 1,200+ users, retiring 4 redundant third-party SaaS platforms into native M365 capabilities and cutting annual spend by ~$85K/year.',
        domains: ['cloud'],
      },
      {
        highlight: '15+ Eng Hours/Week Saved via IaC',
        text: 'Automated provisioning, configuration, and hybrid on-prem/cloud management across 2,000+ Windows, Red Hat Enterprise Linux (RHEL), and virtual systems using PowerShell, Terraform, Ansible, and Azure DevOps, saving 15+ engineering hours per week and eliminating configuration drift.',
        domains: ['automation', 'virtualization'],
      },
      {
        highlight: 'Purview Zero Findings & AI Operations',
        text: 'Designed and enforced Microsoft Purview data security, governance, compliance controls, and lifecycle policies across 1,200+ accounts with Information Security (achieving zero compliance findings), and leveraged Copilot Studio, Azure AI Foundry, GitHub Copilot, Claude Code, and Antigravity for automation, compliance reporting, and operational workflows.',
        domains: ['security', 'cloud', 'automation'],
      },
      {
        highlight: '~30% Less SIEM Noise · ~40% Faster Detection',
        text: 'Engineered and tuned enterprise observability and security log pipelines across Cribl, Elastic, Microsoft Sentinel, and SolarWinds covering 2,000+ servers, reducing noisy SIEM log ingestion volume by ~30% and cutting average incident detection time by ~40%.',
        domains: ['security'],
      },
      {
        highlight: 'HCI, CyberArk, Rubrik & Mentoring',
        text: 'Governed Dell EMC VxRail HCI clusters, CyberArk-integrated systems, and Rubrik Security Cloud while leading ServiceNow change governance, high-severity RCA, architecture SOPs, and mentoring 3 junior engineers.',
        domains: ['virtualization', 'security', 'automation'],
      },
    ],
  },
  {
    id: 'mid-penn-bank',
    role: 'Systems Architect',
    company: 'Mid Penn Bank',
    location: 'Halifax, PA',
    period: 'March 2017 – January 2024',
    industry: 'Regulated Banking',
    scaleBadge: '500+ Users · 99.95% Uptime · 6 Clean Audits',
    bullets: [
      {
        highlight: 'Bank-Wide Cloud & Identity Modernization',
        text: 'Spearheaded the bank-wide migration to Microsoft Azure, Microsoft 365, Microsoft Entra ID, and Microsoft Intune, architecting the hybrid cloud, identity, and endpoint framework with phased cutover across 500+ users and core banking services with zero customer-facing outages.',
        domains: ['cloud'],
      },
      {
        highlight: '99.95% Uptime & 6 Consecutive Clean Audits',
        text: 'Designed, implemented, and governed enterprise VMware vSphere, hyper-converged infrastructure, and DR/business continuity architectures, sustaining 99.95% uptime and passing 6 consecutive annual financial regulatory audits with zero critical findings.',
        domains: ['virtualization', 'security'],
      },
      {
        highlight: '~50% Reduction in Audit-Prep Effort',
        text: 'Built PowerShell automation frameworks for system maintenance, compliance reporting, and Veeam Backup & Replication recovery workflows, cutting monthly audit-prep and backup validation effort by ~50%.',
        domains: ['automation', 'security'],
      },
      {
        highlight: '~35% Fewer Repeat P1/P2 Incidents',
        text: 'Evaluated recurring infrastructure bottlenecks and delivered standardized architecture patterns across compute, storage, and security teams, reducing repeat P1/P2 infrastructure incidents by ~35%.',
        domains: ['virtualization', 'automation'],
      },
    ],
  },
  {
    id: 'new-enterprise',
    role: 'Senior Systems Administrator',
    company: 'New Enterprise Stone and Lime',
    location: 'New Enterprise, PA',
    period: 'September 2016 – March 2017',
    industry: 'Multi-Site Enterprise',
    scaleBadge: '3 Primary Sites · 6-Node Exchange DAG',
    bullets: [
      {
        highlight: 'Multi-Site Compute, Storage & Messaging',
        text: 'Administered multi-site enterprise infrastructure spanning Cisco UCS blade servers, VMware vSphere clusters, EMC Avamar / Data Domain storage, Active Directory, and a 6-node Exchange DAG.',
        domains: ['virtualization'],
      },
      {
        highlight: '3-Site Corporate Disaster Recovery Plan',
        text: 'Authored and validated the corporate Disaster Recovery Plan, establishing repeatable failover runbooks across 3 primary business sites.',
        domains: ['security', 'virtualization'],
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Associate of Specialized Technology, Computer Network Systems',
    institution: 'ITT Technical Institute',
  },
  {
    degree: 'Associate of Specialized Technology, Electronics Engineering Technology',
    institution: 'ITT Technical Institute',
  },
];

export const OPEN_SOURCE_PROJECTS: ProjectItem[] = [
  {
    name: 'vmware-server-builder',
    repo: 'chadrothermel-dev/vmware-server-builder',
    tagline:
      'PowerCLI + Web UI VMware vSphere server builder automating template provisioning, guest customization, and backup tagging.',
    language: 'PowerShell',
    category: 'virtualization',
    highlights: ['PowerCLI + Web UI', 'vSphere Automation', 'Backup Tagging'],
  },
  {
    name: 'syseng-kpi-tracker',
    repo: 'chadrothermel-dev/syseng-kpi-tracker',
    tagline:
      'Local-first Systems Engineering & Project KPI Studio tracking DORA, SRE, ITIL/Security, and delivery metrics on Web & Windows.',
    language: 'TypeScript',
    category: 'automation',
    highlights: ['DORA & SRE KPIs', 'ITIL & Security', 'Web + Windows App'],
  },
  {
    name: 'cipherforge',
    repo: 'chadrothermel-dev/cipherforge',
    tagline:
      'Creative, animated cross-platform password generator for Windows, macOS, and Linux with automated CI/CD releases.',
    language: 'JavaScript',
    category: 'security',
    highlights: ['Cross-Platform', 'Automated CI/CD', 'Security Utility'],
  },
  {
    name: 'tfsmith',
    repo: 'chadrothermel-dev/tfsmith',
    tagline:
      'Security-first automated Python CLI for generating, auditing, and deploying Terraform configurations with OIDC CI/CD pipelines.',
    language: 'Python',
    category: 'automation',
    highlights: ['Terraform IaC', 'OIDC CI/CD', 'Security Auditing'],
  },
  {
    name: 'azure-health-report',
    repo: 'chadrothermel-dev/azure-health-report',
    tagline:
      'Azure health, security, and as-built report generator with automated SVG + draw.io network topology diagrams using Azure Resource Graph.',
    language: 'PowerShell',
    category: 'cloud',
    highlights: ['Azure Resource Graph', 'SVG + draw.io', 'Zero Az Modules'],
  },
  {
    name: 'aws-health-report',
    repo: 'chadrothermel-dev/aws-health-report',
    tagline:
      'Enterprise AWS health, security, as-built documentation, and detailed network/security/organization mapping diagrams.',
    language: 'PowerShell',
    category: 'cloud',
    highlights: ['AWS Mapping', 'Zero SDK Deps', 'As-Built Docs'],
  },
  {
    name: 'vmware-cis-compliance-report',
    repo: 'chadrothermel-dev/vmware-cis-compliance-report',
    tagline:
      'Modular PowerShell CIS Benchmark & VCF Security Configuration Guide compliance auditor for vSphere 8.0 through VCF 9.1.',
    language: 'PowerShell',
    category: 'security',
    highlights: ['CIS Benchmark', 'VCF 9.1 Ready', 'Auditor HTML Reports'],
  },
  {
    name: 'sql-cis-compliance-report',
    repo: 'chadrothermel-dev/sql-cis-compliance-report',
    tagline:
      'Modular PowerShell CIS Benchmark compliance auditor for Microsoft SQL Server (2016–2025) with executive summary reporting.',
    language: 'PowerShell',
    category: 'security',
    highlights: ['SQL 2016–2025', 'CIS Controls', 'Executive Delivery'],
  },
  {
    name: 'my_skills',
    repo: 'chadrothermel-dev/my_skills',
    tagline:
      '67 audited AI agent skills for enterprise systems engineering, cloud architecture, security, observability, and IT operations.',
    language: 'Python',
    category: 'automation',
    highlights: ['67 Audited Skills', 'AI Operations', 'Enterprise Runbooks'],
  },
];

export const DOMAIN_FILTERS: { id: DomainId; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'cloud', label: 'Cloud & Identity' },
  { id: 'automation', label: 'AI & IaC Automation' },
  { id: 'security', label: 'Security, SIEM & DR' },
  { id: 'virtualization', label: 'Virtualization & HCI' },
];
