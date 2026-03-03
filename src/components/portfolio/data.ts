export const IMAGES = {
  hero: 'https://d64gsuwffb70l.cloudfront.net/699a04c6fc7d245eb5b002ba_1771701525815_e2a49e7c.jpg',
  portrait: '/me.jpg',
  sectionBg: 'https://d64gsuwffb70l.cloudfront.net/699a04c6fc7d245eb5b002ba_1771701816123_189a6cca.png',
  process: [
    'https://d64gsuwffb70l.cloudfront.net/699a04c6fc7d245eb5b002ba_1771701634661_b440bbba.jpg',
    'https://d64gsuwffb70l.cloudfront.net/699a04c6fc7d245eb5b002ba_1771701633198_457e1032.jpg',
    'https://d64gsuwffb70l.cloudfront.net/699a04c6fc7d245eb5b002ba_1771701673993_aa3b343e.png',
    'https://d64gsuwffb70l.cloudfront.net/699a04c6fc7d245eb5b002ba_1771701691888_4d7a2c3f.png',
  ],
  projects: [
    'https://image.thum.io/get/png/noanimate/width/1200/https://www.aurahealth.io/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://massive.io/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://animade.world/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://jua.ai/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://www.ashleyfurniture.com/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://creatify.ai/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://www.visme.co/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://joylink.io/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://www.edeely.com/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://detectormaps.com.au/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://flipit.com/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://push30.az/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://www.omni.club/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://www.mariesenunclic.fr/en',
    'https://image.thum.io/get/png/noanimate/width/1200/https://stralavineyards.com/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://staging.upstars.ai/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://www.heartsmith.com/',
    'https://image.thum.io/get/png/noanimate/width/1200/https://www.myalloy.com/',
  ],
};

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  category: string;
  systems: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Aura Health',
    description: 'Digital product experience and wellness-focused web platform.',
    image: IMAGES.projects[0],
    tags: ['Wellness', 'Web Platform', 'Product Site'],
    category: 'Wellness Platform',
    systems: ['Landing Experience', 'Responsive UI', 'Conversion Flow'],
    liveUrl: 'https://www.aurahealth.io/',
  },
  {
    id: 2,
    title: 'Massive',
    description: 'Brand-forward platform showcasing product capabilities and services.',
    image: IMAGES.projects[1],
    tags: ['SaaS', 'Brand', 'Web Experience'],
    category: 'SaaS Platform',
    systems: ['Content Architecture', 'Navigation System', 'Responsive Layout'],
    liveUrl: 'https://massive.io/',
  },
  {
    id: 3,
    title: 'Animade World',
    description: 'Creative-focused website with visual storytelling and studio showcase.',
    image: IMAGES.projects[2],
    tags: ['Creative', 'Design', 'Showcase'],
    category: 'Creative Studio',
    systems: ['Storytelling Layout', 'Visual Direction', 'Mobile Responsive'],
    liveUrl: 'https://animade.world/',
  },
  {
    id: 4,
    title: 'Jua AI',
    description: 'AI-oriented product site with focused messaging and conversion pathways.',
    image: IMAGES.projects[3],
    tags: ['AI', 'Product', 'SaaS'],
    category: 'AI Platform',
    systems: ['Hero Messaging', 'CTA Funnels', 'Feature Blocks'],
    liveUrl: 'https://jua.ai/',
  },
  {
    id: 5,
    title: 'Ashley Furniture',
    description: 'Enterprise-scale commerce website for furniture and home shopping.',
    image: IMAGES.projects[4],
    tags: ['Ecommerce', 'Retail', 'Catalog'],
    category: 'Commerce',
    systems: ['Product Browsing', 'Catalog UX', 'Customer Journey'],
    liveUrl: 'https://www.ashleyfurniture.com/',
  },
  {
    id: 6,
    title: 'Creatify AI',
    description: 'AI-driven product presence centered around creative automation workflows.',
    image: IMAGES.projects[5],
    tags: ['AI', 'Creative Tools', 'Automation'],
    category: 'AI Platform',
    systems: ['Marketing Pages', 'Use-case Positioning', 'Signup Flow'],
    liveUrl: 'https://creatify.ai/',
  },
  {
    id: 7,
    title: 'Visme',
    description: 'Design and presentation platform with product-led website experience.',
    image: IMAGES.projects[6],
    tags: ['Design Platform', 'SaaS', 'Marketing'],
    category: 'Product Platform',
    systems: ['Template Discovery', 'Feature Navigation', 'User Conversion'],
    liveUrl: 'https://www.visme.co/',
  },
  {
    id: 8,
    title: 'Joylink',
    description: 'Modern digital platform with concise product communication and brand focus.',
    image: IMAGES.projects[7],
    tags: ['SaaS', 'Brand', 'Startup'],
    category: 'Product Website',
    systems: ['Landing Flow', 'Information Hierarchy', 'Cross-device UX'],
    liveUrl: 'https://joylink.io/',
  },
  {
    id: 9,
    title: 'Edeely',
    description: 'Business-facing web platform designed for discoverability and engagement.',
    image: IMAGES.projects[8],
    tags: ['Business', 'Web', 'Platform'],
    category: 'Business Platform',
    systems: ['Service Overview', 'Lead Capture', 'Performance Layout'],
    liveUrl: 'https://www.edeely.com/',
  },
  {
    id: 10,
    title: 'Detector Maps',
    description: 'Location and mapping-oriented website with utility-first product access.',
    image: IMAGES.projects[9],
    tags: ['Mapping', 'Utility', 'Web App'],
    category: 'Mapping Platform',
    systems: ['Map Interface', 'Search UX', 'Data Presentation'],
    liveUrl: 'https://detectormaps.com.au/',
  },
  {
    id: 11,
    title: 'Flipit',
    description: 'Consumer-facing platform balancing content, offers, and interactive flows.',
    image: IMAGES.projects[10],
    tags: ['Consumer', 'Deals', 'Platform'],
    category: 'Consumer Platform',
    systems: ['Offer Discovery', 'Interactive Cards', 'Funnel Navigation'],
    liveUrl: 'https://flipit.com/',
  },
  {
    id: 12,
    title: 'Push30',
    description: 'Fitness-oriented digital experience with conversion-focused page structure.',
    image: IMAGES.projects[11],
    tags: ['Fitness', 'Wellness', 'Web Platform'],
    category: 'Health Platform',
    systems: ['Membership Funnel', 'Program Showcase', 'Responsive Components'],
    liveUrl: 'https://push30.az/',
  },
  {
    id: 13,
    title: 'Omni Club',
    description: 'Community and product website focused on brand identity and member value.',
    image: IMAGES.projects[12],
    tags: ['Community', 'Membership', 'Brand'],
    category: 'Community Platform',
    systems: ['Member Journey', 'Content Blocks', 'Call-to-Action Design'],
    liveUrl: 'https://www.omni.club/',
  },
  {
    id: 14,
    title: "Marie's en un Clic",
    description: 'Localized service website with clear information flow and polished UX.',
    image: IMAGES.projects[13],
    tags: ['Localized', 'Services', 'Web'],
    category: 'Service Website',
    systems: ['Localization UX', 'Conversion Sections', 'Structured Content'],
    liveUrl: 'https://www.mariesenunclic.fr/en',
  },
  {
    id: 15,
    title: 'Strala Vineyards',
    description: 'Lifestyle and vineyard-focused website with immersive visual presentation.',
    image: IMAGES.projects[14],
    tags: ['Lifestyle', 'Brand', 'Showcase'],
    category: 'Brand Website',
    systems: ['Visual Storytelling', 'Product Presentation', 'Responsive Design'],
    liveUrl: 'https://stralavineyards.com/',
  },
  {
    id: 16,
    title: 'Upstars AI (Staging)',
    description: 'Staging product environment highlighting AI-focused positioning and workflow pages.',
    image: IMAGES.projects[15],
    tags: ['AI', 'Staging', 'Product'],
    category: 'AI Platform',
    systems: ['Prototype Experience', 'Feature Preview', 'Iteration-ready Layout'],
    liveUrl: 'https://staging.upstars.ai/',
  },
  {
    id: 17,
    title: 'Heartsmith',
    description: 'Brand-driven website with customer-focused content and clean interaction patterns.',
    image: IMAGES.projects[16],
    tags: ['Brand', 'Experience', 'Product'],
    category: 'Brand Website',
    systems: ['Narrative Sections', 'Trust Signals', 'Mobile-first UI'],
    liveUrl: 'https://www.heartsmith.com/',
  },
  {
    id: 18,
    title: 'MyAlloy',
    description: 'Modern product website centered on utility, value proposition, and onboarding.',
    image: IMAGES.projects[17],
    tags: ['Product', 'SaaS', 'Web Platform'],
    category: 'Product Platform',
    systems: ['Onboarding Flow', 'Feature Breakdown', 'Action-driven Layout'],
    liveUrl: 'https://www.myalloy.com/',
  },
];

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Frontend' | 'Backend' | 'AI' | 'Data' | 'Tooling' | 'Cloud';
}

