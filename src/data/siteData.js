// All the text and links for the site live here.
// Edit this one file to update your portfolio — no need to dig through components.

export const profile = {
  name: 'Justin',
  fullName: 'Justin D. Vergara',
  initials: 'JV',
  logo: '/logo.png',
  photo: '/justin.webp',
  title: 'Aspiring Software Developer',
  intro:
    'Computer Science student specializing in Software Engineering, driven by an interest in building practical, user-focused applications. I enjoy transforming ideas into functional products, solving real-world problems, and continuously refining my skills through hands-on development. Currently developing Flowstate, a gamified task management and team collaboration web application.',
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
  'JavaScript',
  'React',
  'Node.js',
  'HTML',
  'CSS',
  'Supabase',
  'Git & GitHub',
  'Python',
  'Java',
  'SQL',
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
    'Flowstate is a productivity and team collaboration web application inspired by tools like Trello. It helps individuals and teams organize tasks, manage projects, and collaborate through a shared workspace.',
  features: [
    'Personal task management',
    'Team workspaces',
    'Invite friends or teammates',
    'Organize and assign tasks',
    'AI-assisted functionality',
  ],
  tech: ['React', 'JavaScript', 'Node.js', 'Supabase', 'Ollama', 'HTML', 'CSS'],
  // TODO: replace with the real Flowstate repository URL
  repo: '',
  // Combined showcase of the board, analytics and workspace customization.
  screenshot: '/flowstate-showcase.webp',
  logo: '/flowstate-logo.svg',
}

// Add real projects here as you build them, for example:
// { title: 'My App', description: 'What it does.', tech: ['React'], repo: 'https://github.com/...' }
// While this list is empty, the site shows a "Future projects coming soon" card.
export const otherProjects = []
