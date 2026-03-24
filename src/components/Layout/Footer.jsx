function Footer({ meta, contact }) {
  return (
    <footer className="site-footer">
      <div>
        <p className="site-footer__title">{meta.name}</p>
        <p className="site-footer__text">{meta.role}</p>
      </div>
      <div>
        <p className="site-footer__text">{contact.location}</p>
        <a className="site-footer__link" href={contact.github.href} target="_blank" rel="noreferrer">
          {contact.github.label}
        </a>
      </div>
    </footer>
  );
}

export default Footer;
