import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { siteMeta } from '../../data/siteContent';

function Navbar({ links }) {
  const location = useLocation();

  return (
    <motion.header
      className="site-header"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link className="brandmark" to="/">
        <span className="brandmark__monogram" aria-hidden="true">
          TP
        </span>
        <span className="brandmark__name-wrap">
          <span className="brandmark__name">{siteMeta.name}</span>
          <span className="brandmark__role">{siteMeta.role}</span>
        </span>
      </Link>

      <nav className="site-nav" aria-label="Primary">
        {links.map((link) => {
          const isActive =
            link.href === '/'
              ? location.pathname === '/'
              : link.href === '/projects'
                ? location.pathname === '/projects'
                : false;

          const isHashLink = link.href.includes('/#');
          const linkProps = isHashLink ? { as: 'a', href: link.href } : { as: Link, to: link.href };
          const Component = linkProps.as;

          return (
            <Component
              className={`nav-link ${isActive ? 'is-active' : ''}`}
              key={link.label}
              {...(isHashLink ? { href: link.href } : { to: link.href })}
            >
              {link.label}
            </Component>
          );
        })}
      </nav>
    </motion.header>
  );
}

export default Navbar;
