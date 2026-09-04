export const portfolioData = {
  profile: {
    name: "Lakshman Bharath K",
    title: "Full Stack Developer",
    experienceYears: "3+ Years Experience",
    focus: "Python Full Stack & MERN Stack",
    tagline:
      "I build scalable web applications, robust Python & MERN architectures, and production cloud systems.",
    bioShort:
      "Full-Stack Software Engineer with 3+ years of hands-on experience designing and delivering scalable web platforms using Python (Django / DRF) and MERN (React, Next.js, Node.js, Express, MongoDB). Currently leading a development team across architecture, development, and cloud deployments.",
    aboutParagraphs: [
      "I'm a Full-Stack Software Engineer with 3+ years of experience specializing in the Python Full Stack (Django, Django REST Framework) and MERN Stack (React, Next.js, Node.js, Express, MongoDB). I focus on architecting scalable applications, high-throughput APIs, and production-grade cloud infrastructure.",
      "Currently serving as Team Lead / Software Engineer at GFM NOW, I guide development teams through application architecture, CI/CD pipelines, and security best practices while remaining actively hands-on with feature development, code reviews, and performance engineering.",
      "My background covers building AI-driven solutions (OCR, computer vision estimation workflows, Celery/Redis background task queues), real estate marketplaces, cloud deployments on AWS (ECS, Lambda, CloudFront, S3, Cognito), and real-time platforms with state-of-the-art frontend and backend engineering.",
      "While my early foundation included enterprise software with C# and .NET at Wipro, my core focus and daily engineering dedication are strictly centered on modern Python Full Stack, MERN, and cloud-native architectures.",
    ],
    avatarVideo: "/walking-character.mp4",
    avatarMov: "/walking-character.mov",
    resumeUrl: "/Lakshman_Bharath_Resume.pdf",
  },

  highlights: [
    {
      id: "focus",
      label: "Specialization",
      title: "Python Full Stack & MERN",
      detail:
        "Django REST Framework, Python, React, Next.js, Node.js, Express, MongoDB, and PostgreSQL.",
    },
    {
      id: "leadership",
      label: "Current Role",
      title: "Team Lead @ GFM NOW",
      detail:
        "Leading architecture, AWS cloud deployments, authentication (Cognito/NextAuth), and CI/CD pipelines.",
    },
    {
      id: "ai-cloud",
      label: "Cloud & AI Systems",
      title: "AWS, Celery/Redis & ML",
      detail:
        "DeepLearning.AI certified, asynchronous worker queues, AI workflows, and S3/CloudFront CDN delivery.",
    },
  ],

  projects: [
    {
      id: "real-estate",
      title: "Real Estate Marketplace & Property Platform",
      subtitle: "Full-Scale Property Search, Maps & Lead Management",
      description:
        "Delivered an end-to-end real estate marketplace connecting buyers, renters, sellers, and agents with interactive MapLibre/Google Maps, saved searches, rental workflows, NextAuth & AWS Cognito role-based access, and Stripe integration.",
      image: "/Project-1.png",
      github: "https://github.com/Kamepalli-Lakshman-Bharath",
      live: "https://admin-panel-react-tau.vercel.app/",
      tags: [
        "Next.js",
        "React",
        "AWS Cognito",
        "Stripe",
        "Maps API",
        "REST APIs",
      ],
      featured: true,
    },
    {
      id: "ai-door-estimation",
      title: "AI-Powered Pre-Construction Estimation Platform",
      subtitle: "Architectural Drawing Processing & AI Detection",
      description:
        "AI-powered construction estimation system analyzing architectural floor plan PDFs. Built sheet-name detection, PDF data extraction, OCR, door detection with manual bounding-box adjustments, and Celery/Redis background job processing.",
      image: "/Project-2.png",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/Kafen_ReactApp",
      live: "https://kafen-react-app.vercel.app/",
      tags: [
        "Python",
        "Django REST",
        "Celery",
        "Redis",
        "OCR & AI",
        "Cloud CDN",
      ],
      featured: true,
    },
    {
      id: "learning-platform",
      title: "Student Learning, Mentorship & Management System",
      subtitle: "Real-Time Education & Batch Management Platform",
      description:
        "Full-featured mentorship platform supporting students, mentors, and administrators across courses, quizzes, assignments, and interview prep. Implemented Firebase auth, role-based controls, and deployed on AWS EC2, S3, and CloudFront.",
      image: "/Project-4.png",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/QuizAppWithReact",
      live: "https://quiz-app-with-react-ten.vercel.app/",
      tags: ["React", "Django REST", "Firebase", "AWS EC2", "CloudFront"],
      featured: true,
    },
    {
      id: "admin-panel",
      title: "Enterprise Admin & Analytics Portal",
      subtitle: "High-Density Data Grid & Role Management",
      description:
        "A comprehensive administration dashboard engineered with React and Next.js, featuring dynamic analytics visualizations, user management grids, and role-based workflows.",
      image: "/Project-1.png",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/Admin_Panel_react",
      live: "https://admin-panel-react-tau.vercel.app/",
      tags: ["React", "Dashboard", "Analytics", "Vercel"],
      featured: false,
    },
    {
      id: "shopping-app",
      title: "E-Commerce Shopping Portal",
      subtitle: "Full Shopping Experience with Cart State Persistence",
      description:
        "A dynamic storefront featuring catalog browsing, category filtering, cart state management, and localized storage persistence.",
      image: "/Project-3.png",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/Shopping_app_R_LS",
      live: "https://shopping-app-r-ls.vercel.app/",
      tags: ["React", "State Management", "E-Commerce", "Vercel"],
      featured: false,
    },
    {
      id: "movies-app",
      title: "Cinema & Media Streaming Hub",
      subtitle: "REST API Driven Entertainment Discovery",
      description:
        "Movie exploration application providing instant search, genre filtering, trending releases, and media details via external REST APIs.",
      image: "/Project-5.png",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/moviesApp",
      live: "https://movies-app-liart-delta.vercel.app/",
      tags: ["React", "REST API", "Streaming", "Vercel"],
      featured: false,
    },
    {
      id: "ipl-app",
      title: "IPL Tournament Analytics Tracker",
      subtitle: "Sports Stats & Live Score Dashboard",
      description:
        "Interactive cricket tournament dashboard tracking franchise standings, head-to-head records, match schedules, and player stats.",
      image: "/Project-6.png",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/IPLAPP_React",
      live: "https://heroic-moxie-049eb4.netlify.app/",
      tags: ["React", "Sports Stats", "Netlify"],
      featured: false,
    },
    {
      id: "modular-arch",
      title: "Modular Component Architecture",
      subtitle: "Reusable UI Systems & Clean Code",
      description:
        "Implementation of clean component structuring, prop drilling prevention, and modern responsive layout paradigms in React.",
      image: "/Project-7.png",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/React-Assignment2",
      live: "https://react-assignment2-sigma.vercel.app/",
      tags: ["React", "Architecture", "Vercel"],
      featured: false,
    },
    {
      id: "vegan-store",
      title: "Vegan & Sustainable Living Store",
      subtitle: "Organic Goods Showcase",
      description:
        "Clean, responsive product showcase highlighting organic and cruelty-free lifestyle essentials with intuitive category filtering.",
      image: "/Project-8.png",
      github: "https://github.com/Kamepalli-Lakshman-Bharath/vegan-store",
      live: "https://kamepalli-lakshman-bharath.github.io/vegan-store/",
      tags: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
      featured: false,
    },
  ],

  experience: [
    {
      company: "GFM NOW (A Brand of Acuvera Platforms Private Limited)",
      role: "Team Lead / Software Engineer",
      period: "Jan 2026 – Present",
      location: "Tirupati, India",
      description:
        "Leading the development team through architecture planning, Scrum meetings, code reviews, and hands-on feature delivery. Architecting cloud deployments and security across AWS and modern web stacks.",
      highlights: [
        "Architected core product features and business logic using Next.js, React, and TypeScript following SOLID principles.",
        "Implemented authentication and security using AWS Cognito, IdP, MFA, NextAuth, and JWT-based strategies.",
        "Built SEO infrastructure with dynamic sitemaps using AWS Lambda and EventBridge; created reusable logging frameworks using Sentry.",
        "Engineered CI/CD and deployment architectures utilizing AWS CloudFront, S3, ECS, ECR, IAM, and Route 53.",
      ],
      skills: [
        "Next.js",
        "React",
        "TypeScript",
        "AWS (Cognito, ECS, Lambda, S3)",
        "NextAuth",
        "Sentry",
        "System Design",
      ],
    },
    {
      company: "SmartData Enterprises",
      role: "Associate Delivery Level 3 – Full Stack Developer",
      period: "Sep 2025 – Jan 2026",
      location: "Nagpur, India",
      description:
        "Led project end-to-end: system architecture, database design, user workflows, API development, and deployments for an AI-based pre-construction estimation platform.",
      highlights: [
        "Developed Python Django REST APIs and Angular frontend, implementing business logic, complex database models, and external integrations.",
        "Engineered AI workflows for floor-plan drawings: sheet-name detection, PDF data extraction, OCR, and AI-based door detection with manual bounding-box corrections.",
        "Configured scalable background processing using Celery and Redis with CDN delivery, Dropbox/SharePoint uploads, and Microsoft SSO.",
      ],
      skills: [
        "Python",
        "Django REST Framework",
        "Angular",
        "Celery",
        "Redis",
        "OCR & AI",
        "PostgreSQL",
        "Cloud CDN",
      ],
    },
    {
      company: "10000Coders",
      role: "Full Stack Web Developer",
      period: "Mar 2023 – May 2025",
      location: "Hyderabad, India",
      description:
        "Developed high-performance web applications using React, Next.js, and Django REST Framework. Established reusable component standards and led code reviews.",
      highlights: [
        "Built responsive applications using Next.js and React, integrating Firebase for real-time synchronization and Redux Toolkit for state management.",
        "Created scalable RESTful APIs with Django REST Framework adhering to clean architecture principles.",
        "Optimized frontend bundle sizes and accelerated asset delivery via AWS CloudFront CDN.",
      ],
      skills: [
        "React",
        "Next.js",
        "Python",
        "Django REST",
        "Firebase",
        "Redux Toolkit",
        "CloudFront CDN",
      ],
    },
    {
      company: "Wipro",
      role: "Scholar Trainee",
      period: "Sep 2022 – Jan 2023",
      location: "Bengaluru, India",
      description:
        "Built engineering foundation working across frontend, backend, database design, and microservice fundamentals. Successfully delivered an end-to-end capstone project.",
      highlights: [
        "Gained practical experience with software architecture, database management (SQL Server), and RESTful services.",
        "Learned fundamentals of microservices architecture and inter-service communication.",
        "Achieved high training milestone scores and completed comprehensive capstone.",
      ],
      skills: [
        "Software Engineering",
        "Microservices",
        "REST APIs",
        "SQL Server",
        ".NET/C# (Foundational)",
      ],
    },
  ],

  skillsByCategory: [
    {
      category: "Python & Backend Frameworks",
      items: [
        "Python",
        "Django",
        "Django REST Framework",
        "Node.js",
        "Express.js",
        "Celery",
        "Redis",
        "REST APIs",
        "Microservices",
      ],
    },
    {
      category: "Frontend & MERN Stack",
      items: [
        "React.js",
        "Next.js",
        "JavaScript (ES6+)",
        "TypeScript",
        "Angular",
        "Redux Toolkit",
        "Zustand",
        "Tailwind CSS",
        "HTML5 & CSS3",
      ],
    },
    {
      category: "Databases & Storage",
      items: [
        "PostgreSQL",
        "MongoDB",
        "MySQL",
        "Firebase",
        "Supabase",
        "Mongoose",
      ],
    },
    {
      category: "Cloud, DevOps & Security",
      items: [
        "AWS (S3, CloudFront, EC2, Lambda, ECS, ECR, Cognito, IAM, Route 53, EventBridge)",
        "Docker",
        "Git & GitHub",
        "NextAuth",
        "Sentry",
        "Stripe",
      ],
    },
    {
      category: "Core Engineering Concepts",
      items: [
        "Object-Oriented Programming (OOP)",
        "System Design",
        "Data Structures & Algorithms",
        "API Design",
        "Performance Optimization",
        "Authentication & MFA",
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
      issuer: "DeepLearning.AI (2026)",
      description:
        "Mastery of fundamental ML algorithms, practical machine learning concepts, and supervised/unsupervised model training.",
      link: "https://www.coursera.org/account/accomplishments/specialization/0RS0YYKX5JES",
    },
    {
      title: "Unsupervised Learning, Recommenders, Reinforcement Learning",
      skills: [
        "Clustering",
        "Anomaly Detection",
        "Recommender Systems",
        "Reinforcement Learning",
      ],
      issuer: "DeepLearning.AI (2026)",
      description:
        "Advanced algorithms covering PCA, collaborative filtering, content-based recommendations, and deep Q-learning.",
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
      issuer: "DeepLearning.AI (2026)",
      description:
        "In-depth implementation of predictive modeling, loss function optimization, and regularization techniques.",
      link: "https://www.coursera.org/account/accomplishments/records/LERXDBMLW0RV",
    },
    {
      title: "AI Tools Workshop",
      skills: ["Generative AI", "AI Productivity", "Prompt Engineering"],
      issuer: "Be10x (2026)",
      description:
        "Applied generative AI workflows and modern AI tooling for accelerated software development.",
      link: "https://www.coursera.org/account/accomplishments/records/TY0NP901VTJ4",
    },
    {
      title: "MEN Certification (MongoDB, Express, Node.js)",
      skills: ["MongoDB", "Express.js", "Node.js", "REST APIs", "JWT"],
      issuer: "EdYoda Digital University (2023)",
      description:
        "Demonstrated expertise in backend server architecture, RESTful API design, schema modeling with Mongoose, and authentication mechanisms.",
      link: "https://certx.in/certificate/0270772f-3809-4400-b29b-1e1c61cd09971024604",
    },
    {
      title: "React.js Certification",
      skills: ["React.js", "React Hooks", "Redux Toolkit", "SPA Architecture"],
      issuer: "EdYoda Digital University (2023)",
      description:
        "Certified proficiency in component composition, custom hook abstractions, dynamic state management, and optimized render lifecycles.",
      link: "https://edyodalms.s3.amazonaws.com/files/certificates/Lakshman__Bharath_achivement_Job_Focussed_Professional_Communication_Certification_16685_Qr_code.png",
    },
    {
      title: "Responsive Web Design",
      skills: ["HTML5", "CSS3", "Flexbox", "CSS Grid", "Responsive Design"],
      issuer: "freeCodeCamp (2023)",
      description:
        "Complete certification covering modern responsive design patterns, media queries, and accessible web standards.",
      link: "https://freecodecamp.org/certification/fcc61450d74-d103-4844-8dd8-574fac2b0b39/responsive-web-design",
    },
    {
      title: "Job-Focused Professional Communication",
      skills: [
        "Technical Communication",
        "Team Collaboration",
        "Workplace Leadership",
      ],
      issuer: "EdYoda Digital University (2023)",
      description:
        "Training in high-clarity technical articulation, cross-functional collaboration, and professional stakeholder engagement.",
      link: "https://edyodalms.s3.amazonaws.com/files/certificates/Lakshman__Bharath_achivement_Node_Express_Mongo_Certification_16292_Qr_code_.png",
    },
    {
      title: "Web Dev Fundamentals Certification",
      skills: ["HTML", "CSS", "JavaScript", "Web Development"],
      issuer: "EdYoda Digital University (2023)",
      description:
        "Foundation-level certification covering core web development concepts and technologies.",
      link: "https://edyodalms.s3.amazonaws.com/files/certificates/Lakshman__Bharath_achivement_ReactJS_Certification_15498_Qr_code_.png",
    },
    {
      title: "Job Focussed Professional Certification",
      skills: ["Professional Skills", "Communication", "Workplace Skills"],
      issuer: "EdYoda Digital University (2023)",
      description:
        "Professional certification focused on workplace readiness and career-oriented skills.",
      link: "https://edyodalms.s3.amazonaws.com/files/certificates/Kamepalli_Lakshman_Bharath_achivement_Web_Dev_Fundamentals_Certification_12056_Qr_code_.png",
    },
  ],

  education: [
    {
      degree: "B.Sc. (Mathematics, Computer Science, Electronics)",
      stream: "Achieved 70%",
      institution: "Acharya Nagarjuna University",
      university: "Acharya Nagarjuna University",
      cgpa: "70% (7.09 CGPA)",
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
        icon: "/linkedin-svgrepo-com.svg",
      },
      {
        name: "GitHub",
        url: "https://github.com/Kamepalli-Lakshman-Bharath",
        icon: "/github-svgrepo-com.svg",
      },
    ],
  },
};
