import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  BarChart3,
  Bot,
  Boxes,
  Calculator,
  Cloud,
  CloudCog,
  Code,
  Coins,
  Database,
  FileCheck,
  Fingerprint,
  GitBranch,
  Layers,
  LifeBuoy,
  Map,
  RefreshCw,
  Rocket,
  ScanSearch,
  Server,
  ShieldCheck,
  Siren,
  Smartphone,
  TrendingUp,
  Workflow,
} from 'lucide-react';

export type PracticeKey = 'spm' | 'aws' | 'cyber' | 'app';

export type Service = {
  key: PracticeKey;
  slug: string;
  name: string;
  /** Short label used in navigation & orbit */
  short: string;
  icon: LucideIcon;
  /** One-line positioning */
  tagline: string;
  /** Card summary on the homepage */
  summary: string;
  points: string[];
  hero: { title: string; lede: string };
  overview?: { title: string; paragraphs: string[] };
  platforms?: { name: string; tagline: string }[];
  offerings: { title: string; desc: string; bullets?: string[]; icon: LucideIcon }[];
  highlights: { title: string; text: string }[];
  stack?: { label: string; items: string[]; text?: string }[];
  steps?: { title: string; text: string }[];
  showIndustries?: boolean;
  caseClients?: string[];
  teamPractice?: 'spm' | 'app';
  /** True when the copy was written for the redesign and still needs business review. */
  draftCopy?: boolean;
};

