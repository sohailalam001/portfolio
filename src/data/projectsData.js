import { featuredProject } from './projects.js';

// DevSprint is the verified live project. The remaining entries are clearly
// marked project briefs because no matching implementation or links were found.
export const projects = [
  {
    id: '01', slug: 'dev-sprint', status: 'ONGOING PROJECT', isOngoing: true,
    title: 'DEV SPRINT', description: 'A coding-learning platform for guided course paths, short lessons, and daily programming challenges.',
    overview: 'DevSprint gives learners a focused path from short programming lessons to consistent hands-on practice. Course paths, daily challenges, and saved progress live in one clean learning workflow.',
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB Atlas'],
    bg: '#1D4ED8', textColor: '#FFFFFF', accentBg: '#F3D34A', accentText: '#111111',
    liveUrl: featuredProject.liveUrl, sourceUrl: featuredProject.sourceUrl,
    image: featuredProject.image, imageAlt: featuredProject.imageAlt,
    caseStudy: {
      overview: 'DevSprint gives learners a focused path from short programming lessons to consistent hands-on practice. Course paths, daily challenges, and saved progress live in one clean learning workflow.',
      role: 'Full-Stack Engineer & UI/UX Designer', timeline: 'Ongoing / 2026',
      problem: 'Learners need a clear route from short programming lessons to consistent practice. Scattered resources make it harder to track progress and build a daily habit.',
      architecture: 'A React + Vite client presents courses and learning progress. A same-origin Vercel serverless API uses JWT and Google OAuth middleware; MongoDB Atlas stores sprint data, and local progress syncs to the cloud.',
      highlights: [
        'Google OAuth authentication with JWT-protected routes',
        'Same-origin serverless API for application requests',
        'Local-to-cloud progress sync supports continuity across sessions',
        'Shimmer skeleton loaders keep async screens structured',
      ],
      learnings: 'Keeping the API on the application origin simplified the client request flow. Pairing local progress with cloud sync also made the learning experience feel immediate while preserving continuity.',
      liveUrl: featuredProject.liveUrl, repoUrl: featuredProject.sourceUrl,
    },
  },
  {
    id: '02', slug: 'pulse-pay', status: 'PROJECT BRIEF', isOngoing: false,
    title: 'PULSE PAY', description: 'A fintech dashboard concept for real-time expense analytics and interactive data visualizations.',
    overview: 'Pulse Pay is a project brief for making personal spending easier to understand. The concept brings account activity, expense categories, and visual summaries into one dashboard.',
    tech: ['React', 'REST API', 'PostgreSQL', 'Chart.js'],
    bg: '#F46A25', textColor: '#111111', accentBg: '#111111', accentText: '#FFFFFF',
    caseStudy: {
      overview: 'Pulse Pay is a project brief for making personal spending easier to understand. The concept brings account activity, expense categories, and visual summaries into one dashboard.',
      role: 'Full-Stack Engineer & UI/UX Designer', timeline: 'Project brief',
      problem: 'People need a quick way to understand spending without sorting through disconnected transaction records. Pulse Pay frames expense activity as clear, interactive summaries.',
      architecture: 'Proposed architecture: a React dashboard consumes validated REST endpoints for account and reporting data. Session or token authentication scopes access by account; PostgreSQL models users, accounts, transactions, and categories with indexes for date-range queries.',
      highlights: ['Expense analytics dashboard concept', 'Interactive charts connect totals to spending patterns', 'Account-scoped REST API design', 'Relational transaction model for consistent reports'],
      learnings: 'The brief highlights how much clarity depends on a reliable transaction model and thoughtful defaults for time ranges and categories.',
      liveUrl: null, repoUrl: null,
    },
  },
  {
    id: '03', slug: 'cartflow-ai', status: 'PROJECT BRIEF', isOngoing: false,
    title: 'CARTFLOW AI', description: 'A headless storefront concept with instant search, dynamic cart state, and an admin inventory panel.',
    overview: 'Cartflow AI explores a faster shopping flow, connecting product discovery, cart feedback, and checkout in a headless storefront concept.',
    tech: ['React', 'Vite', 'Node.js', 'Stripe API'],
    bg: '#EAE5DC', textColor: '#18181B', accentBg: '#18181B', accentText: '#FFFFFF',
    caseStudy: {
      overview: 'Cartflow AI explores a faster shopping flow, connecting product discovery, cart feedback, and checkout in a headless storefront concept.',
      role: 'Full-Stack Engineer & UI/UX Designer', timeline: 'Project brief',
      problem: 'Shoppers lose momentum when product discovery, cart updates, and checkout feel disconnected. Cartflow AI brings search and clear cart feedback into one storefront concept.',
      architecture: 'Proposed architecture: a React + Vite storefront consumes a Node.js commerce API for catalog, stock, and checkout sessions. Role-based authentication gates admin routes; PostgreSQL models products, variants, stock movements, carts, and orders, while Stripe handles payment credentials.',
      highlights: ['Instant product search for faster catalog discovery', 'Dynamic cart state keeps quantities and totals in sync', 'Admin inventory workflow separated from storefront UX', 'Stripe checkout keeps payment credentials outside app data'],
      learnings: 'The brief makes the boundary between commerce data and payment processing explicit, while keeping the shopping interface responsive as cart state changes.',
      liveUrl: null, repoUrl: null,
    },
  },
  {
    id: '04', slug: 'synapse-docs', status: 'PROJECT BRIEF', isOngoing: false,
    title: 'SYNAPSE DOCS', description: 'A collaborative markdown workspace concept with real-time updates and cloud sync.',
    overview: 'Synapse Docs is a concept for collaborative writing that keeps markdown editing, shared updates, and document history in a simple workspace.',
    tech: ['React', 'WebSockets', 'Node.js', 'Redis'],
    bg: '#F3D34A', textColor: '#1D4ED8', accentBg: '#1D4ED8', accentText: '#FFFFFF',
    caseStudy: {
      overview: 'Synapse Docs is a concept for collaborative writing that keeps markdown editing, shared updates, and document history in a simple workspace.',
      role: 'Full-Stack Engineer & UI/UX Designer', timeline: 'Project brief',
      problem: 'Collaborative writing becomes difficult when edits, notes, and shared copies drift apart. Synapse Docs frames a real-time markdown workspace around a cleaner editing and sync flow.',
      architecture: 'Proposed architecture: a React editor renders markdown while a Node.js API handles document operations and WebSockets distribute live updates. User sessions and document membership gate access; PostgreSQL persists users, documents, and revisions, while Redis coordinates transient presence and collaboration messages.',
      highlights: ['Real-time document updates over WebSockets', 'Markdown editing keeps writing and rendered output together', 'Document membership defines collaborative access', 'Revision history supports recovery and review'],
      learnings: 'The brief emphasizes separating durable document history from short-lived collaboration presence so each can use a storage model suited to its lifecycle.',
      liveUrl: null, repoUrl: null,
    },
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug) ?? null;
}
