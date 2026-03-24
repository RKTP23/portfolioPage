import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import ProjectCard from './ProjectCard';

function Projects({ variant = 'highlight' }) {
  const isHighlight = variant === 'highlight';

  return (
    <section className="section-shell" id="projects">
      <div className="section-heading section-heading--with-action">
        <div>
          <span className="section-label">Projects</span>
          <h2>Built with ownership, shaped by research, and hosted with a hands-on builder mindset.</h2>
        </div>
        {isHighlight && (
          <Link className="text-link" to="/projects">
            Browse full project view
          </Link>
        )}
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
