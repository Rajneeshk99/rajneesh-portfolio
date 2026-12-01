// Central portfolio data - Edit this file to update content across the website

export const personalInfo = {
  name: "Rajneesh Kumar",
  initials: "RK",
  title: "Computer Science Engineering Student & Software Developer",
  subtitle: "Building software that solves real-world problems.",
  summary:
    "I'm a Computer Science student exploring software engineering, AI, automation, and modern technologies while building practical, reliable digital solutions.",
  location: "Chandigarh, India",
  email: "rajneeshkumar2235@gmail.com",
  status: "Open to Internships & Opportunities",
  resumePath: "/resume.pdf", // Place resume.pdf in public folder
};

export const socialLinks = {
  github: "https://github.com/Rajneeshk99",
  linkedin: "https://www.linkedin.com/in/rajneesh-kumar-80841b353/",
  email: "mailto:rajneeshkumar2235@gmail.com",
  leetcode: "https://leetcode.com/u/RajneeshK99/",
  codechef: "https://www.codechef.com/users/cc_cu_358302",
  hackerrank: "https://www.hackerrank.com/profile/24BCS12825",
};

export const navLinks = [
  { label: "Home", href: "#home" },
<<<<<<< HEAD
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
=======
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const projectCategories = [
  "All Projects",
  "Software Development",
  "Automation Testing",
  "Embedded Systems",
  "IoT"
];

export const projects = [
  {
    id: "omega-energy",
    title: "OMEGA ENERGY — E-Commerce Platform",
    shortDescription:
      "A modern energy drink e-commerce web application built to deliver a premium digital shopping experience with dynamic flavor selection, cart state, and checkout flows.",
    category: "Software Development",
    subCategory: "Full-Stack Development | UI/UX",
    filterCategory: "Software Development",
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "Supabase", "Vercel", "Framer Motion"],
    github: "https://github.com/Rajneeshk99/omega-energy",
    liveDemo: "https://omega-energy-eta.vercel.app/",
    featured: true,
    hasDetailPage: true,
    path: "/projects/omega-energy",
    overview:
      "OMEGA ENERGY is a specialized modern e-commerce storefront crafted for an energy drink brand. Designed with a clean product presentation, smooth flavor customizer, interactive cart drawer, and responsive multi-device layouts.",
    problemStatement:
      "Traditional beverage e-commerce websites frequently struggle with cluttered layouts, clunky flavor customization, slow cart response times, and poor mobile checkout conversions.",
    motivation:
      "To build an ultra-responsive, visually captivating online shopping journey inspired by modern direct-to-consumer technology brands, balancing interactive product storytelling with performant web architecture.",
    solution:
      "Engineered a modular React application featuring instant client-side cart calculations, seamless flavor variant switching, persistent cart state, Supabase authentication integration, and mobile-first responsive styling.",
    architectureSteps: [
      { step: "User Interaction", detail: "Browse catalog, explore product nutrition specifications, and toggle flavor variations." },
      { step: "State Management", detail: "React context handles cart state, quantities, localized discounts, and subtotal calculations." },
      { step: "Authentication Layer", detail: "Supabase authentication facilitates secure user sessions and order history lookup." },
      { step: "Checkout Pipeline", detail: "Streamlined shipping and checkout verification flow with instant validation." },
      { step: "Edge Deployment", detail: "Hosted on Vercel's global CDN for sub-second page loads and asset caching." }
    ],
    role: "Frontend Architect & Full-Stack Developer",
    implementation:
      "Built with React and Tailwind CSS for utility-first responsive styling. Integrated Framer Motion for smooth product transitions, structured modular product datasets, and prepared backend hooks for payment and database persistence.",
    keyFeatures: [
      "Dynamic Flavor Customizer: Instant switching between flavor variants with real-time visual changes.",
      "Reactive Cart Drawer: Side-drawer cart with inline quantity updates, subtotal calculation, and zero page reload.",
      "Product Storytelling: Nutritional profiles, ingredient transparency, and benefit highlights.",
      "Responsive E-Commerce UI: Pixel-perfect across desktop, tablet, and mobile viewports.",
      "Vercel Cloud Deployment: Global distribution with automated build and deployment pipelines."
    ],
    challenges: [
      {
        challenge: "Managing Synchronous Cart State Across Multiple Components",
        solution: "Structured a centralized state management store ensuring immediate updates between product cards, header badge, and drawer."
      },
      {
        challenge: "Maintaining High Performance with Rich Media",
        solution: "Implemented lazy loading, responsive modern WebP image formats, and optimized DOM nodes."
      }
    ],
    futureImprovements: [
      "Stripe payment gateway integration for live multi-currency checkout.",
      "Automated subscription recurring order model.",
      "Customer reviews and rating submission module."
    ]
  },
  {
    id: "cuims-automation",
    title: "CUIMS Automation Testing (using Cypress)",
    shortDescription:
      "Automated end-to-end testing suite for the Chandigarh University Information Management System (CUIMS) using Cypress to validate navigation, portal forms, and accessibility.",
    category: "Automation Testing",
    subCategory: "QA | Automation Engineering",
    filterCategory: "Automation Testing",
    technologies: ["Cypress", "JavaScript", "Mocha", "Chai Assertions", "E2E Testing", "CI/CD"],
    github: "https://github.com/Rajneeshk99/cuims-student-portal-cypress-automation",
    liveDemo: "",
    featured: true,
    hasDetailPage: true,
    path: "/projects/cuims-automation",
    overview:
      "A systematic end-to-end test automation framework built with Cypress to evaluate web workflows on the university student information management portal (CUIMS), ensuring reliability and preventing regressions.",
    problemStatement:
      "Complex academic web portals handle thousands of daily interactions—including attendance checks, fee submissions, grade inquiries, and timetables. Manual testing across frequent updates is slow, error-prone, and misses cross-browser regressions.",
    motivation:
      "To engineer a modern, maintainable Cypress test suite with reusable page-object patterns that programmatically asserts portal stability and validates student user journeys without sensitive data leaks.",
    solution:
      "Designed clean automated testing scripts in Cypress covering homepage status, navigation integrity, form validation boundaries, and UI assertions with automated test execution reporting.",
    architectureSteps: [
      { step: "Test Specification", detail: "Organized test suites targeting login flows, navigation bars, and portal widgets." },
      { step: "Cypress Test Runner", detail: "Executes automated tests in real browser instances with live DOM snapshots." },
      { step: "UI & DOM Assertions", detail: "Validates HTTP status codes, element visibility, URL paths, and input constraints." },
      { step: "Sanitized Test Execution", detail: "Uses mock datasets and sandbox environment; no sensitive real credentials." },
      { step: "Reporting & Verification", detail: "Generates execution logs, pass/fail summaries, and visual failure traces." }
    ],
    role: "QA Automation Engineer & Test Author",
    implementation:
      "Constructed a modular test suite using Cypress and JavaScript. Wrote automated assertions verifying DOM elements, response codes, input boundary edge cases, and accessibility standards. Sanitized all credentials to strictly protect student privacy.",
    keyFeatures: [
      "Automated Browser Workflows: Simulates real user interactions with deterministic timing.",
      "Portal Navigation Verification: Validates internal links, headers, and student sub-menus.",
      "Form Boundary Validation: Tests invalid inputs, empty submissions, and correct feedback messages.",
      "Zero Sensitive Data Exposure: Engineered with strict privacy protocols and synthetic test fixtures.",
      "Visual Snapshot Debugging: Captures real-time DOM states for fast failure diagnosis."
    ],
    challenges: [
      {
        challenge: "Handling Dynamic Asynchronous Loading and Elements",
        solution: "Leveraged Cypress's built-in intelligent retry-ability and explicit route aliasing instead of brittle hardcoded timeouts."
      },
      {
        challenge: "Maintaining Test Determinism",
        solution: "Isolated test cases to run independently without state pollution between spec runs."
      }
    ],
    futureImprovements: [
      "Integration into GitHub Actions CI workflow on pull requests.",
      "Cross-browser matrix execution across Chrome, Firefox, and Edge.",
      "Lighthouse performance and automated accessibility (a11y) scoring."
    ]
  },
  {
    id: "women-safety",
    title: "Women Safety Embedded System",
    shortDescription:
      "An embedded safety system designed around an emergency SOS trigger mechanism, high-precision GPS geolocation, and GSM communication capabilities for immediate response.",
    category: "Embedded Systems",
    subCategory: "Hardware Engineering | Safety Technology",
    filterCategory: "Embedded Systems",
    technologies: ["Microcontrollers", "GPS Module", "GSM Module", "Arduino/C++", "Sensors", "Emergency Telemetry"],
    github: "https://github.com/Rajneeshk99/women-safety-system",
    liveDemo: "",
    featured: true,
    hasDetailPage: true,
    path: "/projects/women-safety-system",
    overview:
      "A dedicated hardware and embedded system engineered for personal protection. Combines physical emergency triggers, GPS satellite acquisition, and cellular GSM data transmission to broadcast emergency alerts without relying on complex smartphone screens.",
    problemStatement:
      "In urgent danger, unlocking a phone, opening an app, and dialing numbers takes too long. Additionally, mobile software apps frequently crash or fail in areas with poor mobile app data connectivity.",
    motivation:
      "To build a standalone, fail-safe hardware prototype that triggers immediate emergency alerts with real physical buttons and direct cellular hardware modems.",
    solution:
      "Engineered an embedded microcontroller system interfacing a SIM GSM module and a GPS satellite receiver. A single physical trigger immediately acquires satellite coordinates and transmits formatted emergency SMS alerts to predefined emergency contacts.",
    architectureSteps: [
      { step: "Physical SOS Trigger", detail: "Hardware push-button or tilt sensor initiates the interrupt service routine." },
      { step: "Microcontroller Processing", detail: "Microcontroller wakes from low-power state and powers the communication bus." },
      { step: "GPS Telemetry Acquisition", detail: "GPS module decodes NMEA sentences to acquire accurate latitude and longitude." },
      { step: "GSM Cell Network Dispatch", detail: "GSM modem executes AT commands to transmit live coordinate links over cellular network." },
      { step: "Emergency Contact Handoff", detail: "Pre-configured family and emergency responders receive instant Google Maps location link." }
    ],
    role: "Embedded Hardware & Firmware Developer",
    implementation:
      "Programmed in embedded C/C++ on microcontroller hardware. Wired hardware UART serial communication with GPS and GSM modules, implemented AT command parsing, power optimization, and debounced hardware triggers.",
    keyFeatures: [
      "Instant Hardware SOS Trigger: Direct hardware activation without operating system delays.",
      "NMEA GPS Telemetry: Precision coordinate resolution with satellite lock indication.",
      "Independent GSM Cellular Modem: Operates over direct cellular networks without phone pairing.",
      "Low Power Standby: Power management firmware preserving battery during idle monitoring.",
      "Real-World Safety Focus: Built with rugged, fail-safe emergency communication principles."
    ],
    challenges: [
      {
        challenge: "Cold-Start GPS Lock Delay",
        solution: "Maintained periodic ephemeris caching and buffered last-known good coordinates for immediate transmission."
      },
      {
        challenge: "UART Serial Port Multiplexing",
        solution: "Implemented stable SoftwareSerial buffering to prevent packet collisions between GPS and GSM modems."
      }
    ],
    futureImprovements: [
      "Custom compact PCB design replacing development breadboards.",
      "Rechargeable LiPo battery with integrated solar trickle-charging.",
      "BLE pairing bridge for optional companion smartphone analytics."
    ]
  },
  {
    id: "air-quality",
    title: "Air Quality Monitoring & Telemetry System",
    shortDescription:
      "An IoT-based air quality monitoring system using an ESP32 WROOM microcontroller, MQ2, MQ7, and MQ135 gas sensors with real-time OLED telemetry visualization.",
    category: "IoT",
    subCategory: "Electronics | Environmental Monitoring",
    filterCategory: "IoT",
    technologies: ["ESP32 WROOM", "MQ-135 Sensor", "MQ-2 Sensor", "MQ-7 Sensor", "I2C OLED Display", "C++ / Embedded"],
    github: "https://github.com/Rajneeshk99",
    liveDemo: "",
    featured: true,
    hasDetailPage: true,
    path: "/projects/air-quality-monitoring",
    overview:
      "An IoT electronics project measuring environmental air parameters. Utilizing an ESP32 WROOM dual-core processor alongside gas sensor modules, the system samples particulate matter, toxic gases, and carbon monoxide, rendering real-time metrics on an I2C OLED display.",
    problemStatement:
      "Urban microclimates and indoor environments often experience localized hazardous gas buildups (CO, NH3, benzene, smoke) that municipal weather monitors fail to detect in real-time.",
    motivation:
      "To design an accessible, accurate desktop and field environmental monitoring station capable of continuous air telemetry sampling and immediate hazardous threshold alerting.",
    solution:
      "Constructed a multi-sensor array interfaced with an ESP32 WROOM microcontroller. Formulated calibration curves for MQ-135, MQ-2, and MQ-7 sensors to output PPM and AQI metrics displayed dynamically on an 0.96-inch OLED screen.",
    architectureSteps: [
      { step: "Gas Sensor Array", detail: "MQ-135 (NH3/Air Quality), MQ-2 (Smoke/Combustible Gas), and MQ-7 (Carbon Monoxide)." },
      { step: "Analog Sampling", detail: "Multi-channel ADC on ESP32 samples sensor analog voltages continuously." },
      { step: "Signal Calibration", detail: "Firmware calculates logarithm ratio curves converting voltages into PPM values." },
      { step: "I2C Telemetry Display", detail: "Real-time AQI index, PPM values, and safety status rendered on 0.96\" OLED." },
      { step: "Alert Threshold Engine", detail: "Immediate visual warning triggered when gas concentrations exceed safe PPM levels." }
    ],
    role: "IoT Firmware & Circuit Engineer",
    implementation:
      "Assembled hardware circuit connecting ESP32 with MQ gas sensors via filtered analog lines and SSD1306 OLED via I2C. Wrote firmware handling calibration preheats, moving-average smoothing, and graphics rendering.",
    keyFeatures: [
      "Multi-Sensor Gas Array: Samples Air Quality (MQ-135), Combustible Smoke (MQ-2), and Toxic CO (MQ-7).",
      "ESP32 Dual-Core Microcontroller: 240MHz processing ensures high-speed multi-sensor sampling.",
      "Live I2C OLED Telemetry: Displays current AQI rating (Good, Moderate, Unhealthy) and PPM values.",
      "Signal Noise Filtering: Firmware moving-average algorithm dampens electrical sensor noise.",
      "Low Latency Alert Trigger: Immediate notification when toxic gas thresholds are crossed."
    ],
    challenges: [
      {
        challenge: "MQ Sensor Warm-Up Drift and Temperature Sensitivity",
        solution: "Programmed a structured 20-second pre-heat stabilization cycle and baseline calibration routine on boot."
      },
      {
        challenge: "ESP32 ADC Non-Linearity",
        solution: "Applied multi-point lookup calibration to ensure accurate analog voltage-to-PPM calculations."
      }
    ],
    futureImprovements: [
      "Wi-Fi cloud telemetry upload to ThingSpeak or MQTT dashboard.",
      "Integration of precision laser PM2.5 / PM10 sensor.",
      "Rechargeable battery pack with low-power sleep modes for portable field testing."
    ]
  }
];

