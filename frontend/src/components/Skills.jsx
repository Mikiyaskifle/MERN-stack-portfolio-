import React, { useState } from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const tabs = ["All", "Frontend", "Backend", "Mobile", "Tools"];

export const Skills = ({ skills }) => {
  const [activeTab, setActiveTab] = useState("All");

  // If no skills data provided, don't render the section
  if (!skills) return null;

  const getSkillsForTab = () => {
    switch (activeTab) {
      case "Frontend":
        return skills.frontend || [];
      case "Backend":
        return skills.backend || [];
      case "Mobile":
        return skills.mobile || [];
      case "Tools":
        return skills.tools || [];
      default:
        return [
          ...(skills.frontend || []),
          ...(skills.backend || []),
          ...(skills.mobile || []),
          ...(skills.tools || []),
        ];
    }
  };

  const displayedSkills = getSkillsForTab();

  return (
    <motion.section
      id="skills"
      className="skills"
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
        My Skills
      </motion.h2>

      <div className="skills-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`skills-tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <motion.div
        className="skills-grid"
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        {displayedSkills.map((skill, index) => (
          <motion.div
            key={`${skill.name}-${index}`}
            className="skill-card"
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-level">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div
                className="skill-bar-fill"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

