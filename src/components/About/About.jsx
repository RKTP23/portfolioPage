import { motion } from 'framer-motion';
import { aboutContent } from '../../data/siteContent';

function About() {
  return (
    <motion.section
      className="section-shell section-split"
      id="about"
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="section-heading">
        <span className="section-label">{aboutContent.sectionLabel}</span>
        <h2>{aboutContent.heading}</h2>
      </div>

      <div className="section-copy">
        {aboutContent.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <div className="callout-grid">
          {aboutContent.callouts.map((callout) => (
            <div className="callout-item" key={callout.label}>
              <span>{callout.label}</span>
              <strong>{callout.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default About;
