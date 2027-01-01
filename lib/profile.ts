// lib/profile.ts
// ─────────────────────────────────────────────────────────────────────────────
// Single source of truth for portfolio content (bio, links, skills,
// experience, education, gallery). Projects/achievements come from Supabase
// with real fallbacks in lib/mock-data.ts.
// Sources: résumé (public/Mourish_Antony_C_Resume.pdf), LinkedIn, GitHub.
// ─────────────────────────────────────────────────────────────────────────────

export const PROFILE = {
  name: 'Mourish Antony C',
  shortName: 'Mourish',
  headline: 'Software Engineer · AI / ML Engineer',
  tagline:
    'I build computer vision models and the FastAPI backends and React dashboards that run them.',
  location: 'Coimbatore, India',
  email: 'mourishantonyc@gmail.com',
  availability: 'Open to SDE, AI & ML internships',
  highlight: 'Smart India Hackathon 2025 Winner · 5 first-place wins',
  resume: '/Mourish_Antony_C_Resume.pdf',
  summary: [
    'I’m a B.Tech AI & Data Science student at KGiSL Institute of Technology (CGPA 8.00) and a backend & AI developer at the college’s IPS Tech Community. I’ve also done backend and AI internships.',
    'My team won Smart India Hackathon 2025 with a hospital contact-tracing system built on CCTV person tracking.',
  ],
}

export const LINKS = {
  github: 'https://github.com/mourishantony',
  linkedin: 'https://www.linkedin.com/in/mourishantonyc/',
  leetcode: 'https://leetcode.com/u/mourish_antony_c/',
  stackoverflow: 'https://stackoverflow.com/users/29658133',
  freelance: 'https://freelance-website-nu-inky.vercel.app/',
  email: `mailto:${PROFILE.email}`,
}

// Freelance client work — shown first under Projects
export const CLIENT_PROJECT = {
  title: 'GK Tours & Travels',
  label: 'Freelance client · Live',
  description:
    'A live cab-booking website for a travel company in Coimbatore. The owner edits fares and manages bookings from an admin panel.',
  highlight: '107 tour routes · Hosted on Oracle Cloud behind Cloudflare, with nightly backups',
  tech: ['Next.js', 'TypeScript', 'SQLite', 'Tailwind CSS', 'Oracle Cloud', 'Cloudflare'],
  url: 'https://gktourandtravels.com/',
  domain: 'gktourandtravels.com',
  image: '/projects/gk-tours-home.webp',
}

export const GITHUB_USERNAME = 'mourishantony'

export const FOCUS_AREAS = [
  {
    title: 'Computer Vision',
    desc: 'Detection, tracking and face recognition with YOLOv8, DeepSORT and InsightFace.',
  },
  {
    title: 'Deep Learning',
    desc: 'Transfer learning with TensorFlow and PyTorch, tested on held-out data.',
  },
  {
    title: 'Applied AI',
    desc: 'Adding LLM features (Gemini, OpenAI) to working apps.',
  },
  {
    title: 'Backend & Full-Stack',
    desc: 'FastAPI and Flask APIs, MongoDB and SQL, React frontends.',
  },
]

export const SKILLS: { group: string; items: string[] }[] = [
  {
    group: 'Languages',
    items: ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'C'],
  },
  {
    group: 'Machine Learning',
    items: ['TensorFlow', 'Keras', 'PyTorch', 'scikit-learn', 'NumPy', 'Pandas', 'Kaggle'],
  },
  {
    group: 'Computer Vision',
    items: ['OpenCV', 'YOLOv8', 'DeepSORT', 'OSNet', 'InsightFace', 'FaceNet', 'MediaPipe', 'EfficientNetV2'],
  },
  {
    group: 'Applied AI',
    items: ['Gemini API', 'OpenAI API', 'Hugging Face', 'Prompt Engineering'],
  },
  {
    group: 'Backend',
    items: ['FastAPI', 'Flask', 'Frappe', 'REST APIs', 'WebSockets', 'JWT Auth', 'SQLAlchemy'],
  },
  {
    group: 'Frontend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Vite', 'Streamlit'],
  },
  {
    group: 'Data & Cloud',
    items: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQLite', 'Docker', 'Git', 'AWS RDS', 'HF Spaces', 'Render', 'Vercel'],
  },
]

