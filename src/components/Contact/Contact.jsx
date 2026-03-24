import { motion } from 'framer-motion';
import { contactContent } from '../../data/siteContent';

function Contact() {
  return (
    <motion.section
      className="section-shell contact-panel"
      id="contact"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-heading section-heading--compact">
        <span className="section-label">{contactContent.sectionLabel}</span>
        <h2>{contactContent.heading}</h2>
      </div>

      <div className="contact-grid">
        <p>{contactContent.body}</p>

        <div className="contact-links">
          <a href={contactContent.github.href} target="_blank" rel="noreferrer">
            {contactContent.github.label}
          </a>
          <a href={`mailto:${contactContent.email}`}>{contactContent.email}</a>
          <span>{contactContent.location}</span>
        </div>
      </div>
    </motion.section>
  );
}

export default Contact;
