import { motion } from 'framer-motion';

function ProjectCard({ project, index }) {
  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="project-card__header">
        <div>
          <p className="project-card__eyebrow">Project {String(index + 1).padStart(2, '0')}</p>
          <h3>{project.title}</h3>
        </div>
        <span className={`status-badge status-badge--${project.status.toLowerCase().replace(/\s+/g, '-')}`}>
          {project.status}
        </span>
      </div>

      <p className="project-card__description">{project.description}</p>
      <p className="project-card__details">{project.details}</p>

      <div className="project-meta-row">
        <span className="hosting-badge">{project.hosting}</span>
        {project.selfHosted && <span className="hosting-badge hosting-badge--accent">Self-hosted</span>}
      </div>

      <div className="tag-row">
        {project.stack.map((item) => (
          <span className="tag" key={item}>
            {item}
          </span>
        ))}
      </div>

      <ul className="project-highlights">
        {project.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </motion.article>
  );
}

export default ProjectCard;
