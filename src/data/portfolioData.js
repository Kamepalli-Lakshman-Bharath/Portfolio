export const portfolioData = {
  profile: {
    name: "Lakshman Bharath K",
    brandName: "Lakshman.dev",
    title: "Team Lead & Full Stack Engineer",
    experienceYears: "4 Years Experience",
    focus: "MERN Stack & Python Full Stack",
    tagline:
      "I design and engineer resilient web products, scalable Node.js & Python backends, and modern Next.js experiences.",
    bioShort:
      "Full Stack Software Engineer with 4 years of experience building and deploying scalable web applications and REST APIs using Node.js, Express.js, React.js, Next.js, TypeScript, and Python (FastAPI, Django, DRF). Skilled in microservices, MongoDB, PostgreSQL, Redis, AWS cloud infrastructure, and CI/CD pipelines.",
    aboutParagraphs: [
      "I'm a Full Stack Software Engineer with 4 years of experience building and deploying scalable web applications, REST/GraphQL APIs, and cloud-native platforms across the MERN Stack (MongoDB, Express.js, React.js, Next.js, Node.js) and Python Full Stack (FastAPI, Django, Django REST Framework).",
      "Currently serving as Team Lead / Software Engineer at GFM NOW, I guide sprint planning, Scrum ceremonies, peer code reviews with Vitest coverage, and system architecture decisions while owning end-to-end Next.js, TypeScript, Node.js, and PostgreSQL features.",
      "My work spans AI-powered pre-construction estimation systems (PDF sheet detection, OCR, AI door detection with bounding-box UIs, BullMQ/Celery + Redis workers), real estate marketplaces with geospatial queries and Stripe payments, and high-craft creator & analytics web apps.",
      "Every project I ship prioritizes clean microservices architecture, OAuth 2.0 / JWT & AWS Cognito security, optimized database indexing, and fast, intuitive user interfaces.",
    ],
    avatarVideo: "/walking-character.mp4",
    avatarMov: "/walking-character.mov",
    resumeUrl: "/Lakshman_Bharath_Resume.pdf",
    liveUrl: "https://lakshman-bharath.vercel.app",
  },

  metrics: [
    { value: "4", label: "Years Production Experience" },
    { value: "15+", label: "Live Deployed Web Apps" },
    { value: "2", label: "Core Stacks · MERN & Python" },
    { value: "AWS", label: "ECS, Lambda, Cognito & S3" },
  ],

  highlights: [
    {
      id: "mern-next",
      label: "Frontend & MERN",
      title: "Next.js, React & Node.js",
      detail:
        "Type-safe Next.js (SSR/SSG), React.js, Express.js, MongoDB, Mongoose, Redux Toolkit & Tailwind.",
    },
    {
      id: "python-ai",
      label: "Python, Queues & AI",
      title: "FastAPI, Django, BullMQ & Celery",
      detail:
        "Async REST/GraphQL APIs, Redis workers, PostgreSQL query optimization, OCR & AI pipelines.",
    },
    {
      id: "leadership",
      label: "Current Role",
      title: "Team Lead @ GFM NOW",
      detail:
        "Leading architecture, peer code reviews, Vitest coverage, AWS Cognito/ECS/Lambda & CI/CD.",
    },
  ],

  projects: [
    {
      id: "creators-app",
      title: "Purplemerit (Creators.app)",
      subtitle: "1:1 Bookings, Availability & Creator Storefront Builder",
      category: "fullstack",
      description:
        "Interactive creator platform enabling creators to customize a branded storefront, set weekly availability rules, prevent double-bookings, and manage paid 1:1 fan & brand video/voice call requests.",
      highlights: [
        "Built live theme customizer (colors, typography, feed tabs) with instant preview frame.",
        "Engineered conflict-aware weekly hours editor, copy-to-days popover, and date-range blocker calendar.",
        "Implemented full request lifecycle: side-drawer inspection, refund-aware decline modal, undo toast, and 2h/10m/Live call lobby simulator.",
      ],
      image: "/project-creators.png",
      previewHost: "purplemerit-psi.vercel.app",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/purplemerit",
      live: "https://purplemerit-psi.vercel.app",
      tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
      featured: true,
    },
    {
      id: "real-estate-platform",
      title: "Real Estate Marketplace & Property Platform",
      subtitle: "Geospatial Property Search, Maps, Cognito Auth & Stripe",
      category: "fullstack",
      description:
        "Full-stack marketplace connecting buyers, renters, sellers, and agents across listings, property tours, open houses, and rentals with geospatial queries, Google Maps/MapLibre, AWS Cognito/NextAuth RBAC, and Stripe payments.",
      highlights: [
        "Engineered property, agent, tour, and lead REST APIs in Node.js & Express.js with geospatial queries.",
        "Built SEO-optimized SSR/SSG pages in Next.js, React.js, and TypeScript with Google Maps & MapLibre.",
        "Integrated Stripe payments, Lambda/EventBridge sitemaps, AWS SES, and Sentry on ECS, ECR, ALB, and S3.",
      ],
      image: "",
      previewHost: "Enterprise Case Study · Private Repo",
      previewVariant: "realestate",
      github: "",
      live: "",
      tags: ["Next.js", "TypeScript", "AWS Cognito", "Stripe", "Maps API"],
      featured: true,
    },
    {
      id: "ai-door-estimation",
      title: "AI-Powered Door Detection & Estimation System",
      subtitle: "Architectural PDF Processing, OCR & BullMQ/Redis Pipelines",
      category: "python",
      description:
        "Pre-construction platform analyzing architectural floor-plan PDFs to estimate door hardware. Engineered PDF sheet detection, OCR extraction, AI door detection with bounding-box correction UIs, and BullMQ/Celery + Redis workers.",
      highlights: [
        "Engineered project, RBAC, and estimation CRUD APIs with optimized MongoDB queries and async Python/Node.js workers.",
        "Integrated PDF sheet detection, OCR extraction, and AI door-detection services via async REST APIs.",
        "Offloaded multi-page PDF processing to BullMQ & Redis workers with Microsoft OAuth 2.0, MFA, and Dropbox/SharePoint APIs.",
      ],
      image: "",
      previewHost: "Enterprise Case Study · Private Repo",
      previewVariant: "ai-cad",
      github: "",
      live: "",
      tags: ["Python", "Node.js", "BullMQ", "Redis", "OCR & AI"],
      featured: true,
    },
    {
      id: "learning-platform",
      title: "Student Learning & 10000Coders Product Portal",
      subtitle: "Course Platform, Live Lectures & Student Onboarding UI",
      category: "fullstack",
      description:
        "Full-stack learning and mentorship platform serving students and mentors across courses, free lectures, scholarship onboarding, interactive quizzes, and AWS CloudFront CDN delivery.",
      highlights: [
        "Built interactive student and mentor flows in Next.js, React.js, and Redux Toolkit connected to Node.js & REST APIs.",
        "Implemented structured course discovery, scholarship registration, and callback workflows.",
        "Deployed frontend assets on Vercel and AWS CloudFront CDN for low-latency delivery.",
      ],
      image: "",
      previewHost: "10k-product-mvp.vercel.app",
      previewVariant: "lms",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/10k_product_MVP",
      live: "https://10k-product-mvp.vercel.app/",
      tags: ["Next.js", "React", "Node.js", "AWS CloudFront"],
      featured: true,
    },
    {
      id: "kafene-admin",
      title: "Kafene Pharmacy & Inventory Admin",
      subtitle: "Orders, Products & User Role Management Dashboard",
      category: "mern",
      description:
        "Operations management console for tracking pharmacy orders, product inventory, stock alerts, and user accounts with authenticated sign-in workflows.",
      highlights: [
        "Built multi-tab filtering across Orders, Products, and Users with clean React state management.",
        "Implemented session-aware authentication and responsive data tables.",
      ],
      image: "",
      previewHost: "kafen-react-app.vercel.app",
      previewVariant: "mvp",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/Kafen_ReactApp",
      live: "https://kafen-react-app.vercel.app/",
      tags: ["React", "Next.js", "Admin UI", "Vercel"],
      featured: false,
    },
    {
      id: "admin-panel-react",
      title: "Enterprise Admin & User Directory Grid",
      subtitle: "Searchable Data Table & Customer Inspector",
      category: "mern",
      description:
        "High-density data grid application built with React and Next.js featuring instant customer search, row selection, and detailed profile inspection.",
      highlights: [
        "Engineered instant client-side search across user records with clean row selection states.",
        "Built responsive tabular layouts for high-density operational workflows.",
      ],
      image: "",
      previewHost: "admin-panel-react-tau.vercel.app",
      previewVariant: "nextjs",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/Admin_Panel_react",
      live: "https://admin-panel-react-tau.vercel.app/",
      tags: ["React", "Next.js", "Data Grid", "Vercel"],
      featured: false,
    },
    {
      id: "shopping-mern",
      title: "MERN E-Commerce Shopping Portal",
      subtitle: "Catalog Discovery, Filtering & Persistent Cart",
      category: "mern",
      description:
        "Full-featured e-commerce storefront built on the MERN ecosystem with category filtering, dynamic cart quantity controls, persistent state, and smooth checkout flows.",
      highlights: [
        "Implemented clean cart state persistence, instant product search, and responsive product grids.",
        "Structured RESTful product & order workflows with MongoDB and Express.",
      ],
      image: "",
      previewHost: "shopping-app-r-ls.vercel.app",
      previewVariant: "ecommerce",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/Shopping_app_R_LS",
      live: "https://shopping-app-r-ls.vercel.app/",
      tags: ["React", "MongoDB", "Express", "Node.js"],
      featured: false,
    },
    {
      id: "quiz-app-react",
      title: "Interactive React Quiz Engine",
      subtitle: "Timed Questions & Real-Time Score Evaluation",
      category: "mern",
      description:
        "Interactive assessment app built with React and Next.js featuring multi-question evaluation, instant score calculation, and clean submission feedback.",
      highlights: [
        "Built stateful answer tracking and instant grading summary.",
        "Deployed cleanly on Vercel for fast client responsiveness.",
      ],
      image: "",
      previewHost: "quiz-app-with-react-ten.vercel.app",
      previewVariant: "lms",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/QuizAppWithReact",
      live: "https://quiz-app-with-react-ten.vercel.app/",
      tags: ["React", "Next.js", "State Management", "Vercel"],
      featured: false,
    },
    {
      id: "movies-hub",
      title: "Cinema & Media Discovery Hub",
      subtitle: "Live REST API Search & Genre Filtering",
      category: "mern",
      description:
        "Interactive movie discovery experience with instant keyword search, trending releases, genre filtering, and media detail views powered by external REST APIs.",
      highlights: [
        "Debounced API search with graceful empty and loading states.",
        "Responsive multi-column card layout optimized for mobile and desktop.",
      ],
      image: "",
      previewHost: "movies-app-liart-delta.vercel.app",
      previewVariant: "movies",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/moviesApp",
      live: "https://movies-app-liart-delta.vercel.app/",
      tags: ["React", "REST API", "JavaScript", "Vercel"],
      featured: false,
    },
    {
      id: "wa-ev-insight",
      title: "WA-EV Insight — Electric Vehicle Analytics",
      subtitle: "EV Adoption Data Explorer & TypeScript Dashboard",
      category: "python",
      description:
        "Data-driven electric vehicle analytics interface visualizing regional EV adoption trends, range metrics, and manufacturer breakdowns with clean interactive charts.",
      highlights: [
        "Structured typed datasets and responsive analytics cards for quick trend exploration.",
        "Built with TypeScript and Python data preprocessing.",
      ],
      image: "",
      previewHost: "github.com/Kamepalli-Lakshman-Bharath/wa-ev-insight",
      previewVariant: "analytics",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/wa-ev-insight",
      live: "",
      tags: ["TypeScript", "Python", "Data Analytics", "GitHub"],
      featured: false,
    },
  ],

  experience: [
    {
      company: "GFM NOW (Acuvera Platforms Pvt. Ltd.)",
      role: "Team Lead / Software Engineer",
      period: "Jan 2026 – Present",
      location: "Tirupati, India",
      description:
        "Owned end-to-end full-stack features from wireframes to deployment while leading sprint planning, Scrum ceremonies, peer code reviews, and system architecture decisions.",
      highlights: [
        "Owned end-to-end full-stack features from wireframes to deployment with Next.js, TypeScript, and PostgreSQL.",
        "Architected scalable REST APIs and RBAC workflows in Node.js and Express.js for multi-tenant operations.",
        "Engineered typed backend services with request validation and modular middleware for real-time integrations.",
        "Conducted peer code reviews on frontend and backend TypeScript repositories, enforcing Vitest coverage.",
      ],
      skills: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Vitest",
        "AWS",
      ],
    },
    {
      company: "SmartData Enterprises",
      role: "Associate Delivery Level 3 – Full Stack Developer",
      period: "Sep 2025 – Jan 2026",
      location: "Nagpur, India",
      description:
        "Managed end-to-end full-stack delivery from requirements to deployment for an AI-powered pre-construction floor-plan estimation platform.",
      highlights: [
        "Built project, customer, RBAC, and estimation CRUD APIs in Node.js and Express.js with optimized MongoDB queries.",
        "Integrated OCR and AI floor-plan door-detection services via asynchronous API pipelines and Python workers.",
        "Integrated Dropbox and SharePoint APIs and orchestrated background workers using BullMQ, Celery, and Redis.",
        "Built interactive floor-plan review UIs with manual bounding-box corrections and sheet-wise tables.",
      ],
      skills: [
        "Node.js",
        "Express.js",
        "MongoDB",
        "BullMQ",
        "Redis",
        "Python & OCR",
        "Angular",
      ],
    },
    {
      company: "10000Coders",
      role: "Full Stack Web Developer",
      period: "Mar 2023 – May 2025",
      location: "Hyderabad, India",
      description:
        "Owned Learning Management System (LMS) features from requirement analysis through production rollout across student and mentor workflows.",
      highlights: [
        "Built interactive student and mentor interfaces in Next.js, React.js, and TypeScript with Redux Toolkit state flows.",
        "Developed scalable REST APIs in Node.js and Express.js backed by MongoDB, PostgreSQL, and Firebase.",
        "Coordinated sprint deliverables, assigned team tasks, and conducted peer code reviews.",
        "Accelerated page load times and global static asset delivery using AWS CloudFront CDN and edge caching.",
      ],
      skills: [
        "Next.js",
        "React.js",
        "TypeScript",
        "Node.js",
        "MongoDB",
        "PostgreSQL",
        "AWS CloudFront",
      ],
    },
    {
      company: "Wipro",
      role: "Scholar Trainee",
      period: "Sep 2022 – Jan 2023",
      location: "Bengaluru, India",
      description:
        "Designed and built a full-stack flight reservation system with microservices architecture across search and booking flows.",
      highlights: [
        "Developed relational schemas and transactional booking APIs in Node.js, Express.js, and SQL databases.",
        "Built stateless flight-search APIs with strict input validation for fast filtering and seat availability lookups.",
        "Implemented modular business logic, error handling, and service integrations with peer code reviews.",
      ],
      skills: [
        "Node.js",
        "Express.js",
        "Microservices",
        "SQL",
        "REST APIs",
      ],
    },
  ],

  skillsByCategory: [
    {
      category: "Frontend & Next.js",
      items: [
        "Next.js (App Router, SSR, SSG)",
        "React.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Angular",
        "Tailwind CSS",
        "Redux Toolkit",
        "Zustand",
        "Material UI",
        "NextAuth.js",
      ],
    },
    {
      category: "Backend, MERN & Python APIs",
      items: [
        "Node.js",
        "Express.js",
        "Python",
        "FastAPI",
        "Django",
        "Django REST Framework",
        "RESTful APIs",
        "GraphQL",
        "WebSockets & Webhooks",
        "BullMQ & Celery",
        "Microservices",
      ],
    },
    {
      category: "Databases & Caching",
      items: [
        "MongoDB",
        "Mongoose",
        "PostgreSQL",
        "MySQL",
        "DynamoDB",
        "Redis",
        "Firebase",
        "Supabase",
        "Query Optimization & Indexing",
      ],
    },
    {
      category: "AWS, DevOps & Testing",
      items: [
        "AWS (ECS, ECR, EC2, ALB, S3, CloudFront, Lambda, RDS, Cognito, SES, IAM, Route 53, EventBridge)",
        "Docker",
        "Nginx",
        "CI/CD",
        "Git & GitHub",
        "Sentry",
        "Vitest",
        "Pytest",
      ],
    },
  ],

  certifications: [
    {
      title: "Machine Learning Specialization",
      skills: [
        "Machine Learning",
        "Neural Networks",
        "Decision Trees",
        "Model Evaluation",
      ],
      issuer: "DeepLearning.AI · 2026",
      description:
        "Mastery of supervised & unsupervised machine learning algorithms, neural networks, and practical model evaluation.",
      link: "https://www.coursera.org/account/accomplishments/specialization/0RS0YYKX5JES",
    },
    {
      title: "Unsupervised Learning, Recommenders & RL",
      skills: [
        "Clustering",
        "Anomaly Detection",
        "Recommender Systems",
        "Reinforcement Learning",
      ],
      issuer: "DeepLearning.AI · 2026",
      description:
        "Implemented PCA, collaborative filtering, content-based recommendation pipelines, and deep Q-learning.",
      link: "https://www.coursera.org/account/accomplishments/records/485HG00Z5VFW",
    },
    {
      title: "Supervised Machine Learning: Regression & Classification",
      skills: [
        "Linear Regression",
        "Logistic Regression",
        "Gradient Descent",
        "Feature Engineering",
      ],
      issuer: "DeepLearning.AI · 2026",
      description:
        "Predictive modeling, cost function optimization, and regularization workflows in Python.",
      link: "https://www.coursera.org/account/accomplishments/records/LERXDBMLW0RV",
    },
    {
      title: "MEN Certification (MongoDB, Express, Node.js)",
      skills: ["MongoDB", "Express.js", "Node.js", "REST APIs", "JWT"],
      issuer: "EdYoda Digital University · 2023",
      description:
        "Backend server architecture, RESTful API design, Mongoose schema modeling, and JWT authentication.",
      link: "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971024604",
    },
    {
      title: "React.js Certification",
      skills: ["React.js", "React Hooks", "Redux Toolkit", "SPA Architecture"],
      issuer: "EdYoda Digital University · 2023",
      description:
        "Component composition, custom hooks, predictable state management, and render performance.",
      link: "https://edyodalms.s3.amazonaws.com/files/certificates/Lakshman__Bharath_achivement_ReactJS_Certification_15498_Qr_code.png",
    },
    {
      title: "Responsive Web Design",
      skills: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Accessibility"],
      issuer: "freeCodeCamp · 2023",
      description:
        "Modern responsive layout systems, fluid typography, media queries, and accessible semantic markup.",
      link: "https://freecodecamp.org/certification/fcc61450d74-d103-4844-8dd8-574fac2b0b39/responsive-web-design",
    },
  ],

  education: [
    {
      degree: "B.Sc. (Mathematics, Computer Science, Electronics)",
      stream: "First Class · 70%",
      institution: "Acharya Nagarjuna University",
      university: "Acharya Nagarjuna University",
      cgpa: "7.09 CGPA (70%)",
      period: "2019 – 2022",
    },
  ],

  contact: {
    email: "lakshmanbharath.k@gmail.com",
    phone: "+91 9533894489",
    location: "Tenali, Andhra Pradesh, India",
    socials: [
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/lakshman-bharath-k-03bb9b27b/",
      },
      {
        name: "GitHub",
        url: "https://github.com/Kamepalli-Lakshman-Bharath",
      },
    ],
  },
};
