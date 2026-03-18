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

export const Hero = ({ apiBaseUrl = "http://localhost:5000" }) => {
  return (
    <motion.section
      id="home"
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
    >
      <div className="hero-container">
        <motion.div
          className="hero-content"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div className="open-to-work-badge" variants={fadeInUp}>
            <span>• 4th Year Software Engineering Student - Open to Opportunities</span>
          </motion.div>

          <motion.div
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img
              src={`${apiBaseUrl}/public/profile.jpg`}
              alt="Profile"
              className="hero-photo"
              onError={(e) => {
                e.currentTarget.src = "/profile.jpg";
              }}
            />
          </motion.div>

          <motion.h1 className="hero-greeting" variants={fadeInUp}>
            Hi, I'm <span className="hero-name">Mikiyas Kifle</span>
          </motion.h1>

          <motion.h2 className="hero-title" variants={fadeInUp}>
            Software Engineering Student | Flutter Developer | Full-Stack Developer
          </motion.h2>

          <motion.p className="hero-location" variants={fadeInUp}>
            Flutter - React - Node.js - MongoDB - Express.js - JavaScript - TypeScript
          </motion.p>

          <motion.div className="hero-buttons" variants={staggerContainer}>
            <motion.button
              className="hero-button primary"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  contactSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Get in Touch
            </motion.button>
            <motion.button
              className="hero-button secondary"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const projectsSection = document.getElementById('projects');
                if (projectsSection) {
                  projectsSection.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              View Projects
            </motion.button>
            <motion.button
              className="hero-button secondary"
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                // Create CV download link or open CV file
                window.open('/resume.pdf', '_blank');
              }}
            >
              View CV
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
};
