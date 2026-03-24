import { motion } from 'framer-motion';

function SkillCard({ skill, index }) {
  const { Icon, label, tone } = skill;

  return (
    <motion.article
      className={`skill-card tone-${tone}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.45,
        delay: index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="skill-card__icon">
        <Icon />
      </div>
      <p>{label}</p>
    </motion.article>
  );
}

export default SkillCard;