export const skillsData = {
  "Programming Languages": [
<<<<<<< HEAD
    { name: "C", verified: true },
    { name: "C++", verified: true },
    { name: "Java", verified: true },
    { name: "Python", verified: true },
    { name: "JavaScript", verified: true }
  ],
  "Frontend Development": [
=======
    { name: "C++", verified: true },
    { name: "Python", verified: true },
    { name: "Java", verified: true },
    { name: "JavaScript", verified: true },
    { name: "C", verified: true }
  ],
  "Web & Mobile Development": [
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
    { name: "React.js", verified: true },
    { name: "React Native (Expo)", verified: true },
    { name: "HTML5 & Semantic Markup", verified: true },
    { name: "CSS3 & Modern Layouts", verified: true },
    { name: "Tailwind CSS", verified: true }
  ],
<<<<<<< HEAD
  "Backend & Databases": [
    { name: "Node.js & Express.js", verified: true },
    { name: "REST APIs", verified: true },
    { name: "Spring Boot", verified: true },
    { name: "MySQL", verified: true },
    { name: "MongoDB", verified: true },
    { name: "SQL & Relational Design", verified: true },
    { name: "Supabase", verified: true }
  ],
  "AI, Machine Learning & Vision": [
    { name: "Machine Learning Foundations", verified: true },
    { name: "OpenCV & Computer Vision", verified: true },
    { name: "Generative AI & Prompt Design", verified: true }
  ],
  "Automation Testing & QA": [
    { name: "Cypress Automated Testing", verified: true },
    { name: "End-to-End Testing", verified: true },
    { name: "Unit & Integration Testing", verified: true },
    { name: "Manual Testing", verified: true },
    { name: "API Testing (Postman)", verified: true },
    { name: "Code Review & Refactoring", verified: true }
  ],
  "Embedded Systems & IoT": [
    { name: "Arduino", verified: true },
    { name: "ESP32", verified: true },
    { name: "IoT & Sensor Telemetry", verified: true },
    { name: "Sensor Integration", verified: true }
  ],
=======
  "Database & Backend": [
    { name: "Node.js & Express", verified: true },
    { name: "SQL & Relational Design", verified: true },
    { name: "MySQL", verified: true },
    { name: "MongoDB", verified: true },
    { name: "Supabase", verified: true }
  ],
  "AI, Vision & Embedded": [
    { name: "Machine Learning Foundations", verified: true },
    { name: "OpenCV & Computer Vision", verified: true },
    { name: "IoT & Sensor Telemetry", verified: true },
    { name: "Generative AI & Prompt Design", verified: true }
  ],
  "Testing & Quality Assurance": [
    { name: "Cypress Automated Testing", verified: true },
    { name: "Unit & Integration Testing", verified: true },
    { name: "Code Review & Refactoring", verified: true }
  ],
>>>>>>> b68a99862a90400939adf330cf9d10274e59b1b3
  "Tools & Developer Workflow": [
    { name: "Git & GitHub", verified: true },
    { name: "VS Code", verified: true },
    { name: "Postman API Platform", verified: true },
    { name: "Vercel Deployment", verified: true },
    { name: "Vite Build Tooling", verified: true }
  ]
};

