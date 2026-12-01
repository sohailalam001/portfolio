import { profile } from './profile.js';

export const frequentlyAskedQuestions = [
  {
    id: 'availability',
    question: 'Are you available for internships, full-time roles, or freelance work?',
    answer: `${profile.availability}. Use the contact form to share the role or project details.`,
  },
  {
    id: 'stack',
    question: 'What is your core technology stack?',
    answer:
      'I work with React and Vite on the frontend, Node.js and Express on the backend, and MongoDB Atlas for data. DevSprint also uses Google OAuth.',
  },
  {
    id: 'devsprint',
    question: 'How was DevSprint engineered?',
    answer:
      'DevSprint combines a React + Vite client, a same-origin Vercel serverless API, JWT and Google OAuth middleware, and a MongoDB Atlas sprint database. It uses shimmer skeleton loaders and syncs progress from local storage to the cloud.',
  },
  {
    id: 'turnaround',
    question: 'How long does a project take, and how should I get in touch?',
    answer:
      'Turnaround depends on scope and availability. Send a short brief through the contact form; I can review the requirements and discuss a realistic timeline before work begins.',
  },
];
