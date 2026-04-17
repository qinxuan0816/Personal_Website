import { useState } from 'react';
import '../styles/skills.css';

const ACCORDION_ITEMS = [
  {
    id: 'ai-llm',
    icon: '🧠',
    title: 'AI and LLM Engineering',
    skills: [
      { name: 'LangChain / LangGraph',          highlight: true  },
      { name: 'Anthropic Claude API',            highlight: true  },
      { name: 'Prompt Engineering',              highlight: true  },
      { name: 'RAG Pipelines',                   highlight: true  },
      { name: 'FAISS / Vector Stores',           highlight: false },
      { name: 'OpenAI API',                      highlight: false },
      { name: 'Hugging Face Transformers',       highlight: false },
      { name: 'LLM Evaluation & Benchmarking',   highlight: false },
    ],
  },
  {
    id: 'data-science',
    icon: '📊',
    title: 'Data Science and Machine Learning',
    skills: [
      { name: 'Python',                          highlight: true  },
      { name: 'Pandas & NumPy',                  highlight: true  },
      { name: 'Scikit-learn',                    highlight: true  },
      { name: 'Feature Engineering',             highlight: false },
      { name: 'A/B Testing',                     highlight: false },
      { name: 'Statistical Modeling',            highlight: false },
      { name: 'Matplotlib / Seaborn / Plotly',   highlight: false },
      { name: 'SQL',                             highlight: true  },
    ],
  },
  {
    id: 'backend',
    icon: '⚙️',
    title: 'Backend Development',
    skills: [
      { name: 'FastAPI',                         highlight: true  },
      { name: 'Spring Boot',                     highlight: false },
      { name: 'REST API Design',                 highlight: false },
      { name: 'PostgreSQL / MySQL',              highlight: false },
      { name: 'Redis',                           highlight: false },
      { name: 'Docker',                          highlight: true  },
      { name: 'CI/CD',                           highlight: false },
    ],
  },
  {
    id: 'frontend',
    icon: '🎨',
    title: 'Frontend Development',
    skills: [
      { name: 'React',                           highlight: true  },
      { name: 'JavaScript',                      highlight: true  },
      { name: 'HTML & CSS',                      highlight: true },
      { name: 'Vite',                            highlight: false },
      { name: 'Responsive Design',               highlight: false },
      { name: 'Accessibility',                   highlight: false },
    ],
  },
  {
    id: 'cloud',
    icon: '☁️',
    title: 'Cloud and DevOps',
    skills: [
      { name: 'AWS (EC2, S3, Lambda)',           highlight: false },
      { name: 'Render.com',                      highlight: false },
      { name: 'Docker Compose',                  highlight: false },
      { name: 'GitHub Actions',                  highlight: false },
      { name: 'Linux / Bash',                    highlight: false },
    ],
  },
];

const PROFICIENCY = [
  { name: 'Python',          pct: 88, level: 'Advanced'     },
  { name: 'LangChain / RAG', pct: 82, level: 'Advanced'     },
  { name: 'SQL',             pct: 80, level: 'Advanced'     },
  { name: 'FastAPI',         pct: 78, level: 'Proficient'   },
  { name: 'React',           pct: 72, level: 'Proficient'   },
  { name: 'Java',            pct: 65, level: 'Intermediate' },
  { name: 'Docker / AWS',    pct: 60, level: 'Intermediate' },
];

function Accordion({ items }) {
  const [openId, setOpenId] = useState('ai-llm');

  function toggle(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen    = openId === item.id;
        const panelId   = `accordion-panel-${item.id}`;
        const triggerId = `accordion-trigger-${item.id}`;
        return (
          <div className="accordion__item" key={item.id}>
            <h3>
              <button
                id={triggerId}
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
              >
                <span className="accordion__trigger-left">
                  <span className="accordion__trigger-icon" aria-hidden="true">{item.icon}</span>
                  <span className="accordion__trigger-title">{item.title}</span>
                </span>
                <span className="accordion__trigger-chevron" aria-hidden="true">▾</span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={triggerId}
                className="accordion__panel"
              >
                <ul className="accordion__skill-list">
                  {item.skills.map((s) => (
                    <li
                      key={s.name}
                      className={`accordion__skill-tag${s.highlight ? ' accordion__skill-tag--highlight' : ''}`}
                    >
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function SkillsPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="skills-page-title">
        <div className="container">
          <p className="page-hero__eyebrow">Expertise</p>
          <h1 className="page-hero__title" id="skills-page-title">Skills</h1>
          <p className="page-hero__subtitle">
            A technical toolkit built at the intersection of AI engineering, data science, and software development.
          </p>
        </div>
      </section>

      <div className="skills-page">
        <div className="container">
          <div className="skills-layout">
            <div className="skills-layout__left">
              <Accordion items={ACCORDION_ITEMS} />
            </div>

            <div className="skills-layout__right">
              <section className="proficiency-section" aria-labelledby="proficiency-title">
                <h2 className="proficiency-section__title" id="proficiency-title">
                  Key proficiency levels
                </h2>
                <ul className="proficiency-list">
                  {PROFICIENCY.map((item) => (
                    <li key={item.name} className="proficiency-item">
                      <div className="proficiency-item__header">
                        <span className="proficiency-item__name">{item.name}</span>
                        <span className="proficiency-item__level">{item.level}</span>
                      </div>
                      <div
                        className="proficiency-bar"
                        role="meter"
                        aria-valuenow={item.pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${item.name} proficiency: ${item.pct}%`}
                      >
                        <div
                          className="proficiency-bar__fill"
                          data-pct={item.pct}
                        ></div>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SkillsPage;