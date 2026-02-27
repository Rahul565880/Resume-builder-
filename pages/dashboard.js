const stats = [
  { label: 'Resumes Built', value: '12', delta: '+3 this week' },
  { label: 'Job Matches', value: '47', delta: '+11 this week' },
  { label: 'Applications', value: '19', delta: '+5 this week' },
  { label: 'Interview Calls', value: '4', delta: '+2 this week' },
];

const recentActivity = [
  'Optimized resume for Frontend Developer at Pixel Labs',
  'Added 2 STAR bullets in Project section',
  'Analyzed JD for Full Stack Engineer role',
  'Exported ATS-friendly PDF',
];

const quickActions = [
  { title: 'Tailor Resume', detail: 'Align your resume with a new job description.' },
  { title: 'Scan ATS Score', detail: 'Check keywords and formatting compatibility.' },
  { title: 'Track Applications', detail: 'Update status for active job applications.' },
];

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <section className="dash-hero">
        <div>
          <p className="eyebrow">Career Command Center</p>
          <h1>Dashboard</h1>
          <p className="subtext">
            Track your resume strength, job-fit momentum, and application pipeline from one place.
          </p>
        </div>
        <div className="hero-badge">
          <span>Profile Health</span>
          <strong>87%</strong>
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((item) => (
          <article key={item.label} className="stat-card">
            <p>{item.label}</p>
            <h2>{item.value}</h2>
            <small>{item.delta}</small>
          </article>
        ))}
      </section>

      <section className="panel-grid">
        <article className="panel progress-panel">
          <h3>Weekly Progress</h3>
          <div className="meter-row">
            <span>Resume Quality</span>
            <span>88%</span>
          </div>
          <div className="meter"><span style={{ width: '88%' }} /></div>

          <div className="meter-row">
            <span>Keyword Coverage</span>
            <span>74%</span>
          </div>
          <div className="meter"><span style={{ width: '74%' }} /></div>

          <div className="meter-row">
            <span>Application Consistency</span>
            <span>69%</span>
          </div>
          <div className="meter"><span style={{ width: '69%' }} /></div>
        </article>

        <article className="panel">
          <h3>Recent Activity</h3>
          <ul className="activity-list">
            {recentActivity.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="panel">
          <h3>Quick Actions</h3>
          <div className="action-grid">
            {quickActions.map((action) => (
              <div key={action.title} className="action-card">
                <h4>{action.title}</h4>
                <p>{action.detail}</p>
                <button type="button">Open</button>
              </div>
            ))}
          </div>
        </article>
      </section>

      <style jsx>{`
        .dashboard-page {
          flex: 1;
          width: 100%;
          overflow-y: auto;
          padding: 24px;
          background:
            radial-gradient(circle at 10% 10%, #ffe8d1 0%, rgba(255, 232, 209, 0) 30%),
            radial-gradient(circle at 90% 20%, #d7f8e8 0%, rgba(215, 248, 232, 0) 28%),
            linear-gradient(160deg, #f9fbff 0%, #f3f8f5 100%);
          font-family: "Trebuchet MS", "Gill Sans", "Segoe UI", sans-serif;
          color: #1a2a26;
        }

        .dash-hero {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 20px;
          border-radius: 18px;
          background: linear-gradient(120deg, #10342b, #205d4a);
          color: #effff7;
          box-shadow: 0 14px 28px rgba(8, 40, 31, 0.25);
          margin-bottom: 20px;
        }

        .eyebrow {
          margin: 0 0 6px;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          opacity: 0.8;
        }

        h1 {
          margin: 0;
          font-size: clamp(1.5rem, 2vw, 2rem);
          color: #ffffff;
        }

        .subtext {
          margin: 8px 0 0;
          max-width: 600px;
          line-height: 1.5;
          opacity: 0.9;
        }

        .hero-badge {
          min-width: 148px;
          padding: 14px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(255, 255, 255, 0.3);
          text-align: center;
          align-self: center;
        }

        .hero-badge span {
          display: block;
          font-size: 12px;
          opacity: 0.85;
        }

        .hero-badge strong {
          display: block;
          margin-top: 6px;
          font-size: 28px;
          line-height: 1;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 18px;
        }

        .stat-card {
          padding: 16px;
          border-radius: 14px;
          background: #ffffff;
          border: 1px solid #e6ede9;
          box-shadow: 0 8px 20px rgba(20, 38, 31, 0.08);
        }

        .stat-card p {
          margin: 0;
          font-size: 13px;
          color: #55716a;
        }

        .stat-card h2 {
          margin: 8px 0 6px;
          font-size: 30px;
          color: #0e4f3c;
        }

        .stat-card small {
          color: #2d9d73;
          font-weight: 600;
        }

        .panel-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 14px;
        }

        .panel {
          padding: 16px;
          border-radius: 14px;
          background: #ffffff;
          border: 1px solid #e6ede9;
          box-shadow: 0 8px 20px rgba(20, 38, 31, 0.08);
        }

        .progress-panel {
          grid-row: span 2;
        }

        h3 {
          margin: 0 0 14px;
          font-size: 18px;
          color: #143d31;
        }

        .meter-row {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          margin: 0 0 6px;
          color: #2e4f46;
        }

        .meter {
          width: 100%;
          height: 10px;
          border-radius: 999px;
          background: #e7f1ed;
          margin-bottom: 14px;
          overflow: hidden;
        }

        .meter span {
          display: block;
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, #3bc389, #0f7f62);
        }

        .activity-list {
          margin: 0;
          padding-left: 18px;
          color: #375850;
          line-height: 1.8;
        }

        .action-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
        }

        .action-card {
          border-radius: 12px;
          padding: 12px;
          background: #f6faf8;
          border: 1px solid #dde9e3;
        }

        .action-card h4 {
          margin: 0 0 6px;
          font-size: 14px;
          color: #1a4f3e;
        }

        .action-card p {
          margin: 0 0 10px;
          font-size: 13px;
          color: #4b6d63;
          line-height: 1.45;
        }

        .action-card button {
          width: 100%;
          border-radius: 9px;
          background: #114736;
          color: #fff;
          border: none;
          padding: 8px 10px;
          font-weight: 600;
          cursor: pointer;
        }

        @media (max-width: 980px) {
          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .panel-grid {
            grid-template-columns: 1fr;
          }

          .progress-panel {
            grid-row: auto;
          }

          .action-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .dashboard-page {
            padding: 14px;
          }

          .dash-hero {
            flex-direction: column;
          }

          .hero-badge {
            align-self: flex-start;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
