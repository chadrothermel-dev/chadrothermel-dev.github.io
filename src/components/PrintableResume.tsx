import { PROFILE, EDUCATION } from '../data/resumeData';

const PRINT_SKILLS = [
  {
    label: 'Cloud, Identity & AI Platforms',
    items:
      'Microsoft Azure (IaaS, PaaS, Azure Arc), AWS (Infrastructure Administration), Microsoft Entra ID, Microsoft 365, Microsoft Intune, Exchange Online, Microsoft Purview (Data Security & Governance), Copilot Studio, Azure AI Foundry, GitHub Copilot, Claude Code, Antigravity, SaaS Rationalization',
  },
  {
    label: 'Automation, IaC & Virtualization',
    items:
      'PowerShell, Terraform, Ansible, Azure DevOps (IaC & CI/CD), VMware vSphere, Dell EMC VxRail (HCI), Dell Apex, Cisco UCS, Windows Server, Red Hat Enterprise Linux (RHEL), Active Directory, Group Policy, DNS, DHCP, SAN',
  },
  {
    label: 'Observability, Security & Continuity',
    items:
      'Cribl, Microsoft Sentinel, Elastic, SolarWinds, SIEM & Log Pipeline Optimization, CyberArk (PAM), Rubrik Security Cloud, Veeam Backup & Replication, EMC Avamar / Data Domain, Disaster Recovery & Continuity',
  },
  {
    label: 'Architecture Leadership & Operations',
    items:
      'ServiceNow (Incident, Change, High-Severity RCA), Financial & Regulatory Audit Alignment, Technical Architecture Documentation & SOPs, Roadmapping & Capacity Workflows, Vendor Evaluation, Technical Mentoring',
  },
];