export const EXPERIENCE: {
  role: string
  org: string
  period: string
  location?: string
  points: string[]
}[] = [
  {
    role: 'Backend & AI Developer',
    org: 'IPS Tech Community, KGiSL Institute of Technology',
    period: 'Mar 2025 — Present',
    location: 'Coimbatore · On-site',
    points: [
      'Build Flask and FastAPI backends for the community’s computer vision projects.',
      'Built a crowd-detection app: Flask on Render plus a YOLOv8 API on Hugging Face Spaces.',
      'Demoed our AI healthcare project at the opening of KGiSL’s AI in Healthcare centre.',
    ],
  },
  {
    role: 'Back End Developer Intern',
    org: 'Pinesphere',
    period: 'Jun 2026 — Jul 2026',
    location: 'Coimbatore · Hybrid',
    points: [
      'Set up PostgreSQL on Amazon RDS and Aurora.',
      'Built parts of an ERP backend in FastAPI.',
    ],
  },
  {
    role: 'Software Builder 1 — Intern',
    org: 'Zapper Edge',
    period: 'May 2026 — Jun 2026',
    location: 'Bengaluru · Remote',
    points: [],
  },
  {
    role: 'Artificial Intelligence Engineer Intern',
    org: 'KlyONIX Tech',
    period: 'May 2026 — Jun 2026',
    location: 'Pollachi · Hybrid',
    points: [
      'Built a live speech-to-text service with FastAPI, Celery and Redis: a GPU worker transcribes queued audio with Whisper large-v3 and skips silence before using the GPU.',
      'Built a GPT-4o chat assistant in Frappe that answers from live library records and saves each user’s history.',
    ],
  },
  {
    role: 'Community Volunteer',
    org: 'BrewingSec — Coimbatore Chapter',
    period: 'Jun 2026 — Present',
    points: ['Help organise BrewingSec cybersecurity events and hackathons.'],
  },
]

export const EDUCATION: {
  degree: string
  school: string
  period: string
  detail?: string
}[] = [
  {
    degree: 'B.Tech, Artificial Intelligence & Data Science',
    school: 'KGiSL Institute of Technology, Coimbatore',
    period: 'Jun 2024 — May 2028 (expected)',
    detail:
      'CGPA 8.00 / 10',
  },
  {
    degree: 'Honours Diploma in Full Stack Development (HDFD)',
    school: 'CSC Computer Software College',
    period: 'Apr 2024 — Apr 2025',
  },
]

// First item is the large feature tile; `wide` items span two columns on desktop
export const GALLERY: {
  src: string
  width: number
  height: number
  title: string
  caption: string
  wide?: boolean
}[] = [
  {
    src: '/gallery/sih-2025-joint-winners-stage.webp',
    width: 800,
    height: 534,
    title: 'Smart India Hackathon 2025 — Joint Winners',
    caption: 'Grand Finale, 9 Dec 2025 · Team NeuraX25AM05 · Hospital Contact Tracing System',
  },
  {
    src: '/gallery/sih-2025-jury-evaluation.webp',
    width: 1280,
    height: 720,
    title: 'SIH 2025 — Jury Evaluation',
    caption: 'Walking the jury through our contact-tracing pipeline at the Grand Finale',
  },
  {
    src: '/gallery/sih-2025-live-demo.webp',
    width: 720,
    height: 1280,
    title: 'SIH 2025 — Live Demo',
    caption: 'Dual-camera re-identification demo for the judges · Grand Finale, Software Edition',
  },
  {
    src: '/gallery/pyexpo-2025-stage.webp',
    width: 1280,
    height: 960,
    title: 'PyExpo 2025 — Winner',
    caption: 'Team Tech Trail Blazers · ₹50,000 prize for the Smart Policing System',
  },
  {
    src: '/gallery/ai-healthcare-coe.webp',
    width: 1280,
    height: 720,
    title: 'Centre of Excellence for AI in Healthcare',
    caption: 'Presenting our AI healthcare project to dignitaries at the KGiSL inauguration',
  },
  {
    src: '/gallery/kgisl-certificate-of-honour.webp',
    width: 960,
    height: 1280,
    title: 'Certificate of Honour',
    caption: 'Awarded by KGiSL Institute of Technology',
  },
  {
    src: '/gallery/protospark-2026.webp',
    width: 1280,
    height: 589,
    title: 'Protospark 2026 — 3rd Place',
    caption: 'National-level project competition, Velammal Institute of Technology',
    wide: true,
  },
  {
    src: '/gallery/sih-2025-joint-winners.webp',
    width: 900,
    height: 1600,
    title: 'SIH 2025 Grand Finale',
    caption: 'Software Edition · Joint winners cheque',
  },
  {
    src: '/gallery/pyexpo-2025-team.webp',
    width: 1280,
    height: 575,
    title: 'PyExpo 2025 — Team Tech Trail Blazers',
    caption: 'KGiSL Institute of Technology · IPS Tech Community',
    wide: true,
  },
  {
    src: '/gallery/webforge-fiesta-2026.webp',
    width: 816,
    height: 896,
    title: 'WebForge, Fiesta 2026 — Winner',
    caption: 'KPR Institutions',
  },
]

