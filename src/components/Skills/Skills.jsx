import { skills } from '../../data/skills';
import SkillCard from './SkillCard';

function Skills() {
  return (
    <section className="section-shell" id="skills">
      <div className="section-heading section-heading--compact">
        <span className="section-label">Skills</span>
        <h2>Core tools across platform development, backend systems, frontend delivery, and AI-led workflow.</h2>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <SkillCard key={skill.label} skill={skill} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Skills;
