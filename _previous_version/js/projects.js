/* =========================================================
   EDIT YOUR DETAILS HERE
   ========================================================= */
window.CONTACT = {
  email: "your.email@example.com",          // ← your real email
  links: [
    { label: "GitHub ↗",   url: "https://github.com/" },       // ← your profile URLs
    { label: "LinkedIn ↗", url: "https://www.linkedin.com/" },
    { label: "WhatsApp ↗", url: "https://wa.me/" }
  ]
};

/* Each project:
   layout  : "split" | "flip" | "wide"
   media   : which showcase style to render (see main.js → MEDIA)
   theme   : page colours while this project is on screen          */
const I = (n) => `assets/img/${n}.jpg`;

window.PROJECTS = [
  {
    id: "hari-ghosh",
    title: "Hari Ghosh Ghee",
    kind: "3D Landing Page",
    filters: ["web"],
    hook: "A heritage ghee brand, rendered as a jar you can almost taste.",
    desc: "A premium product landing page built around a real-time Three.js ghee jar. Warm editorial type and scroll-led storytelling walk visitors through the philosophy, the bilona ritual, the range and the kitchen.",
    stack: ["React.js", "Three.js", "Tailwind CSS"],
    live: null,
    url: "harighosh.ghee",
    layout: "split",
    media: "stack",
    images: [I("hari-ghosh-1"), I("hari-ghosh-2"), I("hari-ghosh-3"), I("hari-ghosh-4"), I("hari-ghosh-5")],
    theme: { bg: "#f3eadb", fg: "#3a2717", accent: "#b07a1c" }
  },
  {
    id: "sundry",
    title: "Sundry",
    kind: "Full-stack E-commerce",
    filters: ["web"],
    hook: "Things worth keeping — and the back office to run them.",
    desc: "A complete online store: a calm, magazine-like storefront for shoppers and a full admin management system behind it for products, inventory, orders and customers.",
    stack: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    live: "https://sundry-e-commerce.vercel.app",
    layout: "wide",
    media: "bento",
    images: [I("sundry-1"), I("sundry-2"), I("sundry-3"), I("sundry-4"), I("sundry-5")],
    theme: { bg: "#e7e5de", fg: "#141412", accent: "#5e7a55" }
  },
  {
    id: "aalap",
    title: "Aalap",
    kind: "Real-time Social App",
    filters: ["web", "mobile"],
    hook: "Chat, call, play — without leaving the conversation.",
    desc: "Live messaging, voice and video calls, online multiplayer games and other entertainment in one app, powered by Socket.io. An owner dashboard tracks the app’s growth and activity.",
    stack: ["React.js", "Node.js", "Express", "MongoDB", "Socket.io", "Tailwind CSS"],
    live: "https://aalap.vercel.app/",
    layout: "flip",
    media: "mix",
    images: [I("aalap-1"), I("aalap-3"), I("aalap-5")],
    phones: [I("aalap-2"), I("aalap-4")],
    theme: { bg: "#1e1b3c", fg: "#f3eeff", accent: "#f2786f" }
  },
  {
    id: "learnex",
    title: "Learnex",
    kind: "AI Social Platform · iOS & Android",
    filters: ["mobile", "ai"],
    hook: "A social network that notices when you’re getting better.",
    desc: "Feeds, reels and circles like the networks you know — plus AI that tracks each user’s progress in music, dance, spoken English, coding and more, feeding XP leaderboards. Chat, voice and video calls, and a full admin system.",
    stack: ["React Native", "TypeScript", "Next.js", "PostgreSQL", "Python", "AI / ML"],
    live: null,
    layout: "wide",
    media: "fan",
    phones: [I("learnex-1"), I("learnex-2"), I("learnex-3"), I("learnex-4"), I("learnex-5")],
    theme: { bg: "#eceeff", fg: "#191642", accent: "#4b3be0" }
  },
  {
    id: "eepc",
    title: "EEPC India",
    kind: "Government Platform · Web + App",
    filters: ["web", "mobile", "ai"],
    hook: "A national export council’s platform — front to back, plus AI.",
    desc: "End-to-end work on a government web and app platform: frontend, backend and database, a proper management system, and AI features including a Gemini-powered chatbot.",
    stack: ["React", "PHP", "SQL", "HTML / CSS", "Gemini"],
    live: "https://www.eepcindia.org/",
    layout: "split",
    media: "duo",
    images: [I("eepc-1"), I("eepc-2")],
    phones: [I("eepc-3")],
    theme: { bg: "#0d3f7a", fg: "#eef4ff", accent: "#f7a928" }
  },
  {
    id: "qr",
    title: "QR Code Generator",
    kind: "Progressive Web App",
    filters: ["web", "mobile"],
    hook: "One code for links, Wi-Fi, files — even several links at once.",
    desc: "An installable PWA that generates QR codes for links, text, messages, images, documents and Wi-Fi credentials — with support for packing multiple links into a single code.",
    stack: ["React.js", "PWA"],
    live: "https://qr-generator0782.vercel.app/",
    layout: "flip",
    media: "duo",
    images: [I("qr-code-generator")],
    phones: [I("qr-code-generator-phone")],
    theme: { bg: "#121212", fg: "#f1f1ec", accent: "#c8ff3e" }
  },
  {
    id: "pdf",
    title: "PDF → HTML",
    kind: "Document Conversion Tool",
    filters: ["web", "ai"],
    hook: "Drop in a magazine PDF. Get a website back.",
    desc: "Converts any PDF into an editable website in HTML and CSS. It extracts text blocks, images and tables, lets editors refine them side by side with the original page, and keeps every issue in a managed workspace.",
    stack: ["Python", "Flask", "MongoDB", "HTML", "CSS"],
    live: "https://andreal700-pdf-magazine-converter.hf.space",
    layout: "wide",
    media: "compare",
    images: [I("pdf-to-html-1"), I("pdf-to-html-2")],
    theme: { bg: "#0d0f20", fg: "#e7e9ff", accent: "#d65ad8" }
  },
  {
    id: "code2music",
    title: "Code2Music",
    kind: "Creative Coding Platform",
    filters: ["web", "ai"],
    hook: "Write code. Hear it play.",
    desc: "A site-and-app that turns code into music. Includes a universal compiler that runs multiple languages and an AI-powered code generator.",
    stack: ["React.js", "JavaScript", "Node.js", "Tailwind CSS"],
    live: "https://code2-music.vercel.app/",
    layout: "split",
    media: "cascade",
    images: [I("code2music-1"), I("code2music-2"), I("code2music-3")],
    theme: { bg: "#fff4e8", fg: "#1e0d5c", accent: "#5a12f4" }
  },
  {
    id: "quantum",
    title: "Quantum Cryptanalysis Lab",
    kind: "Research · Quantum Computing",
    filters: ["ai"],
    hook: "Shor’s algorithm, made practical — and RSA, made nervous.",
    desc: "A hybrid quantum–classical implementation of Shor’s algorithm that shows how quantum logic can break RSA encryption. Includes a key generator, live cryptanalysis runs and test cases, built on IBM Qiskit.",
    stack: ["Python", "React", "Flask", "IBM Qiskit"],
    live: "https://quantumrsa.vercel.app/",
    layout: "flip",
    media: "stack",
    scramble: true,
    url: "quantumrsa.vercel.app",
    images: [I("quantum-cryptanalysis-lab-1"), I("quantum-cryptanalysis-lab-2"), I("quantum-cryptanalysis-lab-3")],
    theme: { bg: "#07070e", fg: "#dbe5ff", accent: "#5f8fff" }
  },
  {
    id: "repomind",
    title: "RepoMind AI",
    kind: "Generative AI · Developer Tool",
    filters: ["ai", "web"],
    hook: "An engineer that reads your whole repo before it answers.",
    desc: "Point it at a GitHub repo and it finds faults and broken code, explains any piece of logic, guides you through the codebase, draws an ER diagram, generates code and READMEs — and can commit and push the fixes itself.",
    stack: ["Python", "RAG", "LangGraph", "LangChain", "Vector DB", "MongoDB", "React"],
    live: null,
    layout: "split",
    media: "terminal",
    theme: { bg: "#0d120e", fg: "#d8f6da", accent: "#46e07a" }
  },
  {
    id: "faceguard",
    title: "Smart Attendance",
    kind: "Computer Vision · AI / ML",
    filters: ["ai", "web"],
    hook: "Look at the camera. You’re marked present.",
    desc: "Records attendance from a face — via live camera or uploaded photo — and is built to recognise people across varied conditions. Includes employee registration, an admin panel and a live activity ticker.",
    stack: ["Python", "Flask", "AI / ML"],
    live: "https://anshuman0782-employee-attendance.hf.space",
    layout: "flip",
    media: "scan",
    url: "faceguard · attendance console",
    images: [I("attendance-system-1"), I("attendance-system-2")],
    theme: { bg: "#e8f2f8", fg: "#0a2236", accent: "#0a84c6" }
  }
];
