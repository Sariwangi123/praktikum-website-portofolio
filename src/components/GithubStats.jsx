import CountUp from 'react-countup';
import { FaCodeBranch, FaGithub, FaStar, FaUsers } from 'react-icons/fa';
import SectionHeader from './SectionHeader.jsx';

const stats = [
  { label: 'Repositories', value: 24, icon: FaCodeBranch },
  { label: 'Followers', value: 128, icon: FaUsers },
  { label: 'Stars', value: 316, icon: FaStar },
];

const languages = [
  { name: 'JavaScript', value: 45 },
  { name: 'CSS', value: 28 },
  { name: 'HTML', value: 17 },
  { name: 'Shell', value: 10 },
];

function GithubStats() {
  return (
    <section className="page-section muted-section">
      <div className="container">
        <SectionHeader
          eyebrow="GitHub Statistics"
          title="Repository activity dashboard"
          description="A polished placeholder dashboard for live GitHub API integration later."
        />
        <div className="github-dashboard" data-aos="fade-up">
          <div className="contribution-card">
            <div className="dashboard-title">
              <FaGithub />
              <h3>Contribution Graph</h3>
            </div>
            <div className="contribution-grid" aria-label="GitHub contribution graph placeholder">
              {Array.from({ length: 84 }).map((_, index) => (
                <span key={index} className={`level-${(index * 7 + index) % 5}`} />
              ))}
            </div>
          </div>
          <div className="github-side">
            <div className="github-stat-row">
              {stats.map(({ label, value, icon: Icon }) => (
                <article key={label}>
                  <Icon aria-hidden="true" />
                  <strong>
                    <CountUp end={value} duration={2} enableScrollSpy scrollSpyOnce />
                  </strong>
                  <span>{label}</span>
                </article>
              ))}
            </div>
            <div className="language-card">
              <h3>Most Used Languages</h3>
              {languages.map((language) => (
                <div className="language-row" key={language.name}>
                  <span>{language.name}</span>
                  <div>
                    <i style={{ width: `${language.value}%` }} />
                  </div>
                  <strong>{language.value}%</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GithubStats;