export const services: Service[] = [
  /* ------------------------------------------------------------------ SPM */
  {
    key: 'spm',
    slug: 'sales-performance-management',
    name: 'Sales Performance Management',
    short: 'SPM',
    icon: TrendingUp,
    tagline: 'From plan design to payout.',
    summary:
      'Elevate your sales game with Viyal Technologies, your go-to partner for Sales Performance Management (SPM) excellence. Specialising in personalised solutions powered by Varicent and SAP Commissions, we empower businesses of all sizes to optimise sales processes and achieve strategic objectives.',
    points: ['Varicent · SAP Commissions · Xactly', 'Incentive compensation & quota', 'Managed services & support'],
    hero: {
      title: 'Optimizing Sales Impact and Operations with Strategic Sales Performance Management',
      lede: 'From plan design to payout, we help enterprises drive sales productivity, accuracy, and growth through world-class Sales Performance Management solutions.',
    },
    overview: {
      title: 'Empowering Sales Organizations with Precision and Insight',
      paragraphs: [
        'Viyal Technologies Pvt. Ltd. empowers businesses to drive sales excellence through comprehensive Sales Performance Management (SPM) services. Our seasoned consultants bring hands-on expertise in leading platforms such as SAP Commissions, Varicent, and Xactly, helping organizations streamline incentive compensation, boost visibility, and eliminate costly inefficiencies.',
        'Trusted by clients across diverse sectors—including technology, healthcare, and finance—we help organizations build high-performing, goal-aligned sales teams that consistently deliver results.',
      ],
    },
    platforms: [
      { name: 'Varicent Implementation & Managed Services', tagline: 'Effortless Onboarding. Expert Optimization. Empowered Sales Teams.' },
      { name: 'SAP Commissions & Embedded Analytics Services', tagline: 'Drive Incentive Accuracy and Sales Insights with End-to-End SAP Services' },
      { name: 'Xactly Implementation & Managed Services', tagline: 'Seamless Deployments. Scalable Support. Smarter Sales Performance.' },
    ],
    offerings: [
      {
        title: 'Incentive Compensation Management',
        desc: 'Design and deploy compensation plans that motivate performance and reduce overpayments.',
        icon: Calculator,
        bullets: [
          'Implementation and configuration of SAP Commissions, Varicent, and Xactly',
          'Credit and Pay rule setup, testing, and simulation',
          'Commission calculation audits and payout validation',
          'Plan year rollovers and version control',
        ],
      },
      {
        title: 'Embedded Analytics & Reporting',
        desc: 'Unlock visibility into sales performance with intuitive and actionable insights.',
        icon: BarChart3,
        bullets: [
          'Custom dashboards and commission statements',
          'Real-time attainment tracking and earnings transparency',
          'Integration with SAP Embedded Analytics and Power BI',
          'Audit-friendly reporting to meet compliance requirements',
        ],
      },
      {
        title: 'Sales Planning, Territory & Quota Management',
        desc: 'Maximize coverage and productivity through strategic sales planning.',
        icon: Map,
        bullets: [
          'Territory alignment and segmentation',
          'Quota allocation and capacity modeling',
          'What-if scenario planning',
          'Integration with CRM and operational data',
        ],
      },
      {
        title: 'Data Integration & Migration',
        desc: 'Seamless connectivity across your sales tech stack.',
        icon: Database,
        bullets: [
          'End-to-end integration with CRM (Salesforce, Dynamics), ERP, HRIS',
          'ETL/ELT processes for clean, secure, and scalable data flow',
          'SAP Commissions Oracle-to-HANA migration expertise',
          'Data transformation and validation frameworks',
        ],
      },
      {
        title: 'Managed Services & Support',
        desc: 'Stay focused on growth while we manage your SPM systems.',
        icon: LifeBuoy,
        bullets: [
          'SLA-driven production support and issue resolution',
          'Admin-as-a-Service for plan updates, user support, and testing',
          'Knowledge transition and enablement for in-house teams',
          'Performance optimization and audit support',
        ],
      },
    ],
    highlights: [
      { title: 'Platform-Agnostic Expertise', text: 'Certified professionals with extensive experience across leading SPM platforms like SAP Commissions, Varicent, and Xactly' },
      { title: 'End-to-End Service Delivery', text: 'Comprehensive support from strategy and implementation to analytics and optimization.' },
      { title: 'Proven Track Record', text: 'Successful implementations and multi-year support across diverse industries in North America and APAC.' },
      { title: 'Accelerated & Scalable Delivery', text: 'Rapid deployments using reusable frameworks and templates tailored to your business needs.' },
      { title: 'Data-Driven Intelligence', text: 'Embedded analytics and continuous improvement practices for informed decision-making.' },
      { title: 'Flexible Engagement Models', text: 'On-demand, retainer, and full outsourcing options to suit your operational requirements.' },
    ],
    showIndustries: true,
    caseClients: ['CCI'],
    teamPractice: 'spm',
  },

  /* ------------------------------------------------------------------ AWS */
  {
    key: 'aws',
    slug: 'aws-cloud',
    name: 'AWS Cloud',
    short: 'AWS',
    icon: Cloud,
    tagline: 'Build, migrate and run — well-architected.',
    summary:
      'Design, migrate and operate on Amazon Web Services with confidence. We build secure, scalable and cost-aware AWS foundations, modernise applications with serverless and containers, and run your cloud so your teams can focus on the product.',
    points: ['Migration & landing zones', 'Serverless, containers & DevOps', 'Cost optimisation & managed ops'],
    hero: {
      title: 'Cloud foundations that scale with your ambition',
      lede: 'From the first workload to multi-account landing zones, Viyal designs, migrates and operates AWS environments that are secure by default, observable end to end and cost-aware from day one.',
    },
    overview: {
      title: 'Cloud-native, from compute to serverless',
      paragraphs: [
        'We leverage Microsoft Azure and AWS to design and deploy scalable, secure cloud-native solutions. From compute and storage to serverless architectures, our cloud expertise ensures high availability, fast deployment, and operational efficiency that grows with your business.',
        'Our AWS practice brings that experience together with the data and application work we already deliver — so SPM integrations, analytics and custom applications land on a platform built to last.',
      ],
    },
    offerings: [
      {
        title: 'Cloud Strategy & Migration',
        desc: 'Assess, plan and move workloads with minimal disruption.',
        icon: RefreshCw,
        bullets: [
          'Portfolio discovery and migration readiness assessment',
          'Rehost, replatform and refactor roadmaps',
          'Database and data-warehouse migration',
          'Cut-over planning with rollback safety',
        ],
      },
      {
        title: 'Landing Zones & Architecture',
        desc: 'A secure, governed multi-account foundation.',
        icon: Layers,
        bullets: [
          'Multi-account setup with guardrails',
          'Network design: VPC, connectivity and edge',
          'Identity, access and least-privilege by default',
          'Reviews against the AWS Well-Architected Framework',
        ],
      },
      {
        title: 'Serverless & Containers',
        desc: 'Modernise applications for elasticity and speed.',
        icon: Boxes,
        bullets: [
          'Event-driven APIs with Lambda and API Gateway',
          'Container platforms on ECS, EKS and Fargate',
          'Microservices decomposition',
          'Resilience and auto-scaling patterns',
        ],
      },
      {
        title: 'DevOps, CI/CD & Infrastructure as Code',
        desc: 'Ship faster with repeatable, reviewable infrastructure.',
        icon: GitBranch,
        bullets: [
          'Infrastructure as code with CloudFormation, CDK or Terraform',
          'Automated build, test and deploy pipelines',
          'Environment provisioning on demand',
          'Observability with CloudWatch dashboards and alarms',
        ],
      },
      {
        title: 'Data & Analytics on AWS',
        desc: 'Turn operational data into decisions.',
        icon: Database,
        bullets: [
          'Data lakes on S3 with governed access',
          'ETL/ELT pipelines and warehousing',
          'Integration with SPM and CRM data',
          'Dashboards for business and operations teams',
        ],
      },
      {
        title: 'Cost Optimisation & Managed Operations',
        desc: 'Keep the cloud efficient, patched and healthy.',
        icon: Coins,
        bullets: [
          'Right-sizing, scheduling and savings-plan analysis',
          'Tagging and showback for spend visibility',
          'Monitoring, patching, backup and DR runbooks',
          'SLA-driven production support',
        ],
      },
    ],
    highlights: [
      { title: 'Well-architected by default', text: 'Security, reliability, performance, cost and sustainability are designed in, not bolted on.' },
      { title: 'Automation first', text: 'Everything as code — environments you can reproduce, review and roll back.' },
      { title: 'Security built in', text: 'Our cyber security practice reviews identity, network and data protection on every build.' },
      { title: 'Spend you can see', text: 'Tagging, budgets and regular optimisation reviews keep cloud costs predictable.' },
    ],
    stack: [
      { label: 'Compute', items: ['EC2', 'Lambda', 'ECS', 'EKS', 'Fargate'] },
      { label: 'Data & Storage', items: ['S3', 'RDS', 'Aurora', 'DynamoDB', 'Redshift', 'Glue'] },
      { label: 'Network & Edge', items: ['VPC', 'CloudFront', 'Route 53', 'API Gateway'] },
      { label: 'Ops & Governance', items: ['CloudFormation', 'CDK', 'Terraform', 'CloudWatch', 'IAM', 'Organizations'] },
    ],
    steps: [
      { title: 'Assess', text: 'Discover workloads, dependencies, risks and the business case.' },
      { title: 'Plan', text: 'Target architecture, landing zone and a wave-by-wave migration plan.' },
      { title: 'Migrate', text: 'Move and modernise workloads with tested cut-overs.' },
      { title: 'Optimise', text: 'Operate, tune performance and continuously reduce cost.' },
    ],
    draftCopy: true,
  },

  /* ---------------------------------------------------------------- CYBER */
  {
    key: 'cyber',
    slug: 'cyber-security',
    name: 'Cyber Security',
    short: 'Cyber',
    icon: ShieldCheck,
    tagline: 'Find exposure before attackers do.',
    summary:
      'Protect revenue data, patient records and the systems your business runs on. We assess risk, harden cloud and applications, set up detection and response, and help you build the controls and evidence your customers and auditors expect.',
    points: ['Assessments & VAPT', 'Cloud & identity security', 'Detection, response & compliance'],
    hero: {
      title: 'Security that keeps pace with your business',
      lede: 'Compensation data, patient records and customer information deserve more than a firewall. Viyal helps you find exposure early, harden what matters and respond fast — without slowing delivery down.',
    },
    overview: {
      title: 'Protection designed around your data',
      paragraphs: [
        'Sales compensation platforms hold salaries and personal data. Healthcare platforms hold patient records. Our cyber security practice grew out of protecting exactly these systems for our clients.',
        'We combine assessment, engineering and operations — so findings turn into fixes, and fixes turn into lasting controls across your cloud, applications and people.',
      ],
    },
    offerings: [
      {
        title: 'Security Assessment & VAPT',
        desc: 'Know your real exposure, prioritised by risk.',
        icon: ScanSearch,
        bullets: [
          'Vulnerability assessment and penetration testing',
          'Web, API and mobile application testing',
          'External attack-surface review',
          'Clear, prioritised remediation reports',
        ],
      },
      {
        title: 'Cloud Security Posture',
        desc: 'Secure AWS and Azure configurations at scale.',
        icon: Cloud,
        bullets: [
          'Configuration review against CIS Benchmarks',
          'Guardrails, logging and threat detection setup',
          'Encryption and key-management design',
          'Continuous posture monitoring',
        ],
      },
      {
        title: 'Identity & Zero Trust',
        desc: 'The right access, for the right people, for the right time.',
        icon: Fingerprint,
        bullets: [
          'Single sign-on and multi-factor authentication',
          'Least-privilege role design and access reviews',
          'Privileged access management',
          'Zero-trust architecture roadmap',
        ],
      },
      {
        title: 'Application Security & DevSecOps',
        desc: 'Security built into how software is made.',
        icon: Code,
        bullets: [
          'Secure SDLC and threat modelling',
          'Code, dependency and container scanning in CI/CD',
          'OWASP Top 10 and ASVS-aligned reviews',
          'Secrets management practices',
        ],
      },
      {
        title: 'Monitoring, Detection & Incident Response',
        desc: 'See threats early and respond with a plan.',
        icon: Siren,
        bullets: [
          'Centralised logging and alerting',
          'Detection use-cases mapped to MITRE ATT&CK',
          'Incident response playbooks and drills',
          'Post-incident review and hardening',
        ],
      },
      {
        title: 'Governance, Risk & Compliance',
        desc: 'Controls and evidence that stand up to scrutiny.',
        icon: FileCheck,
        bullets: [
          'Readiness for ISO/IEC 27001, SOC 2, HIPAA and GDPR',
          'Policies, risk registers and control mapping',
          'Vendor and third-party risk reviews',
          'Security awareness for your teams',
        ],
      },
    ],
    highlights: [
      { title: 'Risk-first, not tool-first', text: 'We prioritise by business impact, so effort goes where it reduces real risk.' },
      { title: 'From finding to fix', text: 'Our engineers help remediate — not just report — what we find.' },
      { title: 'Built for regulated data', text: 'Experience with compensation and healthcare platforms shapes how we protect yours.' },
      { title: 'Framework aligned', text: 'Work maps to NIST CSF, CIS, OWASP and MITRE ATT&CK for clear, comparable progress.' },
    ],
    stack: [
      { label: 'Frameworks', items: ['NIST CSF', 'ISO/IEC 27001', 'CIS Benchmarks', 'SOC 2'] },
      { label: 'Application', items: ['OWASP Top 10', 'OWASP ASVS', 'SAST', 'DAST', 'SCA'] },
      { label: 'Detection', items: ['MITRE ATT&CK', 'SIEM', 'EDR', 'Threat modelling'] },
      { label: 'Cloud', items: ['IAM', 'GuardDuty', 'Security Hub', 'KMS', 'Azure Defender'] },
    ],
    steps: [
      { title: 'Identify', text: 'Map assets, data flows and threats.' },
      { title: 'Protect', text: 'Harden identity, cloud and applications.' },
      { title: 'Detect', text: 'Monitor continuously and alert on what matters.' },
      { title: 'Respond', text: 'Contain, recover and learn with practised playbooks.' },
    ],
    draftCopy: true,
  },

  /* ------------------------------------------------------------------ APP */
  {
    key: 'app',
    slug: 'application-development',
    name: 'Application Development',
    short: 'App Dev',
    icon: Smartphone,
    tagline: 'Digitally excellent, valuable applications.',
    summary:
      'Build powerful, scalable applications with Viyal’s Microsoft Application Development services. Leverage the Microsoft Power Platform to streamline operations, enhance productivity, and drive business value. Viyal delivers enterprise-grade solutions tailored to your goals for digital transformation and growth.',
    points: ['React · .NET · C#', 'Power Apps · Power Automate · Power BI', 'Responsive, multi-device'],
    hero: {
      title: 'Create digitally excellent and valuable applications',
      lede: 'Want to take your customers beyond the generic application development experience? Team with Viyal Technologies for Microsoft Application Development- We offer you a reliable and robust toolset built with multi-device versatility delivering a one-stop-shop for all your business needs.',
    },
    overview: {
      title: 'Custom code and low-code, under one roof',
      paragraphs: [
        'We specialize in delivering end-to-end services across Power Apps, Power Automate, and Power BI to help businesses streamline operations, enhance productivity, and make data-driven decisions. Our customized low-code solutions are designed to meet your unique business needs, enabling you to innovate efficiently and achieve strategic outcomes with confidence.',
        "viyal technologies specializes in creating responsive designs that enhance usability and engagement, ensuring your website looks great on any device. Let us help you optimize your online presence for today's mobile-first world!",
      ],
    },
    offerings: [
      {
        title: 'SharePoint',
        desc: 'Effortlessly connect custom applications with SharePoint to improve collaboration, optimize data management, and streamline workflows, all within the user-friendly SharePoint interface.',
        icon: Layers,
      },
      {
        title: 'AI',
        desc: 'Unlock the power of AI in PowerApps to streamline processes and automate workflows, enabling your team to focus on strategic initiatives. Create tailored solutions that enhance productivity and drive innovation across your organization.',
        icon: Bot,
      },
      {
        title: 'Power Automate',
        desc: 'Streamline processes and workflows by connecting PowerApps with Power Automate, allowing for smooth data transfers and task automation that enhance productivity.',
        icon: Workflow,
      },
      {
        title: 'Power Azure',
        desc: 'Utilize Azure services to enrich PowerApps capabilities, enabling advanced features such as AI-driven analytics, IoT integration, and scalable cloud storage solutions.',
        icon: CloudCog,
      },
      {
        title: 'Dashboards and reports',
        desc: 'Visualize and analyze data from PowerApps in Power BI dashboards and reports, empowered users to gain valuable insights and make informed decisions.',
        icon: Activity,
      },
      {
        title: 'Logic Flows',
        desc: 'Integrate PowerApps with Logic Flows to automate business processes, initiate actions, and connect effortlessly with other Microsoft and third-party services.',
        icon: Server,
      },
    ],
    highlights: [
      { title: 'Ideate → Support', text: 'One team from roadmap and MVP through QA, deployment and ongoing enhancements.' },
      { title: 'Low-code where it fits', text: 'Power Platform for speed; custom React and .NET where you need full control.' },
      { title: 'Mobile-first', text: 'Responsive designs that enhance usability and engagement on any device.' },
      { title: 'Measurable outcomes', text: 'Thousands of manual hours removed and approvals cut in half for our clients.' },
    ],
    stack: [
      {
        label: 'Front End',
        items: ['ReactJS', 'TypeScript', 'Html5', 'Css', 'JavaScript'],
        text: 'We craft intuitive, responsive user interfaces using modern frameworks like ReactJS, TypeScript, and JavaScript. With a strong command of MaterialUI, FluentUI, HTML5, and CSS, our front-end team delivers seamless, visually polished applications that enhance user engagement and ensure design consistency across platforms.',
      },
      {
        label: 'Back End',
        items: ['.Net', 'C#'],
        text: 'Our back-end team builds scalable, secure, and high-performance applications using robust frameworks like .NET and Spring, with core expertise in C# and Java. From complex business logic to secure APIs and data processing, we power reliable infrastructures that drive mission-critical systems.',
      },
      {
        label: 'Database',
        items: ['PostgreSQL', 'SQL Server', 'MySQL'],
        text: 'We deliver robust, high-performance database solutions tailored to your needs—ensuring data integrity, availability, and speed. With deep expertise in MySQL, MSSQL, and PostgreSQL, we design scalable architectures, optimize queries, and implement secure, efficient data strategies for reliable analytics and operations.',
      },
      {
        label: 'Cloud',
        items: ['AWS', 'Azure'],
        text: 'We leverage Microsoft Azure and AWS to design and deploy scalable, secure cloud-native solutions. From compute and storage to serverless architectures, our cloud expertise ensures high availability, fast deployment, and operational efficiency that grows with your business.',
      },
    ],
    caseClients: ['Tire Reseller', 'DNP'],
    teamPractice: 'app',
  },
];

