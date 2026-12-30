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
// `chart` is the "How it works" picture, saved in public/charts.
// The page draws the same diagram from src/charts.js, using the picture's file name as the key.
// `screen` is the main screen of the app, saved in public/screens. `kind` is "phone" or "wide",
// and `back` is the colour behind it. Leave `screen` out if there is no picture.
// `group` decides which column of the project list it appears in (see projectGroups).
export const projectGroups = ["Full stack", "Apps & games", "Web & APIs", "Devices"];

export const projects = [
  // Flagship project: B2B pharma ordering platform, in active development (pilot next). Code is private.
  {
    title: "CustomShopSystem – B2B Pharmaceutical Ordering Platform",
    category: "Full Stack · In development",
    group: "Full stack",
    description:
      "An ordering and distribution platform for a Sri Lankan pharmaceutical distributor: an Android app for pharmacies and field agents, a React admin panel, and one Node.js/TypeScript/PostgreSQL backend. Features batch-level expiry tracking with FEFO stock, QR proof of delivery, credit ledgers, returns, profit reports and PDF invoices shared to WhatsApp. Business rules are enforced in the database, with row locking, idempotent orders and payments, and 490+ automated tests. Built with AI assistance (Claude Code). Source code is private; demo available on request.",
    tech: ["TypeScript", "Node.js", "Express", "PostgreSQL", "React", "Mantine", "React Native", "Expo", "Docker", "Vitest", "Jest"],
    code: "",
    demo: "",
    chart: "/charts/custom-shop-system.svg",
    screen: { src: "/screens/custom-shop-system.webp", kind: "wide", back: "#2f5d1e" },
  },
  // Snakes & Ladders Party: online multiplayer game, Dec 2026. Code is private.
  {
    title: "Snakes & Ladders Party – Multiplayer Game",
    category: "Mobile & Web · Multiplayer",
    group: "Apps & games",
    description:
      "A real-time multiplayer game for Android and the browser from one React Native and Expo codebase. A game server written in Rust, and first built in Node.js, runs every online game over Socket.IO and rolls crypto-secure dice, so players can't cheat. Includes Google or guest sign-in with Firebase, friends and link invites, random matches of 2 to 5 and private rooms of up to 10, quick chat, a leaderboard, push notifications, English, Sinhala and Tamil, and 530+ Jest tests. Built with Claude Code; source code is private.",
    tech: ["React Native", "Expo", "Rust", "Node.js", "Socket.IO", "Firebase Auth", "Firestore", "Zod", "Sentry", "Render", "Jest", "Claude Code"],
    code: "",
    demo: "https://snakes-ladders-web.onrender.com/",
    chart: "/charts/snakes-ladders-party.svg",
    screen: { src: "/screens/snakes-ladders-party.webp", kind: "phone", back: "#1f6b34" },
    // TODO: add the Google Play link here (or as a second link) once the app is published
  },
  // Four projects added 29 Dec 2026: Store App, ClinicSupport, ACalculator, Serendib Trails
  {
    title: "Store App – Offline Shop & Billing Software",
    category: "Desktop · In development",
    group: "Apps & games",
    description:
      "Shop software for Windows that works without internet: barcode billing, stock, offers, refunds, suppliers, end-of-day cash counts and reports. The owner decides what each clerk may do, and every action goes into a log nobody can edit. Shop data is encrypted, with automatic encrypted backups. Designed for old PCs with 4 GB of memory and shops with 20,000 items, fully usable from the keyboard, in English, Sinhala and Tamil, with 390+ automated tests. An Android version is being made from the same code. Built with AI assistance (Claude Code). Source code is private.",
    tech: ["Flutter", "Dart", "SQLite", "Windows", "Encryption", "ESC/POS printing"],
    code: "",
    demo: "",
    chart: "/charts/store-app.svg",
    screen: { src: "/screens/store-app.webp", kind: "wide", back: "#14389c" },
  },
  {
    title: "ClinicSupport – Clinic Queue Booking Platform",
    category: "Full Stack · In development",
    group: "Full stack",
    description:
      "Queue-number booking for doctors' dispensaries. Each clinic gets its own booking page, a live waiting-room TV display and a staff dashboard, all served by one codebase and one database. Patients request a number and follow the queue from their phone. Row Level Security keeps every clinic's data apart, doctors use two-step login, and patient details are wiped after 30 days. Includes translations in 10 languages, database tests that try to break the security rules, and nightly encrypted backups. Built with AI assistance (Claude Code). Source code is private.",
    tech: ["React", "Vite", "Supabase", "PostgreSQL", "Row Level Security", "Edge Functions", "Zod", "Leaflet", "Cloudflare", "GitHub Actions"],
    code: "",
    demo: "",
    chart: "/charts/clinic-support.svg",
    screen: { src: "/screens/clinic-support.webp", kind: "phone", back: "#0f5f58" },
  },
  {
    title: "ACalculator – Offline Scientific Calculator",
    category: "Mobile & Web · Open source",
    group: "Apps & games",
    description:
      "A free scientific calculator for students, with no ads, accounts, tracking or internet permission. It has a simple and an advanced mode, exact decimals, fractions, statistics, nCr and nPr, an equation solver for up to three unknowns, and a searchable history. The Android app runs on Android 7 and newer, and a web version covers iPhone, iPad and computers. Both are tested against the same calculations. In English, Sinhala and Tamil. Built with AI assistance (Claude Code).",
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "SQLite", "JavaScript", "PWA", "JUnit", "GitHub Actions"],
    code: "https://github.com/alaricXshiran/offline-calculator",
    demo: "https://alaricxshiran.github.io/offline-calculator/app/",
    chart: "/charts/acalculator.svg",
    screen: { src: "/screens/acalculator.webp", kind: "phone", back: "#1f4e79" },
  },
  {
    title: "Serendib Trails – Sri Lanka Tours Website",
    category: "Web · Demo site",
    group: "Web & APIs",
    description:
      "A fast static website for a tour company, built as a demo with a made-up brand and sample reviews. Visitors browse tours with prices, routes and day-by-day plans in 11 languages, read place guides and travel tips, see prices in their own currency at the day's rate, and use a trip planner that writes a ready-to-send WhatsApp message. One settings file changes the brand, colours and contact details, so it can be fitted to a real client quickly. Built with AI assistance (Claude Code).",
    tech: ["Astro", "TypeScript", "CSS", "GitHub Actions", "GitHub Pages"],
    code: "https://github.com/alaricXshiran/tourism-site",
    demo: "https://alaricxshiran.github.io/tourism-site/",
    chart: "/charts/serendib-trails.svg",
    screen: { src: "/screens/serendib-trails.webp", kind: "wide", back: "#0f4a36" },
  },
  // Two apps added 31 Dec 2026: Meter LK, Micaroki. Neither is on Google Play yet. Meter LK's code is private.
  {
    title: "Meter LK – Electricity Bill Estimator",
    category: "Android · Test version",
    group: "Apps & games",
    description:
      "An Android app for homes in Sri Lanka: photograph the electricity meter and get an estimate of the bill. The numbers are read from the photo on the phone, and the app shows how the amount was worked out, block by block. Daily readings show the bill so far and what the month may cost. A small service checks the regulator's rates once a day and the app downloads them, with built-in rates for when there is no internet. In English, Sinhala and Tamil. Built with AI assistance (Claude Code). Not on Google Play yet; source code is private.",
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "ML Kit", "WorkManager", "Google Drive backup", "Python", "Cloudflare Pages"],
    code: "",
    demo: "",
    chart: "/charts/meter-lk.svg",
    screen: { src: "/screens/meter-lk.webp", kind: "phone", back: "#8a4b12" },
  },
  {
    title: "Micaroki – Karaoke Mic for Your Speaker",
    category: "Android · Version 1.0",
    group: "Apps & games",
    description:
      "Turns an Android phone into a live karaoke mic. Your voice plays through the same Bluetooth or wired speaker as the song, while small floating controls stay on top of YouTube so you can keep reading the lyrics. The audio engine is written in C++, with a voice filter that reduces the music the mic picks up, plus echo and a test that measures the speaker's delay. It works offline, never records, and has no ads or accounts. Built with AI assistance (Claude Code). Not on Google Play yet.",
    tech: ["Java", "C++", "Android NDK", "AAudio", "RNNoise", "CMake"],
    code: "https://github.com/alaricXshiran/karaoke-night",
    demo: "",
    chart: "/charts/micaroki.svg",
    screen: { src: "/screens/micaroki.webp", kind: "phone", back: "#4b2a86" },
  },
  // Full stack .NET app (API + Blazor client), Nov 2026
  {
    title: "Pschool – School Parent & Student Manager",
    category: "Full Stack · .NET",
    group: "Full stack",
    description:
      "A parent and student management app for schools, split into an ASP.NET Core Web API and a Blazor WebAssembly frontend. Staff can search, add, edit and delete parents and students with paging, filtering by parent and shared validation rules in both the forms and the API. Runs with one docker compose command, including PostgreSQL and sample data. Built with AI assistance (Claude Code).",
    tech: ["C#", ".NET 10", "ASP.NET Core", "Blazor WebAssembly", "EF Core", "PostgreSQL", "Docker"],
    code: "https://github.com/alaricXshiran/Pschool",
    demo: "",
    chart: "/charts/pschool.svg",
    screen: { src: "/screens/pschool.webp", kind: "wide", back: "#22304f" },
  },
  {
    title: "BankApi – Banking REST API",
    category: "Backend",
    group: "Web & APIs",
    description:
      "A REST API for bank staff to open and manage accounts, make deposits and withdrawals, and view transaction history. Built on ASP.NET Core with Entity Framework Core and SQLite, with JWT login, rate limiting, input validation, search and pagination, Swagger documentation, xUnit tests and a Docker container.",
    tech: ["C#", "ASP.NET Core", "EF Core", "SQLite", "JWT", "xUnit", "Swagger", "Docker"],
    code: "https://github.com/alaricXshiran/BankApi",
    demo: "",
    chart: "/charts/bank-api.svg",
    screen: { src: "/screens/bank-api.webp", kind: "wide", back: "#26452f" },
  },
  {
    title: "ESP32 GPS & Compass Handheld Navigator",
    category: "Embedded",
    group: "Devices",
    description:
      "A handheld navigation device built on an ESP32. Reads a GPS module over serial and a QMC5883P compass over I²C, and guides you to up to 400 saved waypoints on an OLED with distance, turn direction, ETA and arrival time. Waypoints live in flash as CSV and can be managed from a phone through the device's own Wi-Fi web page.",
    tech: ["ESP32", "Arduino", "GPS", "QMC5883P", "I²C", "OLED", "Wi-Fi"],
    code: "https://github.com/alaricXshiran/ESP32-GPS-Navigator",
    demo: "",
    chart: "/charts/esp32-gps-navigator.svg",
  },
  {
    title: "StitchMonitor IoT System",
    category: "IoT · Group lead",
    group: "Devices",
    description:
      "An IoT system that measures how long sewing machines actually run, to track production efficiency in Sri Lankan garment factories. An ESP32 with an IR pedal sensor and DHT11 reports start/stop events over WiFi to a PHP backend and MySQL database, and a web dashboard shows daily working time and live temperature. University group project that I led.",
    tech: ["ESP32", "Arduino", "IR sensor", "DHT11", "PHP", "MySQL"],
    code: "https://github.com/alaricXshiran/StitchMonitor",
    demo: "",
    chart: "/charts/stitchmonitor.svg",
  },
  {
    title: "LegalAI",
    category: "Full Stack",
    group: "Full stack",
    description:
      "A web application that answers questions about Sri Lankan law through a chat powered by the Gemini API. Users can also read the Constitution and Acts of Parliament in the app, admins upload and manage those documents, and a subscription raises the hourly question limit.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Gemini API"],
    code: "",
    demo: "",
    chart: "/charts/legal-ai.svg",
  },
  // Alagist – formerly listed as "Confidential Client Project"; made public Nov 2026
  {
    title: "Alagist – Beauty & Wellness Booking Platform",
    category: "Company project · Zucus.in",
    group: "Full stack",
    description:
      "A booking platform for beauty and wellness services in India, where customers find and book salons, spas, studios, freelance artists and salon-at-home services near them. This is a company project, not my own product: I worked on it as an employee of Zucus.in, as part of the team, building React components with React Query for server state, writing backend logic in Node.js with Prisma, and running database migrations.",
    tech: ["React", "React Query", "Node.js", "Prisma", "Docker"],
    code: "",
    demo: "", // no public link to the live site, at Alaric's request
    chart: "/charts/alagist.svg",
  },
  {
    title: "Movie Ticket Booking System",
    category: "Web",
    group: "Web & APIs",
    description:
      "A movie ticket booking system with a Java Servlets backend, a JavaScript and CSS frontend, a SQL database and online payments through the PayHere API.",
    tech: ["Java Servlets", "JavaScript", "CSS", "SQL", "PayHere API"],
    code: "",
    demo: "",
    chart: "/charts/movie-ticket-booking.svg",
  },
  {
    title: "Garbage Spotting & Collecting System",
    category: "Web",
    group: "Web & APIs",
    description:
      "A community mapping platform that uses the Google Maps API to coordinate city cleanup operations and plan dispatch routes for collection teams.",
    tech: ["Google Maps API", "PHP", "SQL"],
    code: "",
    demo: "",
    chart: "/charts/garbage-spotting.svg",
  },
];

export const skills = [
  {
    group: "Software Development",
    // Blazor and EF Core added after building Pschool
    items: ["C#", "ASP.NET Core Web API", "Blazor WebAssembly", "Entity Framework Core", "Java", "JavaScript", "Python", "PHP", "TypeScript", "Kotlin", "Dart", "React.js", "React Native (Expo)", "Flutter", "Jetpack Compose", "Astro", "Node.js", "Express.js", "Socket.IO", "Zod", "HTML/CSS", "REST APIs", "i18n (localization)"],
  },
  {
    group: "Databases",
    items: ["SQL", "PostgreSQL", "SQLite", "MongoDB", "Supabase", "Firebase (Auth, Firestore)", "Firestore security rules", "Prisma ORM", "Database design", "Schema migrations"],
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