export type CertificateKind = 'win' | 'participation' | 'course'

// Scanned certificates in public/certificates (originals: Pictures/24UAD201)
export const CERTIFICATES: {
  src: string
  width: number
  height: number
  title: string
  issuer: string
  date: string
  kind: CertificateKind
}[] = [
  { src: 'sih-2025-winner', width: 1100, height: 758, title: 'Winner — Smart India Hackathon 2025', issuer: 'Ministry of Education, Govt. of India · Grand Finale, Software Edition', date: 'Dec 2025', kind: 'win' },
  { src: 'pyexpo-2025-winner-cheque', width: 998, height: 480, title: 'Winner — PyExpo 2025 (₹50,000)', issuer: 'KGiSL Institute of Technology · Team Tech Trail Blazers', date: 'Mar 2025', kind: 'win' },
  { src: 'pyexpo-2025-appreciation', width: 1400, height: 914, title: 'PyExpo ’25 — Certificate of Appreciation', issuer: 'KGiSL Institute of Technology', date: 'Mar 2025', kind: 'win' },
  { src: 'webforge-fiestaa-2026-first', width: 541, height: 371, title: '1st Prize — WebForge, FIESTAA ’26', issuer: 'KPR Institute of Engineering and Technology', date: 'Feb 2026', kind: 'win' },
  { src: 'spectra-2k25-paper-first', width: 617, height: 447, title: '1st Place — Paper Presentation, SPECTRA 2K25', issuer: 'KGiSL Institute of Technology · Dept. of ECE', date: 'Mar 2025', kind: 'win' },
  { src: 'spectra-2k25-project-first', width: 638, height: 450, title: '1st Place — Project Presentation, SPECTRA 2K25', issuer: 'KGiSL Institute of Technology · Dept. of ECE', date: 'Mar 2025', kind: 'win' },
  { src: 'protospark-2026-third', width: 1280, height: 959, title: '3rd Prize — Protospark 2026', issuer: 'Velammal Institute of Technology · Vadiva Creative Labs', date: '2026', kind: 'win' },
  { src: 'reels-making-second', width: 602, height: 448, title: '2nd Place — Reels Making Competition', issuer: 'KGiSL Institute of Technology · Dept. of Science & Humanities', date: '1st year', kind: 'win' },
  { src: 'ips-tech-community-recognition', width: 608, height: 431, title: 'Certificate of Recognition — IPS Tech Community', issuer: 'KGiSL Institute of Technology', date: '2025', kind: 'win' },
  { src: 'nasa-space-apps-2025', width: 523, height: 403, title: 'Galactic Problem Solver — NASA Space Apps Challenge', issuer: 'NASA International Space Apps Challenge', date: 'Oct 2025', kind: 'participation' },
  { src: 'cybersec-bootcamp-kanam-2025', width: 564, height: 398, title: 'Cybersec Bootcamp: Ethical Hacking & Security Essentials', issuer: 'Dr. N.G.P. Institute of Technology · KANAM ’25', date: 'Feb 2025', kind: 'participation' },
  { src: 'interfest-2k25-sree-sakthi', width: 474, height: 686, title: 'INTEROFEST 2K25 — National Technical Symposium', issuer: 'Sree Sakthi Engineering College', date: 'Nov 2024', kind: 'participation' },
  { src: 'fiestaa-2026-open-innovation', width: 403, height: 303, title: 'Open Innovation Hackathon — FIESTAA ’26', issuer: 'KPR Institute of Engineering and Technology', date: 'Feb 2026', kind: 'participation' },
  { src: 'fiestaa-2026-project-presentation', width: 405, height: 304, title: 'Project Presentation — FIESTAA ’26', issuer: 'KPR Institute of Engineering and Technology', date: 'Feb 2026', kind: 'participation' },
  { src: 'fiestaa-2026-webforge-participation', width: 396, height: 297, title: 'WebForge — FIESTAA ’26', issuer: 'KPR Institute of Engineering and Technology', date: 'Feb 2026', kind: 'participation' },
  { src: 'csc-hdfd-diploma', width: 800, height: 1031, title: 'Honours Diploma in Full Stack Developer (HDFD)', issuer: 'CSC Computer Software College', date: 'Apr 2025', kind: 'course' },
  { src: 'csc-dmo-diploma', width: 800, height: 1038, title: 'Diploma in MS-Office (DMO)', issuer: 'CSC Computer Software College', date: 'Jun 2024', kind: 'course' },
]
