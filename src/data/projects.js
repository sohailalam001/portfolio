export const featuredProject = {
  id: 'devsprint',
  title: 'DevSprint',
  summary:
    'A full-stack application pairing a React and Vite client with a Node.js and Express backend, backed by MongoDB Atlas.',
  technologies: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB Atlas'],
  highlights: [
    'Google OAuth authentication',
    'Same-origin serverless API',
    'Shimmer skeleton loaders',
  ],
  liveUrl: 'https://devsprintcode.vercel.app',
  sourceUrl: null,
  image: null,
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
