import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export const Projects = ({ projects: projectsProp }) => {
  const defaultProjects = [
    {
      id: "ai-saas",
      title: "AI SaaS Platform",
      description:
        "A modern SaaS platform built with Next.js and OpenAI integration, featuring real-time AI-powered content generation and analytics.",
      image: "/projects/ai-saas.png",
      tech: ["Next.js", "OpenAI", "TailwindCSS"],
      githubUrl: "https://github.com/your-username/ai-saas-platform",
    },
    {
      id: "social-dashboard",
      title: "Social Media Dashboard",
      description:
        "A comprehensive social media management dashboard with analytics, scheduling, and engagement tracking features.",
      image: "/projects/social-media.png",
      tech: ["React", "Node.js", "MongoDB"],
      githubUrl: "https://github.com/your-username/social-media-dashboard",
    },
    {
      id: "timer",
      title: "Productivity Timer",
      description:
        "A sleek productivity timer application with customizable work sessions, statistics tracking, and dark mode support.",
      image: "/projects/stopwatch.png",
      tech: ["React", "TypeScript", "TailwindCSS"],
      githubUrl: "https://github.com/your-username/productivity-timer",
    },
  ];

  const projects = projectsProp?.length ? projectsProp : defaultProjects;

  return (
    <motion.section
      id="projects"
      className="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>
      <motion.div
        className="project-grid"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        {projects.map((project) => (
          <motion.div
            key={project.id || project.title}
            className="project-card"
            variants={fadeInUp}
            whileHover={{ y: -10, transition: { duration: 0.2 } }}
          >
            <motion.div
              className="project-image"
              style={{ backgroundImage: `url('${project.image}')` }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            />
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            {project.tech?.length > 0 && (
              <div className="project-tech">
                {project.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            )}

            <div className="project-links">
              {project.githubUrl ? (
                <a
                  className="project-link"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-github" /> GitHub
                </a>
              ) : (
                <span className="project-link disabled" aria-disabled="true">
                  <i className="fab fa-github" /> GitHub
                </span>
              )}

              {project.demoUrl && (
                <a
                  className="project-link secondary"
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fas fa-arrow-up-right-from-square" /> Live
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};