export const serviceByKey = Object.fromEntries(services.map((s) => [s.key, s])) as Record<PracticeKey, Service>;
export const serviceBySlug = (slug: string | undefined) => services.find((s) => s.slug === slug);

export const knockdok = {
  name: 'KnockDok',
  title: 'KNOCKDOK : The Digital Hospital Platform',
  lede: 'KnockDok enables seamless healthcare administration anywhere at any time with just a few clicks.',
  summary:
    'KnockDok from Viyal Technologies is bridging the communication gap between doctors and patients. KnockDok is a brilliant solution created in response to the demand for best practices, evidence-based medicine, uniform terminologies, and systematic documentation driven by digital medical transformations.',
  intro:
    'KnockDok by Viyal Technologies is a  designed to simplify doctor-patient communication and streamline clinic operations. Built to meet modern healthcare standards, it handles billing, front office tasks, health records, and documentation. With smart templates, it enables quick creation of electronic health records, helping practitioners manage their workflow efficiently and effectively.',
  challenges: [
    'Lack of health records of patients’ most recent hospital visits.',
    'Lack of information regarding patients’ follow-up consultations.',
    'Lack of ample space to store patient records.',
    'Lack of adequate space in clinics to seat your patients.',
    'Inability to schedule patients’ consultations.',
    'Failure to manage time efficiently for consultation schedules.',
    'Managing the operational requirements of the hospitals / clinics / individual physicians.',
    'Managing the revenue of the systems.',
  ],
  platform:
    'KnockDok is a comprehensive healthcare platform that streamlines clinical, administrative, and operational workflows across modern facilities. It offers easy maintenance, configuration, and flexible payment options to reduce costs and optimize resource use. With multi-tenant architecture supporting on-premise and subscription models, hospitals can choose their deployment. KnockDok integrates patient management, labs, pharmacy, insurance claims, and billing into one unified system. By facilitating data exchange among stakeholders, it provides actionable insights through real-time dashboards and customizable reports, improving patient care and financial management.',
  features: [
    { title: 'Flexible Deployment', text: 'On-premise or cloud, with fast onboarding and optimal resource use.' },
    { title: 'Unified Operations', text: 'All hospital services on one efficient platform, reducing manual tasks.' },
    { title: 'Connected Data', text: 'Seamless information flow across facilities and stakeholders.' },
    { title: 'Actionable Insights', text: 'Advanced EMR delivers data-driven decision support.' },
    { title: 'Smart Revenue Cycle', text: 'Integrated tracking ensures smooth financial management.' },
    { title: 'Complete Integration', text: 'Pharmacy and diagnostics unite with patient records for coordinated care.' },
  ],
  closing: [
    "Today's healthcare is grappling with the complexity of operations from the patient care to the Revenue Cycle Management",
    'The technology is unveiling the complexity to focus on the pyramid of patient, healthcare professionals and the hospitals.',
    'Knocdok provides an integrated solution for a seamless operation with a focus of equitable distribution of patient care and hospital revenue.',
    'Knockdok helps to cross the boundaries of disparate systems by the integrated data exchange between all the stake holders of the hospital',
    'The integrated product suit supports the transformation of millions of data into useful information',
  ],
  cta: 'KnockDok takes the utmost care to document the data capture and verification process. Talk to our team for more information.',
  icon: Rocket,
};
