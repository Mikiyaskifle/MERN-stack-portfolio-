import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export const Experience = ({ experience }) => {
  const employmentHistory = [
    {
      id: 1,
      role: "Flutter Developer",
      company: "CNET (Red Cloud) ICT Solutions plc ",
      location: "Addis Ababa, Ethiopia",
      type: "On-site",
      date: "Feb 2026 - Present",
      description: "Internship — Flutter Developer for government innovation and technology initiatives."
    },
    {
      id: 2,
      role: "MERN Stack Engineer",
      company: "DEBO engineering",
      location: "jimma",
      type: "Remote",
      date: "jan 2026 - Present",
      description: "Freelance — Full-stack engineering for  e-commerce platform."
    },
    {
      id: 3,
      role: "Software Engineer",
      company: "Fanos Technologies",
      location: "",
      type: "",
      date: "Nov 2025 - Jan 2026",
      description: ""
    }
  ];

  const certifications = [
    {
      id: 1,
      title: "Android Developer Fundamentals",
      issuer: "Udacity",
      date: " Oct 2024",
      hasPdf: true,
      certificateLink: "https://www.udacity.com/certificate/e/2dea7fa0-91cc-11ef-ac2c-9b73edab379f"
    },
    {
      id: 2,
      title: "Master Node.js: From Beginner to Full-Stack Developer",
      issuer: "Udemy, Brighter Futures Hub",
      date: "Aug 2025",
      hasPdf: false
    },
    {
      id: 3,
      title: "Next.js Course: Build a Production-Ready Movie App",
      issuer: "Udemy",
      date: "Sept 2025",
      hasPdf: false
    },
    {
      id: 4,
      title: "Next.js With Tailwind CSS - Frontend Ecommerce Project",
      issuer: "Udemy",
      date: "Sept 2025",
      hasPdf: false
    }
  ];

  return (
    <motion.section
      id="experience"
      className="experience"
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
        Experience & Credentials
      </motion.h2>

      <div className="experience-container">
        <div className="employment-history">
          <h3>Employment history</h3>
          <div className="employment-list">
            {employmentHistory.map((item) => (
              <motion.div
                key={item.id}
                className="employment-card"
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <div className="employment-header">
                  <h4>{item.role}</h4>
                  <span className="employment-date">{item.date}</span>
                </div>
                <div className="employment-company">
                  <span className="company-name">{item.company}</span>
                  {item.location && (
                    <span className="location">{item.location}</span>
                  )}
                  {item.type && (
                    <span className="work-type">{item.type}</span>
                  )}
                </div>
                {item.description && (
                  <p className="employment-description">{item.description}</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="certifications">
          <h3>Certifications</h3>
          <div className="certifications-list">
            {certifications.map((cert) => (
              <motion.div
                key={cert.id}
                className="certification-card"
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
              >
                <h4>{cert.title}</h4>
                <p className="certification-issuer">{cert.issuer}</p>
                <div className="certification-footer">
                  <span className="certification-date">{cert.date}</span>
                  {cert.hasPdf && (
                    <a 
                      href={cert.certificateLink || "#"} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="view-pdf-btn"
                    >
                      View Certificate
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
};

