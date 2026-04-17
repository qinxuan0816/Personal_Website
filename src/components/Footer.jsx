import '../styles/footer.css';

function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__top">
            <div>
              <p className="footer__brand-name">Qinxuan Song</p>
              <p className="footer__brand-tagline">Building at the intersection of AI engineering and data science</p>
            </div>
            <nav aria-label="Footer navigation">
              <ul className="footer__links">
                {[
                  ['Home',     'home'],
                  ['Projects', 'projects'],
                  ['Skills',   'skills'],
                  ['About',    'about'],
                  ['Contact',  'contact'],
                ].map(([label, page]) => (
                  <li key={page}>
                    <a
                      href={`#${page}`}
                      className="footer__link"
                      onClick={(e) => { e.preventDefault(); onNavigate(page); }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="footer__bottom">
            <p className="footer__copy">
              © {year} Qinxuan Song. 
            </p>
            <ul className="footer__social">
              <li>
                <a
                  href="https://github.com/qinxuan0816/"
                  className="footer__social-link"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Qinxuan Song on GitHub"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/qinxuan-song/"
                  className="footer__social-link"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Qinxuan Song on LinkedIn"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;