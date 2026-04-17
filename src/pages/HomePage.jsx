import '../styles/home.css';

const FEATURED_PROJECTS = [
  {
    id: 1,
    emoji: '🤖',
    title: 'AI Macroeconomic Analysis Assistant',
    tags: ['LangChain', 'FastAPI', 'RAG', 'FAISS'],
    desc: 'A retrieval-augmented generation system that queries FRED economic data, surfaces trends, and generates analyst-quality summaries using Claude API.',
  },
  {
    id: 2,
    emoji: '🎮',
    title: 'AI-Powered English Learning RPG',
    tags: ['Phaser.js', 'FastAPI', 'LangChain', 'Claude API'],
    desc: 'An interactive role-playing game that uses adaptive AI dialogue to teach English vocabulary and grammar through immersive in-game conversations.',
  },
  {
    id: 3,
    emoji: '📊',
    title: 'E-Commerce Behavior Analytics',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib'],
    desc: 'End-to-end data pipeline analyzing 500K+ user sessions to uncover purchase intent signals, churn patterns, and product affinity clusters.',
  },
];

function HomePage({ onNavigate, displayName, onOpenModal }) {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container">
          <p className="hero__eyebrow" aria-hidden="true">
            ✦ Open to internship opportunities
          </p>
          <h1 className="hero__title" id="hero-title">
            Building intelligent systems
            <span className="hero__title-accent">with data and AI.</span>
          </h1>
          <p className="hero__subtitle">
            MS Computer Software Engineering candidate at Northeastern University.
            I design and ship AI-powered applications — from LLM agent pipelines
            to full-stack data products.
          </p>
          <div className="hero__actions">
            <a
              href="#projects"
              className="btn btn--primary"
              onClick={(e) => { e.preventDefault(); onNavigate('projects'); }}
            >
              View my projects
            </a>
            <a
              href="#contact"
              className="btn btn--outline"
              onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}
            >
              Get in touch
            </a>
          </div>
          <p className="hero__display-name">
            Hello, <strong>{displayName}</strong>!{' '}
            <button
              className="hero__display-name-btn"
              onClick={onOpenModal}
              aria-label="Edit your display name"
            >
              Edit name
            </button>
          </p>
        </div>
      </section>

      <section className="stats-strip" aria-label="At a glance">
        <div className="container">
          <ul className="stats-strip__grid">
            <li>
              <p className="stat__number">3+</p>
              <p className="stat__label">AI projects shipped</p>
            </li>
            <li>
              <p className="stat__number">5+</p>
              <p className="stat__label">Languages &amp; frameworks</p>
            </li>
            <li>
              <p className="stat__number">2</p>
              <p className="stat__label">Graduate courses in LLMs</p>
            </li>
            <li>
              <p className="stat__number">∞</p>
              <p className="stat__label">Curiosity</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="featured-section" aria-labelledby="featured-title">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title" id="featured-title">Featured Projects</h2>
            <a
              href="#projects"
              className="section-link"
              onClick={(e) => { e.preventDefault(); onNavigate('projects'); }}
            >
              All projects →
            </a>
          </div>
          <ul className="expertise-grid">
            {FEATURED_PROJECTS.map((p) => (
              <li key={p.id} className="expertise-card">
                <p className="expertise-card__icon" aria-hidden="true">{p.emoji}</p>
                <h3 className="expertise-card__title">{p.title}</h3>
                <p className="expertise-card__desc">{p.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="expertise-section" aria-labelledby="expertise-title">
        <div className="container">
          <h2 className="section-title" id="expertise-title">What I bring to the table</h2>
          <ul className="expertise-grid">
            <li className="expertise-card">
              <p className="expertise-card__icon" aria-hidden="true">🧠</p>
              <h3 className="expertise-card__title">LLM Application Engineering</h3>
              <p className="expertise-card__desc">
                Building RAG pipelines, prompt engineering, and multi-agent workflows with LangChain, FastAPI, and the Anthropic Claude API.
              </p>
            </li>
            <li className="expertise-card">
              <p className="expertise-card__icon" aria-hidden="true">📈</p>
              <h3 className="expertise-card__title">Data Science &amp; ML</h3>
              <p className="expertise-card__desc">
                End-to-end ML projects: feature engineering, model selection, evaluation, and communicating results to stakeholders.
              </p>
            </li>
            <li className="expertise-card">
              <p className="expertise-card__icon" aria-hidden="true">⚙️</p>
              <h3 className="expertise-card__title">Backend &amp; Infrastructure</h3>
              <p className="expertise-card__desc">
                RESTful APIs with FastAPI and Spring Boot, containerized with Docker, deployed on cloud platforms with CI/CD pipelines.
              </p>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

export default HomePage;