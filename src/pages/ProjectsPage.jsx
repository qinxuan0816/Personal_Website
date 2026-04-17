import { useState, useMemo } from 'react';
import '../styles/projects.css';

const ALL_PROJECTS = [
  {
    id: 1,
    title: 'AI Macroeconomic Analysis Assistant',
    desc: 'RAG pipeline querying FRED economic data. Surfaces trends and generates analyst-quality summaries using Claude API. Includes FAISS vector store, Docker containerization, and CI/CD via GitHub Actions.',
    tags: ['AI/LLM', 'Backend'],
    tech: ['LangChain', 'FastAPI', 'FAISS', 'Claude API', 'Docker'],
    emoji: '🤖',
    year: 2024,
    highlight: true,
    githubUrl: 'https://github.com/',
    demoUrl: '#',
  },
  {
    id: 2,
    title: 'AI-Powered English Learning RPG',
    desc: 'Interactive role-playing game that uses adaptive AI dialogue to teach English vocabulary and grammar through immersive in-game scenarios powered by LangChain agents.',
    tags: ['AI/LLM', 'Frontend'],
    tech: ['Phaser.js', 'FastAPI', 'LangChain', 'Claude API'],
    emoji: '🎮',
    year: 2024,
    highlight: true,
    githubUrl: 'https://github.com/',
    demoUrl: '#',
  },
  {
    id: 3,
    title: 'E-Commerce Behavior Analytics',
    desc: 'End-to-end pipeline analyzing 500K+ user sessions to uncover purchase intent signals, churn patterns, and product affinity clusters. Built with Scikit-learn and visualized with Matplotlib.',
    tags: ['Data Science'],
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Matplotlib'],
    emoji: '📊',
    year: 2024,
    highlight: false,
    githubUrl: 'https://github.com/',
    demoUrl: null,
  },
  {
    id: 4,
    title: 'FRED Macroeconomic Dashboard',
    desc: 'Interactive data dashboard pulling live Federal Reserve Economic Data, displaying key indicators like CPI, unemployment, and GDP growth with trend analysis.',
    tags: ['Data Science', 'Frontend'],
    tech: ['Python', 'Streamlit', 'FRED API', 'Plotly'],
    emoji: '📉',
    year: 2024,
    highlight: false,
    githubUrl: 'https://github.com/',
    demoUrl: '#',
  },
  {
    id: 5,
    title: 'Cloud-Native Task Management API',
    desc: 'RESTful API built with Spring Boot, deployed on AWS with auto-scaling and CI/CD pipeline. Includes JWT authentication, Redis caching, and PostgreSQL persistence.',
    tags: ['Backend'],
    tech: ['Spring Boot', 'AWS', 'Docker', 'PostgreSQL', 'Redis'],
    emoji: '☁️',
    year: 2025,
    highlight: false,
    githubUrl: 'https://github.com/',
    demoUrl: null,
  },
  {
    id: 6,
    title: 'Multi-Agent Research Assistant',
    desc: 'Agentic workflow that orchestrates multiple specialized LLM agents to gather, synthesize, and fact-check information across domains using LangGraph.',
    tags: ['AI/LLM'],
    tech: ['LangGraph', 'LangChain', 'FastAPI', 'Claude API'],
    emoji: '🔬',
    year: 2025,
    highlight: true,
    githubUrl: 'https://github.com/',
    demoUrl: null,
  },
];

const FILTER_OPTIONS = ['All', 'AI/LLM', 'Data Science', 'Backend', 'Frontend'];

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = useMemo(() => {
    let result = ALL_PROJECTS;
    if (activeFilter !== 'All') {
      result = result.filter((p) => p.tags.includes(activeFilter));
    }
    if (sortBy === 'newest') {
      result = [...result].sort((a, b) => b.year - a.year || b.id - a.id);
    } else if (sortBy === 'oldest') {
      result = [...result].sort((a, b) => a.year - b.year || a.id - b.id);
    } else if (sortBy === 'highlighted') {
      result = [...result].sort((a, b) => (b.highlight ? 1 : 0) - (a.highlight ? 1 : 0));
    }
    return result;
  }, [activeFilter, sortBy]);

  return (
    <>
      <section className="page-hero" aria-labelledby="projects-page-title">
        <div className="container">
          <p className="page-hero__eyebrow">Portfolio</p>
          <h1 className="page-hero__title" id="projects-page-title">Projects</h1>
          <p className="page-hero__subtitle">
            A collection of AI, data science, and engineering projects — each built to solve a real problem and demonstrate production-level thinking.
          </p>
        </div>
      </section>

      <div className="projects-page">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filter and sort projects">
            <span className="filter-bar__label" id="filter-label">Filter:</span>
            <ul className="filter-bar__tags" aria-labelledby="filter-label">
              {FILTER_OPTIONS.map((opt) => (
                <li key={opt}>
                  <button
                    className={`filter-tag${activeFilter === opt ? ' filter-tag--active' : ''}`}
                    onClick={() => setActiveFilter(opt)}
                    aria-pressed={activeFilter === opt}
                  >
                    {opt}
                  </button>
                </li>
              ))}
            </ul>

            <div className="filter-bar__sort">
              <label className="filter-bar__sort-label" htmlFor="sort-select">Sort:</label>
              <select
                id="sort-select"
                className="filter-bar__select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="highlighted">Highlighted first</option>
              </select>
            </div>
          </div>

          <ul className="projects-grid">
            {filtered.length === 0 ? (
              <li className="projects-empty">No projects match this filter.</li>
            ) : (
              filtered.map((project) => (
                <li key={project.id}>
                  <article className="project-card">
                    <div className="project-card__image-wrap">
                      <div className="project-card__image-placeholder" aria-hidden="true">
                        {project.emoji}
                      </div>
                    </div>
                    <div className="project-card__body">
                      <ul className="project-card__tags" aria-label="Technologies">
                        {project.tech.map((t) => (
                          <li key={t} className="project-card__tag">{t}</li>
                        ))}
                      </ul>
                      <h2 className="project-card__title">{project.title}</h2>
                      <p className="project-card__desc">{project.desc}</p>
                      <div className="project-card__footer">
                        <a
                          href={project.githubUrl}
                          className="project-card__link"
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${project.title} on GitHub`}
                        >
                          GitHub ↗
                        </a>
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            className="project-card__link"
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`View live demo of ${project.title}`}
                          >
                            Live demo ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </>
  );
}

export default ProjectsPage;
