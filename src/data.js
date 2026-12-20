// All the personal content for the site lives here.
// Edit this file to update text, add projects, or change links.

export const profile = {
  name: "Alaric Shiran",
  roles: ["Software Engineer", "Full Stack Developer"],
  location: "Colombo, Sri Lanka",
  email: "alaric.shiran.private@gmail.com",
  // WhatsApp number in international format, digits only (used for wa.me links)
  whatsapp: "94769071716",
  whatsappDisplay: "+94 76 907 1716",
  github: "https://github.com/alaricXshiran",
  linkedin: "https://www.linkedin.com/in/alaric-shiran",
  // Short line shown under the big name in the hero
  tagline: ["Full-stack", ".NET", "Colombo, LK"],
  // City and IANA time zone for the live clock in the hero
  clockCity: "Colombo",
  timeZone: "Asia/Colombo",
  // Shows the blue "Available for work" badge in the hero when true
  available: true,
  // Intro paragraph for the About section
  about:
    "I'm a software engineer from Sri Lanka with a BSc (Hons) from the University of Plymouth. I build full stack web apps with React and Node.js, APIs in .NET, and devices on the ESP32.",
};

export const experience = [
  {
    role: "Software Engineer (Full Stack Developer)",
    company: "Zucus.in",
    period: "Feb 2025 – Aug 2025",
    points: [
      "Joined as a frontend developer and grew into full stack work across the whole application lifecycle.",
      "Built and maintained React components with shadcn/ui, using TanStack Query for server state.",
      "Wrote backend logic with Node.js and Prisma ORM, ran schema migrations and tuned data models.",
      "Tightened API logic and Zod validation, and documented endpoints in Swagger.",
      "Worked through GitHub pull requests, code review, feature testing and pre-production validation.",
    ],
    tech: ["React", "shadcn/ui", "TanStack Query", "Node.js", "Prisma", "Zod", "Swagger"],
  },
  {
    role: "Software Engineer (Full Stack Developer Intern)",
    company: "Oxzon AI",
    period: "Oct 2024 – Mar 2025",
    points: [
      "Helped build a full-featured e-commerce web application on the MERN stack.",
      "Implemented REST APIs and frontend components for product listings, authentication and user interactions.",
      "Assisted with database design, deployment and hosting environment setup.",
      "Tracked down and fixed integration issues to keep features reliable end to end.",
    ],
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  // IT Technician entry removed (Nov 2026) at Alaric's request
];

// To add a link to a project, fill in `code` (GitHub repo) and/or `demo` (live site).
export const projects = [
  // Flagship project: B2B pharma ordering platform, in active development (pilot next). Code is private.
  {
    title: "CustomShopSystem – B2B Pharmaceutical Ordering Platform",
    category: "Full Stack · In development",
    description:
      "An ordering and distribution platform for a Sri Lankan pharmaceutical distributor: an Android app for pharmacies and field agents, a React admin panel, and one Node.js/TypeScript/PostgreSQL backend. Features batch-level expiry tracking with FEFO stock, QR proof of delivery, credit ledgers, returns, profit reports and PDF invoices shared to WhatsApp. Business rules are enforced in the database, with row locking, idempotent orders and payments, and 490+ automated tests. Source code is private; demo available on request.",
    tech: ["TypeScript", "Node.js", "Express", "PostgreSQL", "React", "Mantine", "React Native", "Expo", "Docker", "Vitest", "Jest"],
    code: "",
    demo: "",
  },
  // Snakes & Ladders Party: online multiplayer game, Dec 2026. Code is private.
  {
    title: "Snakes & Ladders Party – Multiplayer Game",
    category: "Mobile & Web · Multiplayer",
    description:
      "A real-time multiplayer game for Android and the browser from one React Native and Expo codebase. A Node.js and Socket.IO server runs every online game and rolls crypto-secure dice, so players can't cheat. Includes Google or guest sign-in with Firebase, friends and link invites, random matches of 2 to 5 and private rooms of up to 10, quick chat, a leaderboard, push notifications, English, Sinhala and Tamil, and 530+ Jest tests. Built with Claude Code; source code is private.",
    tech: ["React Native", "Expo", "Node.js", "Socket.IO", "Firebase Auth", "Firestore", "Zod", "Sentry", "Render", "Jest", "Claude Code"],
    code: "",
    demo: "https://snakes-ladders-web.onrender.com/",
    // TODO: add the Google Play link here (or as a second link) once the app is published
  },
  // Newest project first: full stack .NET app (API + Blazor client), Nov 2026
  {
    title: "Pschool – School Parent & Student Manager",
    category: "Full Stack · .NET",
    description:
      "A parent and student management app for schools, split into an ASP.NET Core Web API and a Blazor WebAssembly frontend. Staff can search, add, edit and delete parents and students with paging, filtering by parent and shared validation rules in both the forms and the API. Runs with one docker compose command, including PostgreSQL and sample data.",
    tech: ["C#", ".NET 10", "ASP.NET Core", "Blazor WebAssembly", "EF Core", "PostgreSQL", "Docker"],
    code: "https://github.com/alaricXshiran/Pschool",
    demo: "",
  },
  {
    title: "BankApi – Banking REST API",
    category: "Backend",
    description:
      "A RESTful Web API for managing bank accounts with full CRUD operations on a LiteDB database. Uses DTOs to keep the API layer separate from the data model, with input validation, pagination, Swagger documentation and a Docker container.",
    tech: ["C#", "ASP.NET Core", "LiteDB", "Swagger", "Docker"],
    code: "https://github.com/alaricXshiran/BankApi",
    demo: "",
  },
  {
    title: "ESP32 GPS & Compass Handheld Navigator",
    category: "Embedded",
    description:
      "A handheld navigation device built on an ESP32. Reads a GPS module over serial and a QMC5883P compass over I²C, and guides you to up to 400 saved waypoints on an OLED with distance, turn direction, ETA and arrival time. Waypoints live in flash as CSV and can be managed from a phone through the device's own Wi-Fi web page.",
    tech: ["ESP32", "Arduino", "GPS", "QMC5883P", "I²C", "OLED", "Wi-Fi"],
    code: "https://github.com/alaricXshiran/ESP32-GPS-Navigator",
    demo: "",
  },
  {
    title: "StitchMonitor IoT System",
    category: "IoT · Group lead",
    description:
      "An IoT system that measures how long sewing machines actually run, to track production efficiency in Sri Lankan garment factories. An ESP32 with an IR pedal sensor and DHT11 reports start/stop events over WiFi to a PHP backend and MySQL database, and a web dashboard shows daily working time and live temperature. University group project that I led.",
    tech: ["ESP32", "Arduino", "IR sensor", "DHT11", "PHP", "MySQL"],
    code: "https://github.com/alaricXshiran/StitchMonitor",
    demo: "",
  },
  {
    title: "LegalAI",
    category: "Full Stack",
    description:
      "A web application that answers questions about the Sri Lankan legal landscape. Legal documents can be uploaded for the Gemini AI API to draw on, with access managed through a subscription system.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Gemini API"],
    code: "",
    demo: "",
  },
  // Alagist – formerly listed as "Confidential Client Project"; made public Nov 2026
  {
    title: "Alagist – Beauty & Wellness Booking Platform",
    category: "Full Stack · Zucus.in",
    description:
      "A booking platform for beauty and wellness services in India, where customers find and book salons, spas, studios, freelance artists and salon-at-home services near them. I worked on it as a software engineer at Zucus.in as part of the team, building React components with React Query for server state, writing backend logic in Node.js with Prisma, and running database migrations.",
    tech: ["React", "React Query", "Node.js", "Prisma", "Docker"],
    code: "",
    demo: "", // no public link to the live site, at Alaric's request
  },
  {
    title: "Movie Ticket Booking System",
    category: "Web",
    description:
      "A movie ticket booking system with a Java Servlets backend, a JavaScript and CSS frontend, a SQL database and online payments through the PayHere API.",
    tech: ["Java Servlets", "JavaScript", "CSS", "SQL", "PayHere API"],
    code: "",
    demo: "",
  },
  {
    title: "Garbage Spotting & Collecting System",
    category: "Web",
    description:
      "A community mapping platform that uses the Google Maps API to coordinate city cleanup operations and plan dispatch routes for collection teams.",
    tech: ["Google Maps API", "PHP", "SQL"],
    code: "",
    demo: "",
  },
];

