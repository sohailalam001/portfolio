export const featuredProject = {
  id: 'devsprint',
  title: 'DevSprint',
  summary:
    'A coding-learning platform for short lessons, guided course paths, and daily programming challenges, built with React, Node.js, Express, and MongoDB Atlas.',
  technologies: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB Atlas'],
  highlights: [
    'Google OAuth authentication',
    'Same-origin serverless API',
    'Shimmer skeleton loaders',
  ],
  liveUrl: 'https://devsprintcode.vercel.app',
  sourceUrl: null,
  image: '/images/devsprint-home.webp',
  imageAlt: 'DevSprint homepage with course paths and a learning dashboard preview.',
  status: 'published',
};

// Keep future entries in this data-only shape. Drafts stay out of the public grid
// until their names, descriptions, technologies, and links have been verified.
export const secondaryProjects = [
  {
    id: 'project-slot-1',
    status: 'draft',
    title: null,
    summary: null,
    technologies: [],
    liveUrl: null,
    sourceUrl: null,
  },
  {
    id: 'project-slot-2',
    status: 'draft',
    title: null,
    summary: null,
    technologies: [],
    liveUrl: null,
    sourceUrl: null,
  },
];
