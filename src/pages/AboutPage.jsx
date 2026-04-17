import { useState } from 'react';
import '../styles/about.css';

const TABS = [
  { id: 'experience', label: 'Experience' },
  { id: 'education',  label: 'Education'  },
  { id: 'interests',  label: 'Interests'  },
];

const EXPERIENCE = [
  {
    period: '2023.12 - 2024.04',
    title: 'Data Analysis Internship',
    org: 'Financial Services Firm',
    desc: 'Analyzed large-scale economic datasets using Python and SQL, built automated reporting dashboards, and contributed to a forecasting model for portfolio risk assessment.',
  },
];

const EDUCATION = [
  {
    period: '2025.09 - 2027.12',
    title: 'Master of Science, Computer Software Engineering',
    org: 'Northeastern University',
    desc: 'Focus on AI applications, LLM engineering, cloud computing, and full-stack development. ',
  },
  {
    period: '2020.09 - 2024.06',
    title: 'Bachelor of Science, Economics',
    org: 'Shandong University of Finance and Economics',
    desc: 'Specialized in quantitative economics and data analysis. Graduated with strong foundation in statistics, financial modeling, and research methodology.',
  },
];

const INTERESTS = [
  {
    icon: '✈️',
    title: 'Travel',
    desc: "Big Island of Hawaii, Tokyo, and more. Travel fuels my curiosity and creativity.",
  },
  {
    icon: '🗣️',
    title: 'Language Learning',
    desc: "Actively improving conversational English alongside studying Japanese vocabulary.",
  },
  {
    icon: '📱',
    title: 'Content Creation',
    desc: "Exploring travel and study-abroad storytelling on short-form video platforms.",
  },
  {
    icon: '🤖',
    title: 'AI & Technology',
    desc: "Following the frontier of LLM research, agent systems, and generative AI applications.",
  },
  {
    icon: '📈',
    title: 'Macroeconomics',
    desc: "Tracking FRED indicators, central bank policy, and global market dynamics.",
  },
  {
    icon: '🎮',
    title: 'Game Design',
    desc: "Interested in the intersection of educational game mechanics and AI-driven interactivity.",
  },
];

function AboutPage() {
  const [activeTab, setActiveTab] = useState('experience');

  return (
    <>
      <section className="page-hero" aria-labelledby="about-page-title">
        <div className="container">
          <p className="page-hero__eyebrow">Background</p>
          <h1 className="page-hero__title" id="about-page-title">About Me</h1>
          <p className="page-hero__subtitle">
            Economics background meets AI engineering — bridging quantitative thinking with production software.
          </p>
        </div>
      </section>

      <div className="about-page">
        <div className="container">
          <div className="about-layout">

            <aside aria-label="Personal info">
              <div className="about-sidebar">
                <div
                  className="about-avatar"
                  role="img"
                  aria-label="Qinxuan Song profile picture initials"
                >
                  QS
                </div>
                <div>
                  <h2 className="about-sidebar__name">Qinxuan Song</h2>
                  <p className="about-sidebar__role">Building at the intersection of AI engineering and data science</p>
                </div>
                <ul className="about-info-list">
                  <li className="about-info-item">
                    <span className="about-info-item__icon" aria-hidden="true">📍</span>
                    San Jose, CA
                  </li>
                  <li className="about-info-item">
                    <span className="about-info-item__icon" aria-hidden="true">🎓</span>
                    Northeastern University
                  </li>
                  <li className="about-info-item">
                    <span className="about-info-item__icon" aria-hidden="true">💼</span>
                    Open to internship opportunities
                  </li>
                  <li className="about-info-item">
                    <span className="about-info-item__icon" aria-hidden="true">🌏</span>
                    Mandarin · English
                  </li>
                </ul>
                <ul className="about-links">
                  <li>
                    <a
                      href="https://github.com/qinxuan0816/"
                      className="about-link"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Visit Qinxuan Song on GitHub"
                    >
                      <span aria-hidden="true">⌨️</span> GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/qinxuan-song/"
                      className="about-link"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Visit Qinxuan Song on LinkedIn"
                    >
                      <span aria-hidden="true">💼</span> LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="#contact"
                      className="about-link"
                      aria-label="Go to the contact page to send Qinxuan Song a message"
                    >
                      <span aria-hidden="true">✉️</span> Contact
                    </a>
                  </li>
                </ul>
              </div>
            </aside>

            <main>
              <div className="about-tabs" role="tablist" aria-label="About sections">
                {TABS.map(tab => (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    aria-controls={`panel-${tab.id}`}
                    id={`tab-${tab.id}`}
                    className={`about-tab${activeTab === tab.id ? ' about-tab--active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeTab === 'experience' && (
                <div role="tabpanel" id="panel-experience" aria-labelledby="tab-experience" className="about-panel">
                  {EXPERIENCE.map((item, i) => (
                    <article key={i} className="about-card">
                      <p className="about-card__period">{item.period}</p>
                      <h3 className="about-card__title">{item.title}</h3>
                      <p className="about-card__org">{item.org}</p>
                      <p className="about-card__desc">{item.desc}</p>
                    </article>
                  ))}
                </div>
              )}

              {activeTab === 'education' && (
                <div role="tabpanel" id="panel-education" aria-labelledby="tab-education" className="about-panel">
                  {EDUCATION.map((item, i) => (
                    <article key={i} className="about-card">
                      <p className="about-card__period">{item.period}</p>
                      <h3 className="about-card__title">{item.title}</h3>
                      <p className="about-card__org">{item.org}</p>
                      <p className="about-card__desc">{item.desc}</p>
                    </article>
                  ))}
                </div>
              )}

              {activeTab === 'interests' && (
                <div role="tabpanel" id="panel-interests" aria-labelledby="tab-interests" className="about-panel about-interests-grid">
                  {INTERESTS.map((item, i) => (
                    <article key={i} className="about-interest-card">
                      <span className="about-interest-card__icon" aria-hidden="true">{item.icon}</span>
                      <h3 className="about-interest-card__title">{item.title}</h3>
                      <p className="about-interest-card__desc">{item.desc}</p>
                    </article>
                  ))}
                </div>
              )}
            </main>

          </div>
        </div>
      </div>
    </>
  );
}

export default AboutPage;
