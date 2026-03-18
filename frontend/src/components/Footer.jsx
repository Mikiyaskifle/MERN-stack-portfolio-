import { motion } from "framer-motion";

export const Footer = ({ socials, name }) => {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {socials && socials.length > 0 && (
        <div className="footer-socials">
          {socials.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noreferrer"
            >
              <i className={item.iconClass} />
            </a>
          ))}
        </div>
      )}
      <p>&copy; {new Date().getFullYear()} {name || "Portfolio"}. All rights reserved.</p>
    </motion.footer>
  );
};

