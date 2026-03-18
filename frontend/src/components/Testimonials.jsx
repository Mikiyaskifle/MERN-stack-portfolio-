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

export const Testimonials = ({ testimonials }) => {
  if (!testimonials?.length) return null;

  return (
    <motion.section
      id="testimonials"
      className="testimonials"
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
        Testimonials
      </motion.h2>

      <motion.div
        className="testimonials-grid"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        {testimonials.map((t) => (
          <motion.div
            key={t.id || `${t.name}-${t.role}`}
            className="testimonial-card"
            variants={fadeInUp}
            whileHover={{ y: -6, scale: 1.01 }}
          >
            <p className="testimonial-quote">“{t.quote}”</p>
            <div className="testimonial-person">
              <div className="testimonial-avatar">
                {(t.name || "?").slice(0, 1).toUpperCase()}
              </div>
              <div className="testimonial-meta">
                <div className="testimonial-name">{t.name}</div>
                <div className="testimonial-role">{t.role}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

