// All the text and links for the site live here.
// Edit this one file to update your portfolio — no need to dig through components.

export const profile = {
  name: 'Justin',
  fullName: 'Justin D. Vergara',
  initials: 'JV',
  logo: '/logo.png',
  photo: '/justin.webp',
  title: 'Aspiring Software Developer',
}

export const links = {
  github: 'https://github.com/jdgoat-code',
  linkedin: 'https://www.linkedin.com/in/justin-vergara',
  email: 'vergarajustinn@gmail.com',
  // Contact form delivery. Leave '' to open the visitor's email app instead.
  // To receive messages directly: create a free form at https://formspree.io
  // and paste its URL here, e.g. 'https://formspree.io/f/xxxxxxxx'
  formEndpoint: '',
  // Put your resume at public/resume.pdf
  resume: '/resume.pdf',
}

export const techStack = [
  { name: 'JavaScript', logo: '/tech/javascript.svg' },
  { name: 'React', logo: '/tech/react.svg' },
  { name: 'Vite', logo: '/tech/vite.svg' },
  { name: 'Node.js', logo: '/tech/nodejs.svg' },
  { name: 'Express', logo: '/tech/express.svg' },
  { name: 'HTML', logo: '/tech/html5.svg' },
  { name: 'CSS', logo: '/tech/css3.svg' },
  { name: 'Supabase', logo: '/tech/supabase.svg' },
  { name: 'PostgreSQL', logo: '/tech/postgresql.svg' },
  { name: 'SQL', logo: '/tech/sql.svg' },
  { name: 'Vercel', logo: '/tech/vercel.svg' },
  { name: 'Cloudflare', logo: '/tech/cloudflare.svg' },
  { name: 'Ollama', logo: '/tech/ollama.svg' },
  { name: 'Git', logo: '/tech/git.svg' },
  { name: 'GitHub', logo: '/tech/github.svg' },
  { name: 'Python', logo: '/tech/python.svg' },
  { name: 'Java', logo: '/tech/java.svg' },
]

// Certifications taken from the resume.
// "mark" is the short text shown inside the badge.
// To use an official badge image instead, put it in public/badges/ and add
// badge: '/badges/your-file.png' to that entry.
export const certifications = [
  {
    title: 'TOPCIT Level 4 (Proficient)',
    issuer: 'Test of Practical Competency in IT',
    year: 'Jul 2026',
    mark: 'L4',
    tone: 'blue',
    badge: '/badges/topcit.png',
  },
  {
    title: 'Certified Information Technology Specialist (Python)',
    issuer: 'Certiport / Pearson VUE',
    year: '2025',
    mark: 'Py',
    tone: 'green',
    badge: '/badges/python.png',
  },
  {
    title: 'Certified Information Technology Specialist (Java)',
    issuer: 'Certiport / Pearson VUE',
    year: '2024',
    mark: 'Jv',
    tone: 'amber',
    badge: '/badges/java.png',
  },
  {
    title: 'Cybersecurity Essentials (Junior Cybersecurity Analyst Career Path)',
    issuer: 'Cisco Networking Academy',
    year: 'Jul 2026',
    mark: 'CS',
    tone: 'slate',
    badge: '/badges/cisco.png',
  },
]

export const flowstate = {
  name: 'Flowstate',
  status: 'In Development',
  description:
    'Flowstate is a project and task management web app for individuals and small teams. Plan work on kanban boards with deadlines, priorities and subtasks, invite teammates to shared projects, and track progress in analytics. Sign in with Google or email. An optional AI planner turns an idea into a project plan using your own free Gemini key or a local model. Privacy and security are built in: every user only sees their own projects, accounts can be deleted at any time, and data can be downloaded.',
  features: [
    'Kanban boards with priorities, deadlines and subtasks',
    'Shared projects with private email invitations',
    'Analytics, calendar and progress tracking',
    'Google and email sign-in with bot protection',
    'Users only see their own projects (row-level security)',
    'Download your data or delete your account',
    'Optional AI planner: your own Gemini key (stored encrypted, write-only) or a local Ollama model',
    'XP, levels and achievements to keep work fun',
    'Light and dark themes with customizable workspace styles',
  ],
  tech: ['React', 'Vite', 'JavaScript', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Vercel', 'Gemini API', 'Ollama'],
  // The source code is private, so there is no repository link.
  repo: '',
  live: 'https://flowstate-blush-tau.vercel.app/',
  logo: '/flowstate-logo.png',
  // Real screenshots of the app (sample data). "desktop" shots are 16:10, "phone" shots are portrait.
  desktopShots: [
    { src: '/flowstate/login-desktop.webp', alt: 'Flowstate sign-in page with email, password and Google sign-in beside a dark preview panel' },
    { src: '/flowstate/board-desktop.webp', alt: 'Flowstate kanban board with To Do, In Progress, Review and Done columns' },
  ],
  phoneShots: [
    { src: '/flowstate/login-mobile.webp', alt: 'Flowstate sign-in page on a phone' },
    { src: '/flowstate/home-mobile.webp', alt: 'Flowstate home screen on a phone with project stats and bottom navigation' },
    { src: '/flowstate/projects-mobile.webp', alt: 'Flowstate projects list on a phone' },
    { src: '/flowstate/board-mobile.webp', alt: 'Flowstate project page on a phone' },
  ],
}

// Add real projects here as you build them, for example:
// { title: 'My App', description: 'What it does.', tech: ['React'], repo: 'https://github.com/...' }
// While this list is empty, the site shows a "Future projects coming soon" card.
export const otherProjects = []
