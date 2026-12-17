/* =========================================================
   PROJECT DATA
   media    : how the screenshots are presented (see main.js → MEDIA)
   labels   : names of each screenshot (shown in the gallery)
   about    : short overview · features : highlights list
   theme    : colours of the project's showcase panel
   ========================================================= */
const I = (n) => `assets/img/${n}.jpg`;

window.PROJECTS = [
  {
    id: "hari-ghosh",
    title: "Hari Ghosh Ghee",
    kind: "3D landing page",
    about: "A landing page for a heritage ghee brand. A real-time 3D jar anchors the page, while scroll-led sections walk visitors through the bilona ritual, the goodness of the ghee and the product range.",
    features: ["Real-time 3D product jar in Three.js", "Scroll-driven storytelling sections", "Product range with sizes and pricing", "Fully responsive, editorial layout"],
    stack: ["React", "Three.js", "Tailwind CSS"],
    live: "https://hari-gosh-ghee.vercel.app/",
    media: "viewer",
    url: "hari-gosh-ghee.vercel.app",
    images: [I("hari-ghosh-1"), I("hari-ghosh-2"), I("hari-ghosh-3"), I("hari-ghosh-4"), I("hari-ghosh-5")],
    labels: ["Hero", "The ritual", "Goodness", "The range", "Order"],
    theme: { bg: "#2a1d12", fg: "#f6ead6", ac: "#e0a841" }
  },
  {
    id: "sundry",
    title: "Sundry",
    kind: "Full-stack e-commerce",
    about: "A complete online store built end to end. Shoppers browse a calm, magazine-style storefront, while the team runs products, inventory, orders and customers from a dedicated admin panel.",
    features: ["Storefront with categories and filters", "Admin panel for products and inventory", "Order and customer management", "REST API on Node, Express and MongoDB"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    live: "https://sundry-e-commerce.vercel.app",
    media: "viewer",
    side: true,
    url: "sundry-e-commerce.vercel.app",
    images: [I("sundry-1"), I("sundry-2"), I("sundry-3"), I("sundry-4"), I("sundry-5")],
    labels: ["Storefront", "Shop", "Product range", "Admin · Products", "Admin · Inventory"],
    groups: ["Store", "Store", "Store", "Admin", "Admin"],
    theme: { bg: "#dcdfd3", fg: "#151613", ac: "#4f6b45" }
  },
  {
    id: "aalap",
    title: "Aalap",
    kind: "Real-time chat app",
    about: "A social app where conversations, calls and games live in one place. Socket.io keeps every message, call and game move in sync, and an owner dashboard shows how the app is growing.",
    features: ["One-to-one and group chat", "Voice and video calls", "Online multiplayer games", "Owner dashboard for growth and activity"],
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io", "Tailwind CSS"],
    live: "https://aalap.vercel.app/",
    media: "devices",
    url: "aalap.vercel.app",
    images: [I("aalap-1"), I("aalap-3"), I("aalap-5")],
    labels: ["Chats", "Entertainment", "Games"],
    phones: [I("aalap-2"), I("aalap-4")],
    theme: { bg: "#221f45", fg: "#f1edff", ac: "#ff7a6e" }
  },
  {
    id: "learnex",
    title: "Learnex",
    kind: "Social app · iOS & Android",
    about: "A social network for people learning new skills. Alongside feeds, reels and chat, AI tracks each user’s progress in music, dance, spoken English, coding and more, and ranks them on XP leaderboards.",
    features: ["Feeds, reels and circles", "AI skill-progress tracking", "XP leaderboards and rankings", "Chat, voice and video calls", "Full admin management panel"],
    stack: ["React Native", "TypeScript", "Next.js", "PostgreSQL", "Python", "AI / ML"],
    live: null,
    media: "flow",
    phones: [I("learnex-1"), I("learnex-2"), I("learnex-3"), I("learnex-4"), I("learnex-5")],
    labels: ["Home feed", "Leaderboard", "Skill progress", "Admin panel", "Reels"],
    theme: { bg: "#e4e4ff", fg: "#17144a", ac: "#4b3be0" }
  },
  {
    id: "eepc",
    title: "EEPC India",
    kind: "Government platform · Web & app",
    about: "Full-stack work on EEPC India’s web and mobile platform — front end, back end and database — along with its management system and AI features such as a Gemini-powered chatbot.",
    features: ["Web platform and mobile app", "Management system for content and events", "Gemini-powered AI chatbot", "Exporter participation dashboard"],
    stack: ["React", "PHP", "SQL", "HTML / CSS", "Gemini"],
    live: "https://www.eepcindia.org/",
    media: "devices",
    flip: true,
    url: "eepcindia.org",
    images: [I("eepc-1"), I("eepc-2")],
    labels: ["Home", "Dashboard"],
    phones: [I("eepc-3")],
    theme: { bg: "#0f3a6e", fg: "#eef4ff", ac: "#f7b334" }
  },
  {
    id: "qr",
    title: "QR Code Generator",
    kind: "Progressive web app",
    about: "An installable web app that turns almost anything into a QR code, with a live preview of how the code and its landing page look on a phone.",
    features: ["Links, text, messages, images, documents and Wi-Fi", "Several links packed into one code", "Custom colours and download formats", "Installable on any device as a PWA"],
    stack: ["React", "PWA"],
    live: "https://qr-generator0782.vercel.app/",
    media: "devices",
    tilt: true,
    url: "qr-generator0782.vercel.app",
    images: [I("qr-code-generator")],
    phones: [I("qr-code-generator-phone")],
    theme: { bg: "#dff3f6", fg: "#0c2a30", ac: "#0b8aa0" }
  },
  {
    id: "pdf",
    title: "PDF to HTML",
    kind: "Document converter",
    about: "Upload a magazine or document PDF and get back a clean, editable website in HTML and CSS. Text, images and tables are extracted, refined side by side with the original, and kept in a managed workspace.",
    features: ["Extracts text, images and tables", "Side-by-side editor with the original page", "Workspace to manage every document", "Exports clean HTML and CSS"],
    stack: ["Python", "Flask", "MongoDB", "HTML", "CSS"],
    live: "https://andreal700-pdf-magazine-converter.hf.space",
    media: "pair",
    labels: ["Upload the PDF", "Edit the website"],
    url: "pdf-magazine-converter.hf.space",
    images: [I("pdf-to-html-1"), I("pdf-to-html-2")],
    theme: { bg: "#14152b", fg: "#e9e9ff", ac: "#d867da" }
  },
  {
    id: "code2music",
    title: "Code2Music",
    kind: "Creative coding platform",
    about: "A creative coding playground where code becomes sound. Write in several languages, run it through the built-in compiler and hear the result as music — or let AI write the code for you.",
    features: ["Code-to-music engine with visual output", "Universal compiler for multiple languages", "AI-powered code generator", "Works as a website and an app"],
    stack: ["React", "JavaScript", "Node.js", "Tailwind CSS"],
    live: "https://code2-music.vercel.app/",
    media: "fan",
    url: "code2-music.vercel.app",
    images: [I("code2music-2"), I("code2music-1"), I("code2music-3")],
    theme: { bg: "#fbe7d3", fg: "#1e0d5c", ac: "#5a12f4" }
  },
  {
    id: "quantum",
    title: "Quantum Cryptanalysis Lab",
    kind: "Quantum computing research",
    about: "A hybrid quantum–classical implementation of Shor’s algorithm, built on IBM Qiskit, that shows in practice how quantum period-finding can break RSA encryption.",
    features: ["RSA key generator", "Live cryptanalysis runs", "Quantum circuit visualisation", "Test cases and step-by-step reports"],
    stack: ["Python", "React", "Flask", "IBM Qiskit"],
    live: "https://quantumrsa.vercel.app/",
    media: "deck",
    url: "quantumrsa.vercel.app",
    images: [I("quantum-cryptanalysis-lab-1"), I("quantum-cryptanalysis-lab-2"), I("quantum-cryptanalysis-lab-3")],
    labels: ["Lab", "Cryptanalysis report", "Quantum circuit"],
    theme: { bg: "#090a14", fg: "#dbe4ff", ac: "#6f97ff" }
  },
  {
    id: "repomind",
    title: "RepoMind AI",
    kind: "Generative AI for codebases",
    about: "An AI engineer for GitHub repositories. Using RAG over a vector index and LangGraph agents, it understands the whole codebase before it explains, fixes or writes anything.",
    features: ["Finds faulty and broken code", "Explains any logic and guides you through the codebase", "Generates ER diagrams, code and READMEs", "Commits and pushes fixes to GitHub"],
    stack: ["Python", "RAG", "LangGraph", "LangChain", "Vector DB", "MongoDB", "React"],
    live: null,
    media: "terminal",
    theme: { bg: "#0e1410", fg: "#d6f3d9", ac: "#49dd7d" }
  },
  {
    id: "attendance",
    title: "Smart Attendance",
    kind: "Face recognition system",
    about: "Attendance marked by face recognition. People are registered once, then checked in from a live webcam or an uploaded photo, with recognition built to work across varied conditions.",
    features: ["Live webcam and photo check-in", "Employee registration", "Admin console with attendance records", "Live activity ticker"],
    stack: ["Python", "Flask", "AI / ML"],
    live: "https://anshuman0782-employee-attendance.hf.space",
    media: "pair",
    scan: true,
    labels: ["Face scan", "Admin console"],
    url: "employee-attendance.hf.space",
    images: [I("attendance-system-1"), I("attendance-system-2")],
    theme: { bg: "#e3edf3", fg: "#0a2236", ac: "#0a84c6" }
  }
];
