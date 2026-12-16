export const SEO_ROUTES = [
  {
    route: '/',
    file: 'index.html',
    title: 'Brainhunter – Advancing Your HR Strategy with AI Innovation',
    description:
      'Brainhunter is an AI-powered HR consultancy and recruitment organization with 21+ years of expertise across India, UAE, Oman, and the GCC Region.',
    canonical: 'https://brainhunter.in/',
  },
  {
    route: '/about',
    file: 'about.html',
    title: 'About Us | Brainhunter – Building teams and dreams',
    description:
      'Learn about Brainhunter, an AI-powered HR consultancy empowering organizations across India, UAE, Oman & GCC with 21+ years of recruitment expertise.',
    canonical: 'https://brainhunter.in/about',
  },
  {
    route: '/services',
    file: 'services.html',
    title: 'HR & Recruitment Services | Brainhunter',
    description:
      'Comprehensive HR solutions including executive search, technical staffing, AI talent screening, and contract staffing from Brainhunter.',
    canonical: 'https://brainhunter.in/services',
  },
  {
    route: '/bh-app',
    file: 'bh-app.html',
    title: 'BH App – AI-Powered Hiring & Job Platform | Brainhunter',
    description:
      'Download the Brainhunter App for AI-powered job discovery, candidate verification, ATS resume screening, deepfake detection, and seamless hiring.',
    canonical: 'https://brainhunter.in/bh-app',
  },
  {
    route: '/partnership',
    file: 'partnership.html',
    title: 'Hiring Partnership | Brainhunter',
    description:
      'Partner with Brainhunter for scalable technical interviews, verified candidate pipelines, and dedicated recruitment support.',
    canonical: 'https://brainhunter.in/partnership',
  },
  {
    route: '/blog',
    file: 'blog.html',
    title: 'Insights & Resources | Brainhunter',
    description:
      'Explore Brainhunter articles and industry insights on AI recruitment, hiring trends, interview automation, and talent strategy.',
    canonical: 'https://brainhunter.in/blog',
  },
  {
    route: '/contact',
    file: 'contact.html',
    title: 'Contact Us | Brainhunter',
    description:
      'Get in touch with Brainhunter in Mumbai, India or across UAE, Oman & the GCC Region for AI-powered HR and recruitment solutions.',
    canonical: 'https://brainhunter.in/contact',
  },
]

export const SEO_ROUTE_MAP = Object.fromEntries(SEO_ROUTES.map((r) => [r.route, r]))