export const education = [
  {
    institution: "Chandigarh University",
    degree: "Bachelor of Engineering in Computer Science Engineering",
    location: "Mohali, Punjab, India",
    period: "2024 — 2028",
    status: "Currently Enrolled"
  },
  {
    institution: "Kendriya Vidyalaya No. 1",
    degree: "Class 12th (Senior Secondary)",
    location: "Ambala Cantt, Haryana, India",
    period: "2022 — 2023",
    status: "CBSE Board (Science PCM)"
  },
  {
    institution: "Army Public School",
    degree: "Class 10th (Secondary)",
    location: "Ambala Cantt, Haryana, India",
    period: "2021",
    status: "CBSE Board"
  }
];

export const experience = [
  {
    role: "Class Representative (CR)",
    organization: "Chandigarh University",
    location: "Campus",
    period: "January 2026 – May 2026",
    category: "Leadership",
    description:
      "Represented my class as a liaison between students and faculty, helping coordinate academic communication, classroom updates and student concerns. Contributed to a collaborative classroom environment by supporting coordination, communication and student engagement.",
    highlights: [
      "Student–faculty communication",
      "Academic coordination",
      "Leadership and responsibility",
      "Team collaboration"
    ]
  },
  {
    role: "6-Week Industrial Training — Advanced Mastering in Data Structures & Algorithms",
    organization: "Chandigarh University",
    location: "Department of CSE",
    period: "18 May 2026 – 26 June 2026",
    category: "Technical Training",
    description:
      "Completed a six-week industrial training programme conducted by the Department of Computer Science & Engineering at Chandigarh University. Participated in technical sessions, practical laboratory exercises, assignments and project-based learning focused on Data Structures and Algorithms, strengthening my programming logic, algorithmic understanding and problem-solving skills.",
    highlights: [
      "Data Structures & Algorithms",
      "Practical laboratory exercises",
      "Algorithmic problem-solving",
      "Programming assignments",
      "Project-based learning"
    ]
  },
  {
    role: "Zinnovatio 4.0 — Generative AI for Education and Future Work",
    organization: "Chandigarh University",
    location: "Department of CSE",
    period: "30–31 October 2026",
    category: "36-Hour National-Level Hackathon",
    description:
      "Participated in Zinnovatio 4.0, a 36-hour national-level hackathon organized by the Department of Computer Science & Engineering at Chandigarh University. Collaborated with my team on SkillPound under the theme Generative AI for Education and Future Work, exploring technology-driven solutions through innovation, teamwork and rapid problem-solving.",
    highlights: [
      "Generative AI",
      "Team collaboration",
      "Innovation and ideation",
      "Hackathon problem-solving",
      "Rapid prototyping"
    ]
  },
  {
    role: "SAP HackFest '26",
    organization: "Chandigarh University — In collaboration with SAP and LTM",
    location: "North India Regional College Round",
    period: "August 2026",
    category: "North India Regional College Round",
    description:
      "Participated in the North India Regional College Round of SAP HackFest '26, organized by the Department of Computer Science & Engineering at Chandigarh University in collaboration with SAP and LTM. Engaged in collaborative technical challenges involving solution development, idea presentation and teamwork, gaining experience in innovation-focused problem-solving.",
    highlights: [
      "Technical innovation",
      "Collaborative problem-solving",
      "Solution development",
      "Teamwork",
      "Technical presentation"
    ]
  }
];

