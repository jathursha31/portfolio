// Featured projects.
// - `live`: a URL shows the Live Demo button; null hides it.
// - `github`: null hides the GitHub button (e.g. private client work).
// - `image`: optional real screenshot in /public, e.g. '/projects/flowboard.png'.
//   While null, a generated cover is drawn using `cover` + `palette`.
export const projects = [
  {
    id: 'flowboard',
    index: '01',
    title: 'FlowBoard',
    kind: 'Project management · Full-stack',
    description:
      'A real-time Kanban project management application with drag-and-drop tasks, AI task generation, team collaboration, notifications, calendar views and admin dashboard.',
    tech: ['React', 'TypeScript', 'Express', 'MongoDB', 'Claude API'],
    github: 'https://github.com/jathursha31/flowboard',
    live: 'https://flowboard-mu-sooty.vercel.app/',
    image: '/projects/flowboard.png',
    cover: 'kanban',
    palette: ['#7c3aed', '#3b82f6'],
  },
  {
    id: 'emergency-blood-network',
    index: '02',
    title: 'Emergency Blood Network',
    kind: 'Healthcare platform · Full-stack',
    description: 'A full-stack platform connecting hospitals with nearby blood donors during emergencies.',
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'JWT', 'Twilio SMS', 'Docker'],
    github: 'https://github.com/jathursha31/emergency-blood-network',
    live: null,
    image: '/projects/blood-network.png',
    cover: 'network',
    palette: ['#be185d', '#7c3aed'],
  },
  {
    id: 'selvcode-systems',
    index: '03',
    title: 'SelvCode Systems',
    kind: 'Company website · Multi-page',
    description:
      'A multi-page software company website featuring services, pricing, portfolio, careers, FAQs and responsive navigation.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/jathursha31/selvcode-systems-website',
    live: null,
    image: '/projects/selvcode.png',
    cover: 'pages',
    palette: ['#2563eb', '#06b6d4'],
  },
  {
    id: 'ramson-auto',
    index: '04',
    title: 'Ramson Auto Collision & Towing',
    kind: 'Business website · 13 pages',
    description:
      'A 13-page automotive collision repair and towing business website with service pages, estimate request forms and responsive layouts.',
    tech: ['React 19', 'TypeScript', 'Vite'],
    github: null,
    live: null,
    image: null,
    cover: 'form',
    palette: ['#4f46e5', '#a855f7'],
  },
]
