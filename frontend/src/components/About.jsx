import React from "react";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export const About = () => {
  return (
    <motion.section
      id="about"
      className="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="about-container">
        <div className="about-main-content">
          <motion.div
            className="about-intro"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <img src="/profile.jpg" alt="Mikiyas" className="profile-image" />
            <h2>
              Meet <span>Mikiyas</span>
            </h2>
            <p className="tagline">
              I'm a 4th Year Software Engineering student and Full Stack Developer with experience in Flutter mobile development, MERN stack, Android (Java), and Machine Learning.
            </p>
            <p className="description">
              Passionate about innovation and continuous learning, I focus on developing user-friendly applications, intelligent systems, and modern software solutions that solve real problems. I enjoy building scalable web and mobile applications and transforming ideas into real-world digital solutions.
            </p>
            <p className="availability">
              Always eager to collaborate on projects and explore new technologies in mobile development, full-stack systems, and AI-driven applications.
            </p>
          </motion.div>
        </div>

        <div className="about-sidebar">
          <motion.div
            className="info-card"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3>Location & Availability</h3>
            <p>Addis Ababa, Ethiopia · Open to opportunities</p>
            <p className="subtext">Software Engineering Student & Full Stack Developer</p>
          </motion.div>

          <motion.div
            className="info-card"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h3>Languages</h3>
            <p>English — Fluent · Amharic — Native</p>
          </motion.div>

          <motion.div
            className="info-card"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3>Education</h3>
            <p>University — Software Engineering</p>
            <p className="subtext">4th Year Student · Flutter, MERN Stack, Android</p>
          </motion.div>

          <motion.div
            className="info-card"
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            <h3>Connect</h3>
            <p>Let's collaborate on your next project</p>
            <button className="download-cv-btn" onClick={() => window.open('/resume.pdf', '_blank')}>
              <FaDownload /> Download CV
            </button>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

