const isProduction = process.env.NODE_ENV === 'production';
const productionUrl = 'https://helderberto.com';

export const siteConfig = {
  name: 'Helder Burato Berto',
  title: 'Helder Burato Berto',
  description:
    'Experienced Software Engineer with over a decade specializing in React, TypeScript, and modern web development. Sharing expert insights on software architecture, frontend best practices, and engineering leadership to help developers build scalable, high-performance applications.',
  url: productionUrl,
  homeUrl: isProduction ? productionUrl : '/',
  resumeUrl: isProduction ? 'https://resume.helderberto.com' : '/resume',
  ogImage: '/social-cover.png',
  author: {
    name: 'Helder Burato Berto',
    email: 'hello@helderberto.com',
    role: 'Software Engineer',
    tagline:
      'I build with React, TypeScript, Node.js and coding agents, and write about my AI-assisted workflow, the skills I use with them, and the tools I build.',
  },
  social: {
    github: 'https://github.com/helderberto',
    linkedin: 'https://www.linkedin.com/in/helderberto/',
  },
  keywords: [
    'Software Engineer',
    'React Developer',
    'TypeScript Expert',
    'Frontend Architect',
    'Modern Web Development',
    'Technical Leadership',
    'Software Architecture',
    'Engineering Blog',
    'JavaScript Expert',
    'Web Performance Optimization',
    'React Best Practices',
    'Frontend Engineering',
    'Scalable Web Applications',
    'UI/UX Best Practices',
    'Clean Code Principles',
    'Developer Productivity',
    'Engineering Management',
    'Web Application Security',
  ],
  locale: 'en_US',
  type: 'website',
  themeColor: '#ffffff',
  canonicalUrl: 'https://helderberto.com',
  comments: {
    repo: 'helderberto/helderberto.com',
    repoId: 'R_kgDONIpxLw',
    category: 'Announcements',
    categoryId: 'DIC_kwDONIpxL84DD5Ts',
  },
} as const;
