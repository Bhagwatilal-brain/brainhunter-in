export const ROTATING_WORDS = [
  'IT Job',
  'Non IT Job',
  'Job in the GCC',
  'Job as a fresher',
]

export const HERO_ONBOARDING_SCREENS = [
  {
    id: 'welcome',
    src: '/assets-bh-opt/BH_Welcome_Screen.webp',
    alt: 'Brainhunter App Welcome To Your Career Hub Screen',
    title: 'Welcome To Your Career Hub!',
    hotspots: [
      {
        action: 'next',
        targetIdx: 1,
        label: 'Get Started — go to Your Career Starts Here',
        style: { left: '14%', top: '86.8%', width: '67%', height: '7.4%', borderRadius: '999px' },
      },
    ],
  },
  {
    id: 'career-starts',
    src: '/assets-bh-opt/BH_Onboarding_Screen_03.webp',
    alt: 'Brainhunter App Your Career Starts Here Onboarding Screen',
    title: 'Your Career Starts Here.',
    hotspots: [
      {
        action: 'skip',
        targetIdx: 0,
        label: 'Skip onboarding preview and return to Welcome screen',
        style: { left: '6%', top: '87%', width: '21%', height: '7.4%', borderRadius: '14px' },
      },
      {
        action: 'next',
        targetIdx: 2,
        label: 'Next — go to Let Your Talent Shine',
        style: { left: '40%', top: '86.2%', width: '20%', height: '8.4%', borderRadius: '18px' },
      },
    ],
  },
  {
    id: 'talent-shine',
    src: '/assets-bh-opt/BH_Onboarding_Screen_02.webp',
    alt: 'Brainhunter App Let Your Talent Shine Onboarding Screen',
    title: 'Let Your Talent Shine.',
    hotspots: [
      {
        action: 'skip',
        targetIdx: 0,
        label: 'Skip onboarding preview and return to Welcome screen',
        style: { left: '6%', top: '87%', width: '21%', height: '7.4%', borderRadius: '14px' },
      },
      {
        action: 'next',
        targetIdx: 3,
        label: 'Next — go to Find Your Dream Job',
        style: { left: '40%', top: '86.2%', width: '20%', height: '8.4%', borderRadius: '18px' },
      },
    ],
  },
  {
    id: 'find-dream-job',
    src: '/assets-bh-opt/BH_Onboarding_Screen_01.webp',
    alt: 'Brainhunter App Find Your Dream Job Onboarding Screen',
    title: 'Find Your Dream Job.',
    hotspots: [
      {
        action: 'skip',
        targetIdx: 0,
        label: 'Skip onboarding preview and return to Welcome screen',
        style: { left: '6%', top: '87%', width: '21%', height: '7.4%', borderRadius: '14px' },
      },
      {
        action: 'next',
        targetIdx: 0,
        label: 'Finish preview and return to Welcome screen',
        style: { left: '40%', top: '86.2%', width: '20%', height: '8.4%', borderRadius: '18px' },
      },
    ],
  },
]

export const HERO_BENTO_CARDS = [
  {
    id: 'dream-job',
    slot: 'top-left',
    pill: 'BH Recruitment App',
    icon: '/assets-bh-opt/Modern Job Search Workspace Illustration-1.webp',
    iconAlt: 'Modern Job Search Workspace Illustration',
    enterFrom: { xPercent: -35, y: 20, rotation: -3, scale: 0.94 },
  },
  {
    id: 'verified-jobs',
    slot: 'bottom-left',
    titleLead: 'Verified',
    titleAccent: 'Jobs',
    desc: 'Authentic roles from trusted employers.',
    icon: '/assets-bh-opt/Shielded Orange Portfolio Briefcase-2.webp',
    iconAlt: 'Shielded Orange Portfolio Briefcase Illustration',
    enterFrom: { xPercent: -30, y: 50, rotation: 0, scale: 0.94 },
  },
  {
    id: 'ai-matching',
    slot: 'accent-left',
    titleLine1: 'AI-Powered',
    titleLine2: 'Matching',
    icon: '/assets-bh-opt/AI Microchip Illustration-3.webp',
    iconAlt: 'AI Microchip Processor Illustration',
    enterFrom: { xPercent: -20, y: 65, rotation: 0, scale: 0.94 },
  },
  {
    id: 'verified-talent',
    slot: 'top-right',
    pill: 'AI Identity',
    titleLine1: 'Verified',
    titleLine2: 'Talent',
    icon: '/assets-bh-opt/Verified Profile Card Illustration-4.webp',
    iconAlt: 'Verified Profile Card Illustration',
    enterFrom: { xPercent: 35, y: 20, rotation: 3, scale: 0.94 },
  },
  {
    id: 'build-career',
    slot: 'bottom-right',
    icon: '/assets-bh-opt/Modern Resume and Pencil Illustration-5.webp',
    iconAlt: 'Modern Resume and Pencil Illustration',
    enterFrom: { xPercent: 30, y: 50, rotation: 0, scale: 0.94 },
  },
]

