import {
  Brain,
  Briefcase,
  Cloud,
  Code2,
  Database,
  Github,
  Globe,
  Linkedin,
  Mail,
  Shield,
  Terminal,
} from "lucide-react";

export const site = {
  name: "Abhishek Chandgude",
  role: "Frontend Developer / Full Stack Developer",
  tagline: "Modern UI. Fast apps. Clean code.",
  location: "Thane, India",
  email: "abhichandgude75@gmail.com",
  phone: "+91 84594 24130",
  resumeUrl: "/resume.pdf", // put your PDF at /public/resume.pdf
  socials: [
    {
      label: "Email",
      href: "mailto:abhichandgude75@gmail.com",
      Icon: Mail,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abhishek-chandgude-3b6a38297/",
      Icon: Linkedin,
    },
    {
      label: "GitHub",
      href: "", // set to your GitHub profile URL
      Icon: Github,
    },
    {
      label: "Naukri",
      href: "", // set to your Naukri profile URL
      Icon: Globe,
    },
  ],
  summary:
    "Frontend Developer with strong expertise in React.js, JavaScript, and RESTful APIs. Skilled in building responsive and high-performance web applications. Experience in secure coding practices, authentication, and API integration. Passionate about building scalable and clean UI applications.",
  objective:
    "To join a product-focused team where I can build high-quality interfaces, integrate APIs securely, and continuously improve performance, accessibility, and user experience.",

  skills: {
    groups: [
      {
        title: "Frontend",
        Icon: Code2,
        items: [
          "HTML",
          "CSS",
          "JavaScript",
          "React.js",
          "Next.js",
          "Tailwind CSS",
          "Bootstrap",
        ],
      },
      {
        title: "Backend",
        Icon: Briefcase,
        items: ["Node.js", "Java", "Spring Boot", "REST APIs"],
      },
      {
        title: "Database",
        Icon: Database,
        items: ["MySQL"],
      },
      {
        title: "Cloud & Tools",
        Icon: Cloud,
        items: ["GitHub", "AWS Lambda"],
      },
      {
        title: "Security & Systems",
        Icon: Shield,
        items: [
          "Secure Coding",
          "OWASP Top 10 vulnerabilities",
          "Auth (Basics)",
          "API Security (Basics)",
          "API Security",
          "Data Protection",
          "Encryption Basics",
          "Error Handling",
          "Secure Deployment",
          "CI/CD Security",
          "VPN Concepts",
          "Nmap",
          "Basic Linux Commands",
          "DNS",
          "Networking (TCP/IP, HTTP/HTTPS)",
        ],
      },
      {
        title: "Workflow",
        Icon: Terminal,
        items: [
          "Reusable components",
          "Responsive UI",
          "Performance mindset",
          "Clean code structure",
          "Code reviews",
          "Debugging and troubleshooting",
          "Version control with Git",
          "Agile collaboration",
          "Testing mindset",
        ],
      },
      {
        title: "AI Tools",
        Icon: Brain,
        items: [
          "ChatGPT",
          "GitHub Copilot",
          "Google Gemini",
          // 'Perplexity',
          "Claude",
          "Cursor",
          "Antigravity",
        ],
      },
    ],
  },

  experience: [
    {
      title: "Software Developer",
      company: "AINXT Technovision",
      period: "Jul 2025 — Present",
      bullets: [
        "Developed responsive and high-performance web interfaces.",
        "Worked on cloud-based deployment workflows.",
        "Built customer and admin dashboards with clean UI patterns.",
      ],
    },
    {
      title: "Software Developer Intern",
      company: "AINXT Technovision",
      period: "3 Months",
      bullets: [
        "Contributed to feature delivery and bug fixing on web products.",
        "Worked closely with senior developers and followed best practices.",
      ],
    },
  ],

  education: [
    {
      degree:
        "Bachelor of Technology (B.Tech) in Computer Science and Engineering",
      institute: "Sandip University",
      scoreLabel: "CGPA",
      completed: "Graduation Year: 2025",
    },
    {
      degree: "Diploma in Computer Engineering",
      institute: "Gautam Polytechnic Institute, Kolpewadi",
      scoreLabel: "Percentage",
      completed: "Completed: July 2022",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institute: "Marutirav Dagdugi Tidke Patil Vidyalay, Chas (Nali)",
      scoreLabel: "Percentage",
      completed: "Completed: 2018",
    },
  ],

  projects: [
    {
      title: "Enterprise Customer & Admin Dashboard Ecosystem",
      description:
        "A multi-module system for customers and admins featuring profile management, admin configuration, and dashboard UI.",
      stack: ["Next.js", "Tailwind CSS", "REST APIs"],
      github: "", // set to your project repo URL
      live: "", // set to your live demo URL
      highlights: [
        "Role-based dashboards for customers and admins",
        "Clean, responsive UI with scalable components",
        "API-driven data flows with secure practices",
      ],
    },
  ],

  whatICanDo: [
    {
      title: "Build responsive UI",
      detail: "Mobile-first layouts that look great on any device.",
      imageUrl:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80",
      infoUrl:
        "https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design",
    },
    {
      title: "API integration",
      detail: "Integrate REST APIs cleanly with good error handling.",
      imageUrl:
        "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?auto=format&fit=crop&w=1200&q=80",
      infoUrl: "https://owasp.org/www-project-api-security/",
    },
    {
      title: "Convert design to code",
      detail: "Pixel-aware UI implementation from Figma to React.",
      imageUrl:
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1200&q=80",
      infoUrl: "https://www.figma.com/best-practices/",
    },
    {
      title: "Performance optimization",
      detail: "Reduce re-renders, optimize loading, improve UX.",
      imageUrl:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
      infoUrl: "https://web.dev/explore/fast",
    },
  ],

  github: {
    username: "",
  },
};
