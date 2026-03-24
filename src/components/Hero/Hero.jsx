import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { heroContent, siteMeta } from '../../data/siteContent';

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Hero() {
  return (
    <section className="hero-panel" id="top">
      <div className="hero-grid" />
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.p className="hero-eyebrow" variants={itemVariants}>
          {heroContent.eyebrow}
        </motion.p>

        <motion.div className="hero-heading-wrap" variants={itemVariants}>
          <span className="location-badge">{siteMeta.location}</span>
          <h1>{siteMeta.name}</h1>
          <p className="hero-role">{siteMeta.role}</p>
        </motion.div>

        <motion.p className="hero-tagline" variants={itemVariants}>
          {siteMeta.tagline}
        </motion.p>

        <motion.p className="hero-intro" variants={itemVariants}>
          {siteMeta.intro}
        </motion.p>

        <motion.div className="hero-actions" variants={itemVariants}>
          <Link className="button button--primary" to={heroContent.primaryCta.href}>
            {heroContent.primaryCta.label}
          </Link>
          <a className="button button--secondary" href={heroContent.secondaryCta.href}>
            {heroContent.secondaryCta.label}
          </a>
        </motion.div>

        <motion.ul className="hero-highlights" variants={itemVariants}>
          {heroContent.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </motion.ul>
      </motion.div>

      <motion.aside
        className="hero-aside"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="signal-card">
          <span className="signal-card__label">Current focus</span>
          <p>Salesforce delivery, Java-based APIs, and AI-assisted product workflows.</p>
        </div>
        <div className="signal-card signal-card--muted">
          <span className="signal-card__label">Hosting style</span>
          <p>Self-hosting personal builds on a laptop-first setup to stay close to the full stack.</p>
        </div>
        <div className="hero-status-line">
          <span>{heroContent.availability}</span>
          <span className="status-dot" />
        </div>
      </motion.aside>
    </section>
  );
}

export default Hero;