export const skills: Skill[] = [
  { name: 'React / Next.js', level: 95, category: 'Frontend' },
  { name: 'TypeScript', level: 94, category: 'Frontend' },
  { name: 'Node.js / Express', level: 92, category: 'Backend' },
  { name: 'Python Services', level: 90, category: 'Backend' },
  { name: 'LLM Integration', level: 91, category: 'AI' },
  { name: 'RAG and Prompt Design', level: 89, category: 'AI' },
  { name: 'PostgreSQL', level: 90, category: 'Data' },
  { name: 'Redis and Queues', level: 86, category: 'Data' },
  { name: 'Git and CI/CD', level: 90, category: 'Tooling' },
  { name: 'Observability and Tracing', level: 85, category: 'Tooling' },
  { name: 'Docker and Containers', level: 88, category: 'Cloud' },
  { name: 'Cloud Deployment', level: 87, category: 'Cloud' },
];

export const processSteps = [
  {
    title: 'Discovery and Scope',
    description:
      'Define business goals, user journeys, and measurable outcomes before implementation starts.',
    image: IMAGES.process[0],
  },
  {
    title: 'Build Full Stack Foundation',
    description:
      'Implement frontend, backend, and data models with maintainable architecture and clear API contracts.',
    image: IMAGES.process[1],
  },
  {
    title: 'Integrate AI Workflows',
    description:
      'Add LLM features, retrieval pipelines, and evaluation checkpoints for reliable output quality.',
    image: IMAGES.process[2],
  },
  {
    title: 'Deploy and Iterate',
    description:
      'Ship to production, monitor usage and quality metrics, and iterate quickly based on user feedback.',
    image: IMAGES.process[3],
  },
];

export const testimonials = [
  {
    name: 'Product Lead',
    role: 'B2B SaaS Platform',
    text: 'Strong ownership from scope to release. Delivery stayed practical, fast, and measurable.',
    avatar: 'PL',
  },
  {
    name: 'Operations Director',
    role: 'Automation Program',
    text: 'Clear communication across product and engineering. Features shipped stable and reduced manual workload.',
    avatar: 'OD',
  },
  {
    name: 'Technical Founder',
    role: 'AI Startup',
    text: 'High-quality full stack execution with disciplined iteration from prototype to production.',
    avatar: 'TF',
  },
];

export const stats = [
  { label: 'Years In Delivery', value: '6+' },
  { label: 'Industry Focus', value: 'AI Full Stack' },
  { label: 'Core Stack', value: 'React + Node + Python' },
  { label: 'Delivery Mode', value: 'Web + Cloud + AI' },
];
