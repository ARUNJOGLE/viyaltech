/**
 * Company information — copied verbatim from https://www.viyaltech.com (Dec 2026).
 * Do not edit wording, numbers or contact details without business sign-off.
 */

export const company = {
  name: 'Viyal Technologies',
  shortName: 'Viyal',
  logo: '/brand/viyal-logo-white.png',
  heroTitle: ['Your Diverse Needs,', 'Our Customised solutions'],
  mission:
    'Our mission is to provide global enterprise clients with end-to-end software consulting services that are viable and reliable.',
  email: 'contactus@viyaltech.com',
  hours: 'Mon - Fri : 10 AM - 5 PM',
  copyright: `Copyright © ${new Date().getFullYear()} Viyal. All Rights Reserved.`,
  offices: [
    {
      id: 'india',
      country: 'INDIA',
      city: 'Chennai',
      timeZone: 'Asia/Kolkata',
      address: ['51, Third Floor, Tower C, Tek Meadows,', 'OMR, Sholinganallur, Chennai - 600119'],
      phones: [{ label: '+91 73059 84925', alt: '+91 73059 VIYAL', href: 'tel:+917305984925' }],
      map: 'https://goo.gl/maps/5ChLAbVtUQ2CVJpB9',
    },
    {
      id: 'usa',
      country: 'USA',
      city: 'Cumming, Georgia',
      timeZone: 'America/New_York',
      address: ['2210 Manor View, Cumming, GA, 30041, USA'],
      phones: [{ label: '+1 (630) 890-6788', href: 'tel:+16308906788' }],
      map: 'https://www.google.com/maps/search/?api=1&query=2210+Manor+View,+Cumming,+GA+30041,+USA',
    },
  ],
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/viyal-technologies/' },
    { label: 'Instagram', href: 'https://www.instagram.com/viyal.tech/' },
  ],
  legal: [
    { label: 'Sitemap', href: 'https://www.viyaltech.com/html-sitemap-2/' },
    { label: 'Terms of Use', href: 'https://www.viyaltech.com/terms-of-use-2/' },
    { label: 'Privacy Policy', href: 'https://www.viyaltech.com/privacy-policy-2/' },
  ],
} as const;

/** Homepage stats — as published on the live site. */
export const stats = [
  { value: 1950, suffix: '', label: 'Established', plain: true },
  { value: 20, suffix: '+', label: 'Consultants' },
  { value: 10, suffix: '+', label: 'Happy Clients' },
  { value: 60, suffix: '%', label: 'Customer Satisfaction' },
];

export const whyViyal = [
  {
    title: 'Deep Expertise in SPM Platforms',
    text: 'We specialize in SAP Commissions, Varicent, and Xactly — helping global organizations automate incentive compensation, improve compliance, and align sales behavior with business goals.',
  },
  {
    title: 'Proven Track Record',
    text: 'With successful implementations across North America and APAC, we bring domain experience across industries like tech, healthcare, insurance, and manufacturing.',
  },
  {
    title: 'Flexible Engagement Models',
    text: 'From time & material consulting to fixed-price turnkey projects, we offer scalable delivery options that suit your business needs and budget.',
  },
  {
    title: 'Customer-First Approach',
    text: 'We prioritize long-term value by embracing agility, fostering innovation, and maintaining transparent collaboration to ensure a customer-first approach',
  },
];

export const testimonial = {
  quote:
    'The team at Viyal Technologies is a pleasure to work with. Their methodical approach to release development has led to the successful implementation of over 22 releases. They have successfully helped us to grow our sales compensation platform by providing us with ongoing production and system development support. They continually provide guidance and assistance as to how to best implement our complex pay plans and calculations. With ongoing collaboration and communication, we are able to continually improve our sales compensation platform with the assistance of the Viyal team.',
  name: 'Pam Lehrke',
  role: 'Senior Director of Sales Operations',
  company: 'consolidated communications, inc. (CCI)',
};

export const alliance = {
  intro:
    "Viyal is supported by several robust and strategic partners whose alliance and collaboration form the fundamental pillars of our company. We strive to meet your diverse business needs by aligning our industry knowledge and technological advancements with our partners' innovations. To solve critical business challenges, we work closely with our global business alliances to develop solutions that meet your needs.",
  partners: [
    {
      name: 'Varicent',
      logo: '/brand/varicent-logo.png',
      text: 'Embark on a strategic investment journey with Varicent, designed to elevate sales performance and propel organisational growth.',
    },
  ],
};

