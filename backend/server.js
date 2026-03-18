const express = require("express");
const cors = require("cors");

const app = express();
const START_PORT = Number(process.env.PORT || 5000);

app.use(cors());
app.use(express.json());
// Serve static files like images from backend/public
app.use("/public", express.static("public"));

const profile = {
  name: "PedroTech",
  title: "Creative Developer & Designer",
  about: {
    heading: "About Me",
    description:
      "I’m a creative developer who loves building modern, animated interfaces and full‑stack web apps. I focus on clean UI, smooth UX, and performant code that feels great to use.",
    highlights: [
      "3+ years of experience with modern JavaScript and TypeScript",
      "Specialized in React, Next.js, and animation-heavy frontends",
      "Comfortable building REST APIs with Node.js and Express"
    ]
  },
  socials: [
    {
      id: "github",
      label: "GitHub",
      iconClass: "fab fa-github",
      url: "https://github.com/your-username"
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      iconClass: "fab fa-linkedin",
      url: "https://linkedin.com/in/your-username"
    },
    {
      id: "twitter",
      label: "Twitter",
      iconClass: "fab fa-twitter",
      url: "https://twitter.com/your-username"
    }
  ],
  projects: [
    {
      id: "ai-saas",
      title: "AI SaaS Platform",
      description:
        "A modern SaaS platform built with Next.js and OpenAI integration, featuring real-time AI-powered content generation and analytics.",
      image: "/projects/ai-saas.png",
      tech: ["Next.js", "OpenAI", "TailwindCSS"],
      githubUrl: "https://github.com/your-username/ai-saas-platform",
      demoUrl: "https://your-demo-link.com"
    },
    {
      id: "social-dashboard",
      title: "Social Media Dashboard",
      description:
        "A comprehensive social media management dashboard with analytics, scheduling, and engagement tracking features.",
      image: "/projects/social-media.png",
      tech: ["React", "Node.js", "MongoDB"],
      githubUrl: "https://github.com/your-username/social-media-dashboard",
      demoUrl: "https://your-demo-link.com"
    },
    {
      id: "timer",
      title: "Productivity Timer",
      description:
        "A sleek productivity timer application with customizable work sessions, statistics tracking, and dark mode support.",
      image: "/projects/stopwatch.png",
      tech: ["React", "TypeScript", "TailwindCSS"],
      githubUrl: "https://github.com/Mikiyaskifle/CarwashingAndParking_using_java",
      demoUrl: "https://your-demo-link.com"
    }
  ],
  experience: [
    {
      id: "exp-1",
      role: "Full-Stack Developer",
      company: "Freelance / Personal Projects",
      date: "2023 - Present",
      description:
        "Building web and mobile applications with modern UI, APIs, and databases.",
      points: [
        "Built responsive React apps with animations and clean UX",
        "Designed REST APIs using Node.js and Express",
        "Developed mobile apps with Flutter and Android (Java/Kotlin)"
      ]
    }
  ],
  testimonials: [
    {
      id: "t-1",
      name: "Client Name",
      role: "Founder, Startup",
      quote:
        "Great communication and excellent delivery. The project was completed on time with a polished UI."
    },
    {
      id: "t-2",
      name: "Team Member",
      role: "Project Manager",
      quote:
        "Very reliable and proactive. Strong problem-solving skills and attention to detail."
    }
  ],
  skills: {
    frontend: [
      { name: "HTML/CSS", level: 95 },
      { name: "JavaScript", level: 90 },
      { name: "React", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Next.js", level: 80 },
      { name: "Vue.js", level:50},
    ],
    backend: [
      { name: "Node.js", level: 80 },
      { name: "Express", level: 75 },
      { name: "MongoDB", level: 70 },
      { name: "PostgreSQL", level: 65 },
      { name: "GraphQL", level: 60 },
      {name:"mysql",level:90},
      {name:"php",level:80},
      {name:"java (Spring)",level:80}
    ],
    mobile: [
      { name: "Flutter", level: 85 },
      { name: "Dart", level: 80 },
      { name: "Java (Android)", level: 80 },
      { name: "Kotlin", level: 75 }
    ],
    tools: [
      { name: "Git / GitHub", level: 90 },
      { name: "VS Code", level: 95 },
      { name: "IntelliJ IDEA", level: 85 },
      { name: "Android Studio", level: 80 }
    ]
  }
};

app.get("/api/profile", (req, res) => {
  res.json(profile);
});

app.get("/", (req, res) => {
  res.send("Portfolio backend is running");
});

const startServer = (port, remainingTries = 5) => {
  const server = app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
  });

  server.on("error", (err) => {
    if (err && err.code === "EADDRINUSE" && remainingTries > 0) {
      const nextPort = port + 1;
      console.warn(
        `Port ${port} is in use, trying port ${nextPort} instead...`
      );
      server.close();
      startServer(nextPort, remainingTries - 1);
      return;
    }

    console.error("Failed to start server:", err);
    process.exit(1);
  });
};

startServer(START_PORT);