export const skills = [
  {
    group: "Software Development",
    // Blazor and EF Core added after building Pschool
    items: ["C#", "ASP.NET Core Web API", "Blazor WebAssembly", "Entity Framework Core", "Java", "JavaScript", "Python", "PHP", "TypeScript", "React.js", "React Native (Expo)", "Node.js", "Express.js", "Socket.IO", "Zod", "HTML/CSS", "REST APIs", "i18n (localization)"],
  },
  {
    group: "Databases",
    items: ["SQL", "PostgreSQL", "LiteDB", "MongoDB", "Firebase (Auth, Firestore)", "Firestore security rules", "Prisma ORM", "Database design", "Schema migrations"],
  },
  {
    group: "Embedded & IoT",
    items: ["ESP32", "GPS/GNSS", "I²C", "OLED displays", "Sensors", "Serial communication", "Hardware/software integration"],
  },
  // IT Support & Hardware group removed (Nov 2026): portfolio is software-engineer focused
  // Cloud & deployment group added Dec 2026 after shipping Snakes & Ladders Party
  {
    group: "Cloud, Deployment & Mobile",
    items: ["Render", "Google Cloud IAM", "Firebase Cloud Messaging", "Expo EAS Build", "Google Play Console", "Android App Links", "AdMob (GDPR consent)"],
  },
  {
    group: "Tools & Automation",
    items: ["Git/GitHub", "Docker", "Docker Compose", "Vitest", "Jest", "Swagger", "Sentry", "Claude Code (AI-assisted development)", "Microsoft Office", "Excel VBA"],
  },
];

export const education = [
  {
    title: "BSc (Hons) in Software Engineering",
    detail: "University of Plymouth, UK · Second Class (Lower Division)",
  },
  {
    title: "Advanced Certificate Course",
    detail: "NSBM Green University, Sri Lanka",
  },
  {
    title: "Negombo South International School",
    detail: "",
  },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Sinhala", level: "Fluent" },
  { name: "Japanese", level: "Beginner" },
];

export const interests = [
  "3D printing and design",
  "Electronics and IoT projects",
  "PC hardware and custom PC building",
  "Embedded systems and DIY projects",
  "Chess",
];

export const strengths = [
  "Technical problem solving",
  "Quick to learn new technologies",
  "Attention to detail",
  "Works well alone or in a team",
];

// Certificates for the Achievements section. The section stays hidden while this is empty.
// Each entry: { title, issuer, date, image (imported image or "/certificates/x.jpg"), link (optional) }
export const certificates = [];