export const certifications = [
  {
    id: "foundations-ai",
    title: "Foundations of Artificial Intelligence",
    provider: "Coursera",
    category: "Artificial Intelligence",
    filterCategory: "Courses",
    date: null,
    description:
      "Explored foundational concepts in Artificial Intelligence and Machine Learning, building an understanding of core AI concepts and their applications.",
    certificateUrl: null
  },
  {
    id: "gen-ai-prompt-engineering",
    title: "Generative AI & Prompt Engineering",
    provider: "Value Added Course / Workshop",
    category: "Generative AI",
    filterCategory: "Workshops",
    date: null,
    description:
      "Participated in a learning programme focused on Generative AI and Prompt Engineering, exploring AI tools, prompt design techniques and practical applications of generative technologies.",
    tools: ["ChatGPT", "Flowise", "DALL·E", "Midjourney"],
    certificateUrl: null
  },
  {
    id: "cloud-launch-workshop",
    title: "Cloud Launch Workshop",
    provider: "UIE, Chandigarh University",
    category: "Cloud & Infrastructure",
    filterCategory: "Workshops",
    date: null,
    description:
      "Participated in a practical workshop exploring cloud concepts, hosting, modern infrastructure and scalable application deployment.",
    certificateUrl: null
  },
  {
    id: "zinnovatio-hackathon",
    title: "Zinnovatio 4.0",
    subtitle: "36-Hour National-Level Hackathon",
    provider: "Chandigarh University",
    category: "Hackathon",
    filterCategory: "Hackathons",
    date: "30–31 October 2026",
    description:
      "Participated in Zinnovatio 4.0, a 36-hour national-level hackathon organized by Chandigarh University. Collaborated with my team on SkillPound under the theme Generative AI for Education and Future Work, exploring innovation, teamwork and technology-driven problem-solving.",
    certificateUrl: null
  },
  {
    id: "sap-hackfest",
    title: "SAP HackFest '26",
    subtitle: "North India Regional College Round",
    provider: "Chandigarh University in collaboration with SAP and LTM",
    category: "Hackathon",
    filterCategory: "Hackathons",
    date: "August 2026",
    description:
      "Participated in the North India Regional College Round of SAP HackFest '26, engaging in collaborative technical challenges, solution development, innovation and teamwork.",
    certificateUrl: null
  },
  {
    id: "project-expo-selection",
    title: "Project Expo Selection — Phase II",
    provider: "Chandigarh University",
    category: "Academic Recognition",
    filterCategory: "Recognition",
    date: null,
    description:
      "Selected for Phase-II of the university project exhibition, recognizing an innovative practical engineering project and its system design.",
    certificateUrl: null
  }
];