export function PrintableResume() {
  return (
    <article className="print-only resume-sheet" aria-label="Printable Resume">
      {/* Header */}
      <header className="resume-header">
        <h1 className="resume-name">{PROFILE.name.toUpperCase()}</h1>
        <p className="resume-title">
          {PROFILE.headline} <span className="resume-sep">|</span> {PROFILE.subheadline}
        </p>
        <p className="resume-contact">
          {PROFILE.location} <span className="resume-sep">|</span> {PROFILE.phone}{' '}
          <span className="resume-sep">|</span> {PROFILE.email}
        </p>
      </header>

      {/* Professional Summary */}
      <section className="resume-section">
        <h2 className="resume-section-heading">PROFESSIONAL SUMMARY</h2>
        <p className="resume-summary">{PROFILE.summary}</p>
      </section>

      {/* Core Technical Skills */}
      <section className="resume-section">
        <h2 className="resume-section-heading">CORE TECHNICAL SKILLS</h2>
        <div className="resume-skills">
          {PRINT_SKILLS.map((row) => (
            <p key={row.label} className="resume-skill-line">
              <strong>{row.label}:</strong> {row.items}
            </p>
          ))}
        </div>
      </section>

      {/* Professional Experience */}
      <section className="resume-section">
        <h2 className="resume-section-heading">PROFESSIONAL EXPERIENCE</h2>

        {/* Church Mutual */}
        <div className="resume-job">
          <div className="resume-job-header">
            <div className="resume-job-left">
              <strong>Senior Systems Engineer</strong>
              <span className="resume-sep">|</span>
              <span>Church Mutual Insurance, Merrill, WI (Hybrid / Remote)</span>
            </div>
            <div className="resume-job-date">January 2024 - December 2026</div>
          </div>
          <ul className="resume-bullets">
            <li>
              Led end-to-end architectural planning, design, and production cutover of virtual
              workloads across a <strong>2,000+ server footprint to Dell Apex</strong>, migrating
              40+ business-critical applications with zero unplanned downtime and full data
              integrity.
            </li>
            <li>
              Architected and governed hybrid <strong>Microsoft Azure (Azure Arc)</strong>,
              supporting AWS infrastructure, Microsoft 365, and Microsoft Intune for{' '}
              <strong>1,200+ users</strong>, retiring 4 redundant third-party SaaS platforms into
              native M365 capabilities and cutting annual spend by <strong>~$85K/year</strong>.
            </li>
            <li>
              Automated provisioning, configuration, and hybrid on-prem/cloud management across{' '}
              <strong>
                2,000+ Windows, Red Hat Enterprise Linux (RHEL), and virtual systems using
                PowerShell, Terraform, Ansible, and Azure DevOps
              </strong>
              , saving 15+ engineering hours per week and eliminating configuration drift.
            </li>
            <li>
              Designed and enforced{' '}
              <strong>
                Microsoft Purview data security, governance, compliance controls, and lifecycle
                policies across 1,200+ accounts
              </strong>{' '}
              with Information Security (achieving zero compliance findings), and leveraged Copilot
              Studio, Azure AI Foundry, GitHub Copilot, Claude Code, and Antigravity for automation,
              compliance reporting, and operational workflows.
            </li>
            <li>
              Engineered and tuned enterprise observability and security log pipelines across{' '}
              <strong>Cribl, Elastic, Microsoft Sentinel, and SolarWinds covering 2,000+ servers</strong>,
              reducing noisy SIEM log ingestion volume by <strong>~30%</strong> and cutting average
              incident detection time by <strong>~40%</strong>.
            </li>
            <li>
              Governed{' '}
              <strong>
                Dell EMC VxRail HCI clusters, CyberArk-integrated systems, and Rubrik Security Cloud
              </strong>{' '}
              while leading ServiceNow change governance, high-severity RCA, architecture SOPs, and
              mentoring 3 junior engineers.
            </li>
          </ul>
        </div>

        {/* Mid Penn Bank */}
        <div className="resume-job">
          <div className="resume-job-header">
            <div className="resume-job-left">
              <strong>Systems Architect</strong>
              <span className="resume-sep">|</span>
              <span>Mid Penn Bank, Halifax, PA</span>
            </div>
            <div className="resume-job-date">March 2017 - January 2024</div>
          </div>
          <ul className="resume-bullets">
            <li>
              Spearheaded the bank-wide migration to{' '}
              <strong>
                Microsoft Azure, Microsoft 365, Microsoft Entra ID, and Microsoft Intune
              </strong>
              , architecting the hybrid cloud, identity, and endpoint framework with phased cutover
              across 500+ users and core banking services with zero customer-facing outages.
            </li>
            <li>
              Designed, implemented, and governed enterprise <strong>VMware vSphere</strong>,
              hyper-converged infrastructure, and DR/business continuity architectures, sustaining{' '}
              <strong>99.95% uptime</strong> and passing{' '}
              <strong>6 consecutive annual financial regulatory audits</strong> with zero critical
              findings.
            </li>
            <li>
              Built <strong>PowerShell automation frameworks</strong> for system maintenance,
              compliance reporting, and Veeam Backup &amp; Replication recovery workflows, cutting
              monthly audit-prep and backup validation effort by <strong>~50%</strong>.
            </li>
            <li>
              Evaluated recurring infrastructure bottlenecks and delivered standardized architecture
              patterns across compute, storage, and security teams,{' '}
              <strong>reducing repeat P1/P2 infrastructure incidents by ~35%</strong>.
            </li>
          </ul>
        </div>

        {/* New Enterprise Stone and Lime */}
        <div className="resume-job">
          <div className="resume-job-header">
            <div className="resume-job-left">
              <strong>Senior Systems Administrator</strong>
              <span className="resume-sep">|</span>
              <span>New Enterprise Stone and Lime, New Enterprise, PA</span>
            </div>
            <div className="resume-job-date">September 2016 - March 2017</div>
          </div>
          <ul className="resume-bullets">
            <li>
              Administered multi-site enterprise infrastructure spanning{' '}
              <strong>
                Cisco UCS blade servers, VMware vSphere clusters, EMC Avamar / Data Domain storage
              </strong>
              , Active Directory, and a 6-node Exchange DAG.
            </li>
            <li>
              Authored and validated the <strong>corporate Disaster Recovery Plan</strong>,
              establishing repeatable failover runbooks across 3 primary business sites.
            </li>
          </ul>
        </div>
      </section>

      {/* Education */}
      <section className="resume-section">
        <h2 className="resume-section-heading">EDUCATION</h2>
        <div className="resume-education">
          {EDUCATION.map((edu) => (
            <p key={edu.degree} className="resume-edu-line">
              <strong>{edu.degree}</strong> <span className="resume-sep">|</span>{' '}
              <span>{edu.institution}</span>
            </p>
          ))}
        </div>
      </section>
    </article>
  );
}
