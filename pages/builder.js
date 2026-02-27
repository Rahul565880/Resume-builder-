import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'resumeBuilderData';

export default function Builder() {
  const [personal, setPersonal] = useState({ name: '', email: '', phone: '', location: '' });
  const [summary, setSummary] = useState('');
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState('');
  const [links, setLinks] = useState({ github: '', linkedin: '' });

  const [score, setScore] = useState(0);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const d = JSON.parse(stored);
      setPersonal(d.personal || personal);
      setSummary(d.summary || summary);
      setEducation(d.education || education);
      setExperience(d.experience || experience);
      setProjects(d.projects || projects);
      setSkills(d.skills || skills);
      setLinks(d.links || links);
    }
  }, []);

  useEffect(() => {
    const payload = { personal, summary, education, experience, projects, skills, links };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    computeScore(payload);
  }, [personal, summary, education, experience, projects, skills, links]);

  function addEntry(setter, arr) {
    setter([...arr, {}]);
  }

  function computeScore(data) {
    let s = 0;
    const words = data.summary.trim().split(/\s+/).filter(Boolean).length;
    if (words >= 40 && words <= 120) s += 15;
    if ((data.projects || []).length >= 2) s += 10;
    if ((data.experience || []).length >= 1) s += 10;
    const skillsList = data.skills.split(',').map(x => x.trim()).filter(Boolean);
    if (skillsList.length >= 8) s += 10;
    if (data.links.github || data.links.linkedin) s += 10;
    const hasNumber = [...(data.experience || []), ...(data.projects || [])].some(entry => {
      const text = Object.values(entry).join(' ');
      return /\d|%|k/i.test(text);
    });
    if (hasNumber) s += 15;
    const eduComplete = (data.education || []).some(e => e.school && e.degree && e.years);
    if (eduComplete) s += 10;
    if (s > 100) s = 100;
    setScore(s);
    const sugg = [];
    if (words < 40 || words > 120) sugg.push('Write a stronger summary (40–120 words).');
    if ((data.projects || []).length < 2) sugg.push('Add at least 2 projects.');
    if ((data.experience || []).length < 1) sugg.push('Add at least one experience entry.');
    if (skillsList.length < 8) sugg.push('Add more skills (target 8+).');
    if (!hasNumber) sugg.push('Add measurable impact (numbers) in bullets.');
    setSuggestions(sugg.slice(0, 3));
  }

  const Preview = () => (
    <div>
      {summary && (
        <>
          <h4>Summary</h4>
          <p>{summary}</p>
        </>
      )}
      {education.length > 0 && (
        <>
          <h4>Education</h4>
          {education.map((e, idx) => (
            e.school || e.degree || e.years ? (
              <p key={idx}>{e.degree || ''} {e.school || ''} {e.years || ''}</p>
            ) : null
          ))}
        </>
      )}
      {experience.length > 0 && (
        <>
          <h4>Experience</h4>
          {experience.map((e, idx) => (
            <div key={idx}>
              {e.role && <p><strong>{e.role}</strong> at {e.company} ({e.years})</p>}
              {e.details && <p>{e.details}</p>}
            </div>
          ))}
        </>
      )}
      {projects.length > 0 && (
        <>
          <h4>Projects</h4>
          {projects.map((p, idx) => (
            <div key={idx}>
              {p.name && <p><strong>{p.name}</strong></p>}
              {p.description && <p>{p.description}</p>}
            </div>
          ))}
        </>
      )}
      {skills && (
        <>
          <h4>Skills</h4>
          <p>{skills}</p>
        </>
      )}
      {(links.github || links.linkedin) && (
        <>
          <h4>Links</h4>
          {links.github && <p>GitHub: {links.github}</p>}
          {links.linkedin && <p>LinkedIn: {links.linkedin}</p>}
        </>
      )}
    </div>
  );

  return (
    <div className="workspace" style={{ display: 'flex', flex: 1 }}>
      <div style={{ flex: 1, paddingRight: '16px', overflowY: 'auto' }}>
        <button onClick={() => {
          localStorage.removeItem(STORAGE_KEY);
          window.location.reload();
        }}>Clear Data</button>
        <h2>Personal Info</h2>
        <input
          placeholder="Name"
          value={personal.name}
          onChange={e => setPersonal({ ...personal, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={personal.email}
          onChange={e => setPersonal({ ...personal, email: e.target.value })}
        />
        <input
          placeholder="Phone"
          value={personal.phone}
          onChange={e => setPersonal({...personal, phone: e.target.value})}
        />
        <input
          placeholder="Location"
          value={personal.location}
          onChange={e => setPersonal({ ...personal, location: e.target.value })}
        />

        <h2>Summary</h2>
        <textarea
          rows={4}
          style={{ width: '100%' }}
          value={summary}
          onChange={e => setSummary(e.target.value)}
        />

        <h2>Education</h2>
        {education.map((entry, idx) => (
          <div key={idx}>
            <input placeholder="School" value={entry.school || ''} onChange={e => {
              const copy = [...education]; copy[idx].school = e.target.value; setEducation(copy);
            }} />
            <input placeholder="Degree" value={entry.degree || ''} onChange={e => {
              const copy = [...education]; copy[idx].degree = e.target.value; setEducation(copy);
            }} />
            <input placeholder="Years" value={entry.years || ''} onChange={e => {
              const copy = [...education]; copy[idx].years = e.target.value; setEducation(copy);
            }} />
          </div>
        ))}
        <button onClick={() => addEntry(setEducation, education)}>Add Education</button>

        <h2>Experience</h2>
        {experience.map((entry, idx) => (
          <div key={idx}>
            <input placeholder="Company" value={entry.company || ''} onChange={e => {
              const copy = [...experience]; copy[idx].company = e.target.value; setExperience(copy);
            }} />
            <input placeholder="Role" value={entry.role || ''} onChange={e => {
              const copy = [...experience]; copy[idx].role = e.target.value; setExperience(copy);
            }} />
            <input placeholder="Years" value={entry.years || ''} onChange={e => {
              const copy = [...experience]; copy[idx].years = e.target.value; setExperience(copy);
            }} />
            <input placeholder="Details" value={entry.details || ''} onChange={e => {
              const copy = [...experience]; copy[idx].details = e.target.value; setExperience(copy);
            }} />
          </div>
        ))}
        <button onClick={() => addEntry(setExperience, experience)}>Add Experience</button>

        <h2>Projects</h2>
        {projects.map((entry, idx) => (
          <div key={idx}>
            <input placeholder="Project Name" value={entry.name || ''} onChange={e => {
              const copy = [...projects]; copy[idx].name = e.target.value; setProjects(copy);
            }} />
            <input placeholder="Description" value={entry.description || ''} onChange={e => {
              const copy = [...projects]; copy[idx].description = e.target.value; setProjects(copy);
            }} />
          </div>
        ))}
        <button onClick={() => addEntry(setProjects, projects)}>Add Project</button>

        <h2>Skills</h2>
        <input
          style={{ width: '100%' }}
          placeholder="Comma-separated"
          value={skills}
          onChange={e => setSkills(e.target.value)}
        />

        <h2>Links</h2>
        <input
          placeholder="GitHub"
          value={links.github}
          onChange={e => setLinks({ ...links, github: e.target.value })}
        />
        <input
          placeholder="LinkedIn"
          value={links.linkedin}
          onChange={e => setLinks({ ...links, linkedin: e.target.value })}
        />
      </div>

      <div style={{ flex: 1, paddingLeft: '16px', borderLeft: '1px solid #ddd' }}>
        <h3>Live Preview</h3>
        <div style={{ border: '1px solid #ccc', height: '100%', padding: '8px', overflowY: 'auto' }}>
          <Preview />
        </div>
        <div style={{ marginTop: '16px' }}>
          <h4>ATS Readiness Score</h4>
          <div style={{ background: '#eee', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: `${score}%`, background: '#4caf50', padding: '4px 0' }} />
          </div>
          <p>{score} / 100</p>
          {suggestions.length > 0 && (
            <div>
              {suggestions.map((s, i) => <p key={i}>• {s}</p>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
