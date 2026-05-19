export const person = {
  name: 'Thanasorn Dusadeeroj',
  role: 'Full-stack Developer',
  tagline: 'I build fast, reliable web applications — from the database schema to the UI pixel.',
  email: 'vavaza09@gmail.com',
  github: 'https://github.com/vavaza09',
  linkedin: 'https://www.linkedin.com/in/va-ggez-77a1803aa/',
  photo: 'me.png',
}

export const about = {
  bio: [
    'I am a full-stack developer with a strong focus on building clean, performant web applications. I care about both the engineering and the craft — readable code, solid architecture, and interfaces that feel effortless to use.',
    'My stack spans Vue / React on the frontend and Node.js / Python on the backend, with hands-on experience in cloud infrastructure and database design. I am comfortable owning features end-to-end.',
  ],
  stats: [
    { label: 'Years experience', value: '3+' },
    { label: 'Projects shipped', value: '20+' },
    { label: 'Open-source PRs', value: '15+' },
  ],
}

export const projects = [
  {
    name: 'DevFlow',
    description:
      'A real-time project management tool with Kanban boards, time tracking, and team analytics. Built for developer-focused workflows.',
    tech: ['Vue 3', 'Node.js', 'PostgreSQL', 'WebSockets'],
    github: 'https://github.com/vavaza09/devflow',
    live: null,
  },
  {
    name: 'QueryCraft',
    description:
      'An in-browser SQL editor with schema explorer, query history, and shareable result permalinks. Connects to any Postgres instance.',
    tech: ['React', 'FastAPI', 'Python', 'PostgreSQL'],
    github: 'https://github.com/vavaza09/querycraft',
    live: null,
  },
  {
    name: 'ShelfSync',
    description:
      'A personal library tracker with barcode scanning, reading stats, and Goodreads import. Progressive Web App with offline support.',
    tech: ['Vue 3', 'Pinia', 'Express', 'SQLite'],
    github: 'https://github.com/vavaza09/shelfsync',
    live: null,
  },
  {
    name: 'PulseAPI',
    description:
      'Lightweight uptime monitor that pings endpoints on a schedule, stores response time history, and fires alerts via webhook.',
    tech: ['Node.js', 'Redis', 'Docker', 'Telegram API'],
    github: 'https://github.com/vavaza09/pulseapi',
    live: null,
  },
  {
    name: 'FormForge',
    description:
      'Drag-and-drop form builder that outputs typed JSON schema and generates a ready-to-deploy Vue component for each form.',
    tech: ['Vue 3', 'TypeScript', 'Vite'],
    github: 'https://github.com/vavaza09/formforge',
    live: null,
  },
  {
    name: 'LogStream',
    description:
      'Structured log aggregator with full-text search, tag filters, and a terminal-inspired dark UI. Ingests via HTTP or syslog.',
    tech: ['Go', 'ClickHouse', 'Vue 3', 'Tailwind CSS'],
    github: 'https://github.com/vavaza09/logstream',
    live: null,
  },
]

export const skills = [
  {
    category: 'Frontend',
    items: ['Vue 3', 'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Pinia'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'REST'],
  },
  {
    category: 'Data',
    items: ['PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    category: 'Infrastructure',
    items: ['Docker', 'Linux', 'Nginx', 'GitHub Actions', 'Vercel'],
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]