/** Development process — from the Application Development page. */
export const deliveryProcess = [
  {
    title: 'Ideate',
    text: 'We dive deep into understanding your objectives, creating a roadmap that seamlessly aligns with your vision. This sets the foundation for a product designed to deliver success from the ground up.',
  },
  {
    title: 'Design',
    text: 'We craft a streamlined MVP that strikes the perfect balance between design and essential functionality, ensuring maximum value and optimal user satisfaction from the start.',
  },
  {
    title: 'Develop',
    text: 'We deliver comprehensive solutions, prioritizing feasibility assessments, robust architecture design, and an agile approach to ensure fast, high-quality outcomes.',
  },
  {
    title: 'Test',
    text: 'We ensure your product upholds the highest standards of quality and reliability with thorough QA and rigorous software testing across every user interaction point.',
  },
  {
    title: 'Deploy',
    text: 'We analyze your vision thoroughly to ensure the roadmap is perfectly aligned with your end goals, setting the stage for product success.',
  },
  {
    title: 'Support',
    text: 'Providing ongoing support and enhancements to ensure continued product success.',
  },
];

/** Outcomes published in the case studies on the live site. */
export const outcomes = [
  {
    client: 'CCI',
    practice: 'spm' as const,
    title: 'Consolidated Communications · Varicent',
    context:
      'CCI is a leading broadband and business provider serving customers across a 20-plus state service area in USA',
    metrics: [
      { value: '3X', label: 'process improvement in commission calculation' },
      { value: '1.2X', label: 'increase in sales closures within first 4 months' },
      { value: 'Nil', label: 'territory disputes' },
    ],
  },
  {
    client: 'Tire Reseller',
    practice: 'app' as const,
    title: 'CRM on Microsoft Power Platform',
    context:
      'A large enterprise in the tire industry was struggling with manually managing their sales and customer relationship management (CRM) operations.',
    metrics: [
      { value: '2,000+', label: 'man-hours saved per month' },
      { value: '5 min', label: 'data freshness on dashboards, down from 24 hours' },
    ],
  },
  {
    client: 'DNP',
    practice: 'app' as const,
    title: 'DAI NIPPON PRINTING Co. · Travel & Expenses',
    context:
      'The approval process for business trips and expenses was entirely manual, time-consuming, and prone to human errors.',
    metrics: [{ value: '50%+', label: 'reduction in approval time' }],
  },
];

export const industries = [
  'Telecommunications',
  'Technology & SaaS',
  'Insurance',
  'Healthcare & Life Sciences',
  'Manufacturing',
  'Retail & management',
];

export const techMarquee = [
  'SAP Commissions',
  'Varicent',
  'Xactly',
  'AWS',
  'Azure',
  'Power Apps',
  'Power Automate',
  'Power BI',
  'SharePoint',
  'AI Builder',
  'ReactJS',
  'TypeScript',
  '.NET',
  'C#',
  'PostgreSQL',
  'SQL Server',
  'MySQL',
];

export type TeamMember = { name: string; role: string; bio: string; practice: 'spm' | 'app' };

/** Core team — names, titles and bios from the SPM and Application Development pages. */
export const team: TeamMember[] = [
  {
    name: 'Arun Rangasamy',
    role: 'SPM Architect',
    practice: 'spm',
    bio: 'Arun is a experienced SPM Architect with expertise in Varicent and SAP Commissions. Known for his passion for learning and problem-solving, he brings innovative strategies and pragmatic solutions to every project. Arun thrives on challenges, consistently exceeding expectations with his forward-thinking approach. A dependable leader, he is highly respected by colleagues and clients alike, making him a valuable asset in the Sales Performance Management (SPM) space.',
  },
  {
    name: 'Praveenkumar Thamilselvan',
    role: 'Varicent Architect',
    practice: 'spm',
    bio: 'Praveenkumar is a standout Varicent Architect known for his strong leadership and technical acumen. He leads teams with clarity and purpose, ensuring successful project outcomes. Praveen simplifies complex technical concepts, making them actionable, and fosters collaboration through solutions that benefit all stakeholders. His ability to inspire, solve problems, and deliver results makes him an invaluable asset to any team.',
  },
  {
    name: 'Akina Mathirajan',
    role: 'Lead SPM Consultant',
    practice: 'spm',
    bio: 'Akina is a skilled Lead SPM Consultant with deep expertise in Varicent, SAP Commissions, and Sales Performance Management (SPM). Her strong leadership and technical proficiency enable her to deliver impactful results that drive business success. Akina is known for her strategic insight, dependable execution, and ability to lead teams toward achieving their goals. Her well-rounded capabilities make her a trusted advisor and a valuable contributor to every project.',
  },
  {
    name: 'Priyadharsini Konda Mohan',
    role: 'Lead Analytics Consultant',
    practice: 'spm',
    bio: 'Priya is a natural leader with deep industry experience and strong expertise in Power BI and the Power Platform. Her technical skills enable her to craft innovative solutions for complex challenges, while her confident leadership inspires team excellence. Known for her adaptability and reliability, Priya consistently delivers impactful results and guides teams to success. Her versatile capabilities make her an invaluable asset in any project or organizational setting.',
  },
  {
    name: 'Sairam Vasantha Kumar',
    role: 'Lead Consultant',
    practice: 'spm',
    bio: 'Sairam is a skilled data analytics consultant with deep expertise in Power BI and the Power Platform. Known for his ability to turn complex data into clear insights, he brings reliability, adaptability, and innovative thinking to every project. Sai’s calm leadership and strategic approach enable teams to stay focused and confident, while his data-driven solutions empower businesses to make smart, informed decisions and drive measurable success.',
  },
  {
    name: 'Karthikeyan Sadasivam',
    role: 'Lead SPM Consultant',
    practice: 'spm',
    bio: 'Karthikeyan is a skilled Power Platform consultant with strong expertise in Varicent and a natural flair for problem-solving. He approaches every challenge as an opportunity, delivering innovative, client-focused solutions. Beyond his technical strengths, Karthikeyan’s sharp wit and sense of humour bring positive energy to any team. His mix of technical acumen, adaptability, and personality makes him a valuable contributor to both project success and team morale.',
  },
  {
    name: 'Arun Prasanth AJ',
    role: 'Lead Consultant',
    practice: 'app',
    bio: 'Arun Prasanth is a skilled Development Lead known for his strong technical expertise and collaborative leadership. He drives project success while fostering team growth through mentorship and clear communication. Arun excels at simplifying complex concepts and turning challenges into learning opportunities. His strategic problem-solving and focus on innovation empower teams to deliver efficiently and reach their full potential.',
  },
  {
    name: 'Selvendiran Rajendiran',
    role: 'Lead Consultant',
    practice: 'app',
    bio: 'Selvendiran Rajendiran, a seasoned Lead Consultant, blends strategic insight with technical expertise to drive effective solutions. He leads teams through complex challenges with clarity, delivering scalable results. Known for strong stakeholder alignment and collaborative leadership, Selvendiran simplifies processes and fosters innovation, making him a trusted advisor and a key asset in every engagement.',
  },
];