export const JOB_CATEGORIES = [
  { label: 'IT & Software', icon: '/assets-bh-opt/Laptop Coding Icon with Gear and Peach Accent.webp' },
  { label: 'SAP', icon: '/assets-bh-opt/SAP Database Gear Icon.webp' },
  { label: 'Salesforce', icon: '/assets-bh-opt/Salesforce Cloud with Lightning Accent.webp' },
  { label: 'Python & Backend', icon: '/assets-bh-opt/Python Server Stack Badge.webp' },
  { label: 'HR & Recruitment', icon: '/assets-bh-opt/Recruitment Profile Search Icon.webp' },
  { label: 'Finance & Accounting', icon: '/assets-bh-opt/Calculator with Rupee Coins.webp' },
  { label: 'Sales & Marketing', icon: '/assets-bh-opt/Megaphone Marketing Growth Icon.webp' },
  { label: 'Operations', icon: '/assets-bh-opt/Supply Chain Checklist Icon.webp' },
  { label: 'Engineering', icon: '/assets-bh-opt/Construction Helmet and Crossed Tools.webp' },
  { label: 'Healthcare', icon: '/assets-bh-opt/Stethoscope and Medical Shield Icon.webp' },
  { label: 'Admin & Support', icon: '/assets-bh-opt/Friendly Customer Support Avatar.webp' },
  { label: 'Design & Creative', icon: '/assets-bh-opt/Creative Design Tools Icon.webp' },
]

export const EMPLOYER_FEATURES = [
  {
    num: 1,
    title: 'Verified Talent Pool',
    desc: 'Access authentic, pre-verified candidates whose identity, credentials, and work history are vetted before they reach your pipeline.',
    icon: '/assets-bh-opt/Verified Talent Resume Badge.webp',
  },
  {
    num: 2,
    title: 'AI Talent Matching',
    desc: 'Match jobs with the right candidates automatically using semantic skill scoring, experience weighting, and role-fit intelligence.',
    icon: '/assets-bh-opt/AI Target Matching Connections.webp',
  },
  {
    num: 3,
    title: 'ATS Resume Screening',
    desc: 'Shortlist resumes faster and smarter with structured parsing, instant candidate ranking, and automated relevance filters built for scale.',
    icon: '/assets-bh-opt/ATS Screening Funnel Icon.webp',
  },
  {
    num: 4,
    title: 'Deepfake Detection',
    desc: 'Detect fake video and voice during interviews in real time using AI liveness and acoustic checks that flag synthetic proxies early.',
    icon: '/assets-bh-opt/AI Face Scan Warning Icon.webp',
  },
  {
    num: 5,
    title: 'Secure Interviews',
    desc: 'Prevent fake profiles with AI verification across every round so the candidate joining the interview matches your verified applicant.',
    icon: '/assets-bh-opt/Secure Video Interview Icon.webp',
  },
  {
    num: 6,
    title: 'Interview Scheduling',
    desc: 'Schedule interviews quickly and easily with automated slot coordination, instant calendar invites, and reminders across time zones.',
    icon: '/assets-bh-opt/Glossy Calendar Scheduler Icon.webp',
  },
]

export const SEEKER_FEATURES = [
  {
    title: 'Verified Jobs',
    desc: 'Find trusted jobs across multiple industries easily.',
    icon: '/assets-bh-opt/Glossy Briefcase Approval Badge.webp',
  },
  {
    title: 'Track Applications',
    desc: 'Monitor your job applications in real time.',
    icon: '/assets-bh-opt/3D Clipboard Progress Tracker Icon.webp',
  },
  {
    title: 'AI Job Suggestions',
    desc: 'Personalized roles based on your skills.',
    icon: '/assets-bh-opt/Highlighted Job Suggestion Cards.webp',
  },
  {
    title: 'CV Builder',
    desc: 'Create professional resumes instantly.',
    icon: '/assets-bh-opt/Glossy 3D Resume Editing Icon.webp',
  },
  {
    title: 'IT Jobs',
    desc: 'Discover high-demand IT roles from leading companies.',
    icon: '/assets-bh-opt/3D Developer Job Search Icon.webp',
  },
  {
    title: 'AI Chatbot',
    desc: 'Get instant app support and assistance anytime.',
    icon: '/assets-bh-opt/Glossy AI Chatbot Speech Icon.webp',
  },
]

