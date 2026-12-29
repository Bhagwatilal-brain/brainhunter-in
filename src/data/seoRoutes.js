export const SEO_ROUTES = [
  {
    route: '/',
    file: 'index.html',
    title: 'Recruitment Agency in Mumbai | IT & Non-IT Staffing – Brainhunter',
    description:
      'Looking for the right people to grow your business? Brainhunter provides IT and non-IT recruitment, permanent hiring and contract staffing solutions across India and GCC.',
    canonical: 'https://brainhunter.in/',
  },
  {
    route: '/about',
    file: 'about.html',
    title: 'About Brainhunter | HR & Recruitment Experts with 21+ Years of Experience',
    description:
      'Get to know Brainhunter, an HR and recruitment company with 21+ years of experience. We combine recruitment expertise, technology and human insight to help businesses build stronger teams.',
    canonical: 'https://brainhunter.in/about',
  },
  {
    route: '/services',
    file: 'services.html',
    title: 'Recruitment & HR Services in India | Staffing Solutions – Brainhunter',
    description:
      "Need reliable hiring and HR support? Explore Brainhunter's recruitment, contract staffing, payroll outsourcing, compliance, corporate training and back-office services.",
    canonical: 'https://brainhunter.in/services',
  },
  {
    route: '/bh-app',
    file: 'bh-app.html',
    title: 'BH App by Brainhunter | Job Search & Career Opportunities',
    description:
      'Looking for your next career opportunity? Explore the BH App by Brainhunter to create your candidate profile, discover jobs and connect with recruiters.',
    canonical: 'https://brainhunter.in/bh-app',
  },
  {
    route: '/download-app',
    file: 'download-app.html',
    title: 'Download Brainhunter App | Android & iOS',
    description:
      'Download the Brainhunter App for Android and iOS. Discover verified jobs, connect with employers and build your career.',
    canonical: 'https://brainhunter.in/download-app',
  },
  {
    route: '/partnership',
    file: 'partnership.html',
    title: 'Recruitment & Hiring Partner in India | Brainhunter',
    description:
      'Looking for a reliable hiring partner? Brainhunter supports recruitment teams with technical interviews, candidate screening, verification and flexible staffing partnerships.',
    canonical: 'https://brainhunter.in/partnership',
  },
  {
    route: '/blog',
    file: 'blog.html',
    title: 'Insights & Resources | Brainhunter',
    description:
      'New insights and articles on recruitment, HR technology, and career growth are coming soon to Brainhunter.',
    canonical: 'https://brainhunter.in/blog',
    robots: 'noindex, follow',
  },
  {
    route: '/contact',
    file: 'contact.html',
    title: 'Contact Brainhunter | Recruitment & HR Consultancy in Mumbai',
    description:
      "Have a hiring requirement or need HR support? Get in touch with Brainhunter's Mumbai team to discuss recruitment, staffing and workforce solutions for your business.",
    canonical: 'https://brainhunter.in/contact',
  },
  {
    route: '/privacy-policy',
    file: 'privacy-policy.html',
    title: 'Privacy Policy | Brainhunter',
    description:
      "Read Brainhunter's Privacy Policy to understand how personal information is collected, used and protected.",
    canonical: 'https://brainhunter.in/privacy-policy',
  },
  {
    route: '/terms-and-conditions',
    file: 'terms-and-conditions.html',
    title: 'Terms and Conditions | Brainhunter',
    description:
      "Read Brainhunter's Terms and Conditions governing the use of its website, recruitment platform and related services.",
    canonical: 'https://brainhunter.in/terms-and-conditions',
  },
]

export const SEO_ROUTE_MAP = Object.fromEntries(SEO_ROUTES.map((r) => [r.route, r]))

// Generate the sitemap only from indexable public routes.
export const SEO_INDEXABLE_ROUTES = SEO_ROUTES.filter((r) => !r.robots?.includes('noindex'))