export const about = {
  story:
    'Viyal Technologies is a leading provider of end-to-end technology solutions, specializing in Sales Performance Management, Robotic Process Automation with AssistEdge, Application Development using Microsoft technologies, and Data Analytics on the Power Platform. With strong industry partnerships, we help businesses drive transformation and maximize their returns through innovative, scalable tech services.',
  vision: 'To become a world-class technology organisation that enhances the quality of life for all stakeholders.',
  missionLong:
    'Our mission is to provide simple, diverse, and creative solutions, products, and services to address complex customer needs through technology and a passionate workforce.',
  infrastructure:
    "Located on Chennai’s iconic IT Corridor, Viyal Technologies' building boasts an eco-friendly infrastructure that facilitates a comfortable indoor environment. In addition to having good air quality and efficient use of resources like water and electricity, the entire infrastructure has been designed to minimise waste & pollution. We also have 100% power backup to remain operational day and night. The modern infrastructure has all the amenities required for a fully functional workspace- Ergonomic workstations, adequate internet connectivity, and a conducive environment.",
  infraTags: ['IT corridor', 'Comfortable Environment', 'The Workspace'],
  life: [
    {
      title: 'Stronger together',
      text: '@Viyal, we foster an environment where our employees can continuously learn, grow, and embrace thrilling challenges while contributing to shaping a better future through technology. The company values innovation, collaboration, encouraging and promoting a culture of sharing ideas and knowledge among our workforce. This dynamic and supportive atmosphere empowers our employees to flourish and reach their full potential.',
    },
    {
      title: 'Cheerful Career at Viyal',
      text: '@Viyal, we believe that work can be both productive and enjoyable. We prioritise the mental, physical, and emotional well-being of our employees and strive to create a supportive work environment that fosters growth and happiness. To that end, we organise a variety of social events, recognition programs, employee development initiatives, themed celebrations, and more, all of which contribute to a vibrant and fulfilling work ecosystem.',
    },
    {
      title: 'Cultural Diversity & Organisational Growth',
      text: '@Viyal, we celebrate and value cultural diversity. We recognise that having a diverse workforce is not only a privilege but also a strategic advantage that helps us to better understand and serve our customers, partners, and stakeholders around the world. Our employees come from a variety of backgrounds, cultures, and experiences, and we believe that this diversity makes us stronger and more innovative as a company.',
    },
    {
      title: 'Athletic integrity',
      // NOTE: the live site repeats the "Cheerful Career" text here — kept as published, pending business review.
      text: '@Viyal, we believe that work can be both productive and enjoyable. We prioritise the mental, physical, and emotional well-being of our employees and strive to create a supportive work environment that fosters growth and happiness. To that end, we organise a variety of social events, recognition programs, employee development initiatives, themed celebrations, and more, all of which contribute to a vibrant and fulfilling work ecosystem.',
    },
  ],
  careers:
    'Experience a workplace that champions a culture of perpetual and holistic learning, enriching your technical expertise through immersive learning experiences. Your well-being is paramount, and with an unwavering customer-centric mindset, we create a work atmosphere filled with fun and celebratory moments.',
  careersTagline: 'Amplified Learning. Elevated Well-Being. Enchanted Customers.',
};

export const contactIntro =
  'Contact Viyal Technologies today to embark on a transformative journey with our premier technology solutions. We ensure your business thrives in the digital era through excellence and innovation.';