export const ONE_PLACE_STEPS = [
  {
    id: 1,
    lead: 'Sign Up & Verify',
    body: 'Create your account and get your identity verified for a trusted profile.',
    iconName: 'ShieldCheck',
    badge: 'ID Verified',
    cardTitle: 'Trusted Candidate Profile',
    cardSub: 'AI KYC & credential checks complete',
    visual: '/assets-bh-opt/Verified Talent Resume Badge.webp',
  },
  {
    id: 2,
    lead: 'Build Your CV',
    body: 'Create a professional resume instantly with the CV Builder.',
    iconName: 'FileText',
    badge: 'ATS Ready',
    cardTitle: 'Smart CV Builder',
    cardSub: 'Structured templates in minutes',
    visual: '/assets-bh-opt/Glossy 3D Resume Editing Icon.webp',
  },
  {
    id: 3,
    lead: 'Get AI Job Matches',
    body: 'Receive personalised, verified job suggestions based on your skills.',
    iconName: 'Sparkles',
    badge: '98% Match',
    cardTitle: 'Curated Role Feed',
    cardSub: 'India · UAE · Oman · GCC',
    visual: '/assets-bh-opt/Highlighted Job Suggestion Cards.webp',
  },
  {
    id: 4,
    lead: 'Track & Get Help',
    body: 'Follow every application in real time and ask the AI Chatbot anything.',
    iconName: 'MessageCircle',
    badge: '24/7 Live',
    cardTitle: 'Real-Time Tracker & AI Bot',
    cardSub: 'Instant status & interview updates',
    visual: '/assets-bh-opt/Glossy AI Chatbot Speech Icon.webp',
  },
]

export const FAQ_ITEMS = [
  {
    num: '01',
    q: 'Is the Brainhunter App free to use?',
    a: 'Yes. Job seekers can sign up, verify their profile, build an ATS-ready CV, browse verified jobs, and track applications for free across India, UAE, Oman, and the GCC region.',
  },
  {
    num: '02',
    q: 'How does identity verification work?',
    a: 'Candidates complete a fast AI-assisted identity and credential verification step during onboarding so employers across India, UAE, Oman, and the GCC region see authentic, pre-verified profiles.',
  },
  {
    num: '03',
    q: 'How does Deepfake Detection protect interviews?',
    a: 'During video screenings, Brainhunter runs real-time AI audio and facial authenticity checks to flag synthetic voice, video manipulation, or proxy candidates before an offer is made.',
  },
  {
    num: '04',
    q: 'Can I build my CV in the app?',
    a: 'Yes. The built-in CV Builder lets you structure your skills, projects, and experience into a clean, recruiter-ready resume in minutes and update it anytime from your phone.',
  },
  {
    num: '05',
    q: 'Which industries and countries do you hire for?',
    a: 'Backed by 21+ years of staffing expertise, we hire across IT & Software, SAP, Salesforce, Python, Engineering, Finance, Healthcare, HR, and Operations throughout India, UAE, Oman, and the wider GCC region.',
  },
]

export const CTA_FLOAT_ICONS = [
  { label: 'IT & Software', icon: '/assets-bh-opt/Laptop Coding Icon with Gear and Peach Accent.webp', pos: 'pos-1' },
  { label: 'SAP', icon: '/assets-bh-opt/SAP Database Gear Icon.webp', pos: 'pos-2' },
  { label: 'Salesforce', icon: '/assets-bh-opt/Salesforce Cloud with Lightning Accent.webp', pos: 'pos-3' },
  { label: 'AI Matching', icon: '/assets-bh-opt/AI Target Matching Connections.webp', pos: 'pos-4' },
  { label: 'Finance', icon: '/assets-bh-opt/Calculator with Rupee Coins.webp', pos: 'pos-5' },
  { label: 'Creative', icon: '/assets-bh-opt/Creative Design Tools Icon.webp', pos: 'pos-6' },
]

export const WHATSAPP_URL = 'https://wa.me/918104449302'
