export const portfolioData = {
  profile: {
    name: "Lakshman Bharath K",
    brandName: "Lakshman.dev",
    title: "Team Lead & Full Stack Engineer",
    experienceYears: "3+ Years Experience",
    focus: "MERN Stack & Python Full Stack",
    tagline:
      "I design and engineer resilient web products, AI-driven Python backends, and modern Next.js experiences.",
    bioShort:
      "Full-Stack Software Engineer with 3+ years of production experience across the MERN Stack (MongoDB, Express, React, Next.js, Node.js) and Python Full Stack (Django, Django REST Framework, Celery, Redis). Leading engineering delivery, system architecture, and AWS cloud deployments.",
    aboutParagraphs: [
      "I'm a Full-Stack Software Engineer with 3+ years of hands-on experience specializing in the MERN Stack (MongoDB, Express.js, React, Next.js, Node.js) and Python Full Stack (Django, Django REST Framework, Celery, Redis). I focus on architecting clean, scalable web platforms, high-throughput APIs, and production cloud infrastructure.",
      "Currently serving as Team Lead / Software Engineer at GFM NOW, I guide engineering teams through system design, CI/CD automation, authentication security, and cloud-native deployments while remaining deeply hands-on with Next.js, TypeScript, and backend architecture.",
      "My work spans AI-powered pre-construction estimation systems (PDF parsing, OCR, computer vision door detection, Celery/Redis queues), real-time marketplaces with interactive mapping and Stripe payments, and high-craft creator & analytics web apps.",
      "Every project I build prioritizes developer clarity, fast perceived performance, rock-solid REST & async architectures, and thoughtful user interfaces.",
    ],
    avatarVideo: "/walking-character.mp4",
    avatarMov: "/walking-character.mov",
    resumeUrl: "/Lakshman_Bharath_Resume.pdf",
    liveUrl: "https://lakshman-bharath.vercel.app",
  },

  metrics: [
    { value: "3+", label: "Years Production Experience" },
    { value: "15+", label: "Live Deployed Web Apps" },
    { value: "2", label: "Core Stacks · MERN & Python" },
    { value: "AWS", label: "ECS, Lambda, Cognito & S3" },
  ],

  highlights: [
    {
      id: "mern-next",
      label: "Frontend & MERN",
      title: "React, Next.js & Node.js",
      detail:
        "Type-safe Next.js App Router, React 19, Express, MongoDB, Redux Toolkit, and Tailwind CSS.",
    },
    {
      id: "python-ai",
      label: "Python & AI Pipelines",
      title: "Django REST, Celery & OCR",
      detail:
        "Scalable Python APIs, Redis task queues, PostgreSQL modeling, and applied ML/OCR workflows.",
    },
    {
      id: "leadership",
      label: "Current Role",
      title: "Team Lead @ GFM NOW",
      detail:
        "Leading architecture, AWS Cognito/NextAuth security, ECS/Lambda infra, and CI/CD pipelines.",
    },
  ],

  projects: [
    {
      id: "creators-app",
      title: "Creators.app — 1:1 Bookings & Creator Hub",
      subtitle: "Creator Monetization, Call Scheduling & Custom Site Builder",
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
      id: "ai-door-estimation",
      title: "AI Pre-Construction Estimation Platform",
      subtitle: "Architectural PDF Processing, OCR & Celery/Redis Pipelines",
      category: "python",
      description:
        "AI-assisted construction estimation suite analyzing architectural floor plan PDFs. Built automated sheet-name extraction, OCR pipelines, door detection with interactive bounding-box adjustment, and async Celery/Redis workers.",
      highlights: [
        "Designed Python Django REST Framework services handling large architectural PDFs and structured estimation models.",
        "Configured Celery + Redis distributed queues for non-blocking OCR and computer-vision inference jobs.",
        "Integrated cloud CDN asset delivery, SharePoint/Dropbox ingestion, and Microsoft SSO.",
      ],
      image: "",
      previewHost: "kafen-react-app.vercel.app",
      previewVariant: "ai-cad",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/Kafen_ReactApp",
      live: "https://kafen-react-app.vercel.app/",
      tags: ["Python", "Django REST", "Celery", "Redis", "OCR & AI"],
      featured: true,
    },
    {
      id: "learning-platform",
      title: "Student Mentorship & Assessment Platform",
      subtitle: "Real-Time Education, Live Quizzes & Batch Portal",
      category: "python",
      description:
        "Multi-role mentorship platform supporting students, mentors, and admins across structured tracks, interactive quizzes, assignments, and interview prep with Firebase sync and AWS CloudFront delivery.",
      highlights: [
        "Built role-based student, mentor, and admin experiences backed by Django REST APIs.",
        "Integrated real-time quiz workflows, progress tracking, and Firebase authentication.",
        "Deployed frontend assets via AWS S3 & CloudFront CDN for low-latency global loading.",
      ],
      image: "",
      previewHost: "quiz-app-with-react-ten.vercel.app",
      previewVariant: "lms",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/QuizAppWithReact",
      live: "https://quiz-app-with-react-ten.vercel.app/",
      tags: ["React", "Python", "Django REST", "Firebase", "AWS CloudFront"],
      featured: true,
    },
    {
      id: "real-estate-platform",
      title: "Real Estate Marketplace & Admin Suite",
      subtitle: "Property Search, Interactive Maps, Cognito Auth & Stripe",
      category: "fullstack",
      description:
        "End-to-end property discovery and administration platform connecting buyers, renters, sellers, and agents with interactive mapping, saved searches, NextAuth & AWS Cognito security, and Stripe payments.",
      highlights: [
        "Architected Next.js & TypeScript web flows with AWS Cognito MFA and JWT session security.",
        "Built high-density admin analytics grids and map-based property filtering.",
        "Engineered automated dynamic SEO sitemaps via AWS Lambda & EventBridge.",
      ],
      image: "",
      previewHost: "admin-panel-react-tau.vercel.app",
      previewVariant: "realestate",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/Admin_Panel_react",
      live: "https://admin-panel-react-tau.vercel.app/",
      tags: ["Next.js", "TypeScript", "AWS Cognito", "Stripe", "Maps API"],
      featured: true,
    },
    {
      id: "10k-product-mvp",
      title: "10x Product MVP Platform",
      subtitle: "Full-Stack Cohort & Product Workspace",
      category: "mern",
      description:
        "Production web application built with React, Next.js, and Node.js delivering streamlined onboarding, responsive product showcases, and modular component architecture.",
      highlights: [
        "Designed reusable UI primitives and responsive layout systems for mobile and desktop.",
        "Connected RESTful backend endpoints with clean client-side validation and error states.",
      ],
      image: "",
      previewHost: "10k-product-mvp.vercel.app",
      previewVariant: "mvp",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/10k_product_MVP",
      live: "https://10k-product-mvp.vercel.app/",
      tags: ["Next.js", "React", "Node.js", "REST API"],
      featured: false,
    },
    {
      id: "nextjs-ui-lab",
      title: "Next.js TypeScript Architecture Lab",
      subtitle: "App Router Patterns & Performance Primitives",
      category: "fullstack",
      description:
        "Modern Next.js App Router and TypeScript starter architecture exploring custom font pipelines, server/client composition, and clean responsive design systems.",
      highlights: [
        "Built modular App Router layout shells with optimized typography and zero layout shift.",
        "Deployed with automated CI/CD previews on Vercel.",
      ],
      image: "",
      previewHost: "nextjs-woad-kappa-52.vercel.app",
      previewVariant: "nextjs",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/nextjs",
      live: "https://nextjs-woad-kappa-52.vercel.app/",
      tags: ["Next.js", "TypeScript", "App Router", "Vercel"],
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
      previewHost: "github.com/wa-ev-insight",
      previewVariant: "analytics",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/wa-ev-insight",
      live: "",
      tags: ["TypeScript", "Python", "Data Analytics", "UI"],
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
        "Leading engineering delivery through architecture planning, code reviews, and hands-on development across Next.js, TypeScript, Python APIs, and AWS cloud infrastructure.",
      highlights: [
        "Architected core product features and business logic using Next.js, React, and TypeScript following SOLID principles.",
        "Implemented authentication and security using AWS Cognito, IdP, MFA, NextAuth, and JWT strategies.",
        "Built automated SEO sitemaps using AWS Lambda & EventBridge and centralized error telemetry with Sentry.",
        "Engineered CI/CD and container deployments utilizing AWS CloudFront, S3, ECS, ECR, IAM, and Route 53.",
      ],
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "AWS (Cognito, ECS, Lambda, S3)",
        "NextAuth",
        "Sentry",
      ],
    },
    {
      company: "SmartData Enterprises",
      role: "Associate Delivery Level 3 – Full Stack Developer",
      period: "Sep 2025 – Jan 2026",
      location: "Nagpur, India",
      description:
        "Led end-to-end architecture, database design, API development, and deployment for an AI-powered pre-construction estimation platform.",
      highlights: [
        "Developed Python Django REST APIs and modern TypeScript frontend workflows with complex PostgreSQL models.",
        "Engineered AI pipelines for architectural drawings: sheet-name detection, PDF extraction, OCR, and door detection with bounding-box editors.",
        "Configured scalable async job queues using Celery and Redis alongside Cloud CDN delivery and Microsoft SSO.",
      ],
      skills: [
        "Python",
        "Django REST Framework",
        "Celery",
        "Redis",
        "OCR & AI",
        "PostgreSQL",
      ],
    },
    {
      company: "10000Coders",
      role: "Full Stack Web Developer",
      period: "Mar 2023 – May 2025",
      location: "Hyderabad, India",
      description:
        "Developed high-performance web applications using React, Next.js, Node.js, and Django REST Framework while establishing reusable component standards.",
      highlights: [
        "Built responsive applications with Next.js and React, integrating Firebase real-time sync and Redux Toolkit state.",
        "Created clean RESTful APIs with Django REST Framework and Node.js/Express.",
        "Optimized frontend bundles and accelerated static asset delivery via AWS CloudFront CDN.",
      ],
      skills: [
        "React",
        "Next.js",
        "Python",
        "Django REST",
        "Node.js",
        "Redux Toolkit",
      ],
    },
    {
      company: "Wipro",
      role: "Scholar Trainee",
      period: "Sep 2022 – Jan 2023",
      location: "Bengaluru, India",
      description:
        "Built software engineering fundamentals across full-stack architecture, relational database design, and microservice communication patterns.",
      highlights: [
        "Gained practical experience in software architecture, SQL database modeling, and RESTful service design.",
        "Applied microservices communication fundamentals and delivered an end-to-end training capstone.",
      ],
      skills: [
        "Software Engineering",
        "REST APIs",
        "SQL",
        "Microservices",
        "System Design",
      ],
    },
  ],

  skillsByCategory: [
    {
      category: "MERN & Modern Frontend",
      items: [
        "React.js",
        "Next.js (App Router)",
        "Node.js",
        "Express.js",
        "MongoDB",
        "TypeScript",
        "JavaScript (ES6+)",
        "Redux Toolkit",
        "Zustand",
        "Tailwind CSS",
      ],
    },
    {
      category: "Python Full Stack & AI",
      items: [
        "Python",
        "Django",
        "Django REST Framework",
        "Celery",
        "Redis",
        "OCR & PDF Pipelines",
        "Machine Learning",
        "REST APIs",
        "Microservices",
      ],
    },
    {
      category: "Databases & Storage",
      items: [
        "MongoDB",
        "Mongoose",
        "PostgreSQL",
        "MySQL",
        "Firebase",
        "Supabase",
      ],
    },
    {
      category: "Cloud, DevOps & Auth",
      items: [
        "AWS (ECS, Lambda, Cognito, S3, CloudFront, EC2, IAM, Route 53)",
        "Docker",
        "Vercel",
        "Git & GitHub Actions",
        "NextAuth & JWT",
        "Sentry & Stripe",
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