export const organizations = [
  {
    name: "Chandigarh University — Department of CSE",
    role: "Student & Class Representative",
    period: "2024 — Present",
    type: "Academic Institution",
    description:
      "Active participant in departmental technical initiatives, coding workshops, and campus engineering projects."
  },
  {
    name: "Campus Tech & Developer Community",
    role: "Active Participant",
    period: "2024 — Present",
    type: "Developer Group",
    description:
      "Collaborative problem-solving, project exhibitions, and technical discussions covering modern software engineering and AI."
  }
];

export const platformsWorkedWith = [
  { name: "GitHub", category: "Version Control & CI/CD", highlight: "Primary Code Repository" },
  { name: "React.js", category: "Web Frontend", highlight: "Component Architecture" },
  { name: "React Native", category: "Mobile Development", highlight: "Cross-Platform Apps" },
  { name: "Vercel", category: "Hosting & Deployment", highlight: "Cloud Delivery" },
  { name: "Node.js", category: "Backend Runtime", highlight: "REST Services" },
  { name: "Express.js", category: "API Framework", highlight: "Microservices" },
  { name: "MongoDB", category: "NoSQL Database", highlight: "Document Storage" },
  { name: "MySQL", category: "Relational Database", highlight: "SQL Queries" },
  { name: "Postman", category: "API Testing", highlight: "Endpoint Validation" },
  { name: "VS Code", category: "Development Environment", highlight: "Primary IDE" },
  { name: "Cypress", category: "Automated Testing", highlight: "E2E Testing" },
  { name: "OpenCV", category: "Computer Vision", highlight: "Image Processing" }
];

export const beyondDevelopment = {
  leetcode: {
    name: "LeetCode",
    description:
      "Practicing algorithmic problem solving across arrays, strings, binary search, trees, and dynamic programming.",
    focusAreas: ["Data Structures", "Time/Space Optimization", "Algorithmic Logic"],
    link: "https://leetcode.com/u/RajneeshK99/",
    hasProfile: true
  },
  codechef: {
    name: "CodeChef",
    description:
      "Engaging in timed programming contests, sharpening mathematical reasoning and fast execution under constraints.",
    focusAreas: ["Competitive Contests", "Math & Number Theory", "Speed Coding"],
    link: "https://www.codechef.com/users/cc_cu_358302",
    hasProfile: true
  },
  hackerrank: {
    name: "HackerRank",
    description:
      "Completing structured domain challenges across C++, Python, and foundational algorithmic competencies.",
    focusAreas: ["Problem Solving Badges", "Language Proficiency", "Fundamentals"],
    link: "https://www.hackerrank.com/profile/24BCS12825",
    hasProfile: true
  },
  github: {
    name: "GitHub Open Exploration",
    description:
      "Maintaining clean git workflows, reviewing open-source implementations, and publishing structured code repositories.",
    focusAreas: ["Clean Commits", "Documentation", "Project Architecture"],
    link: "https://github.com/Rajneeshk99",
    hasProfile: true
  }
};

export const highlights = [
  {
    category: "Full-Stack & Web",
    title: "Modern Web Engineering",
    description: "Building responsive, performant React applications with clean component hierarchies and robust client state."
  },
  {
    category: "Quality Assurance",
    title: "Automated QA & E2E Testing",
    description: "Authoring systematic test suites with Cypress, validating complex workflows and preventing regressions."
  },
  {
    category: "Embedded & Hardware",
    title: "IoT & Hardware Prototyping",
    description: "Interfacing microcontrollers (ESP32/Arduino) with sensors, GPS/GSM telemetry, and real-time displays."
  },
  {
    category: "Academic Leadership",
    title: "Student Leadership",
    description: "Serving as Class Representative at Chandigarh University, coordinating academic collaboration and peer success."
  }
];
