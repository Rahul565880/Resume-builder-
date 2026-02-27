import React, { useState } from 'react';

export default function Builder() {
  const [personal, setPersonal] = useState({ name: '', email: '', phone: '', location: '' });
  const [summary, setSummary] = useState('');
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState('');
  const [links, setLinks] = useState({ github: '', linkedin: '' });

  const addEntry = (setter, arr) => {
    setter([...arr, {}]);
  };

  const loadSample = () => {
    setPersonal({ name: 'Alice Example', email: 'alice@example.com', phone: '123-456-7890', location: 'Remote' });
    setSummary('Experienced developer with a passion for building meaningful applications.');
    setEducation([{ school: 'University X', degree: 'B.S. Computer Science', years: '2015-2019' }]);
    setExperience([{ company: 'TechCorp', role: 'Software Engineer', years: '2019-2023', details: 'Worked on web platforms.' }]);
    setProjects([{ name: 'Project A', description: 'A wonderful project.' }]);
    setSkills('JavaScript, React, Node.js');
    setLinks({ github: 'https://github.com/alice', linkedin: 'https://linkedin.com/in/alice' });
  };

  return (
    <div className="workspace" style={{ display: 'flex', flex: 1 }}>
      <div style={{ flex: 1, paddingRight: '16px', overflowY: 'auto' }}>
        <button onClick={loadSample}>Load Sample Data</button>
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
          onChange={e => setPersonal({ ...personal, phone: e.target.value })}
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
        {education.map((_, idx) => (
          <div key={idx}>
            <input placeholder="School" />
            <input placeholder="Degree" />
            <input placeholder="Years" />
          </div>
        ))}
        <button onClick={() => addEntry(setEducation, education)}>Add Education</button>

        <h2>Experience</h2>
        {experience.map((_, idx) => (
          <div key={idx}>
            <input placeholder="Company" />
            <input placeholder="Role" />
            <input placeholder="Years" />
            <input placeholder="Details" />
          </div>
        ))}
        <button onClick={() => addEntry(setExperience, experience)}>Add Experience</button>

        <h2>Projects</h2>
        {projects.map((_, idx) => (
          <div key={idx}>
            <input placeholder="Project Name" />
            <input placeholder="Description" />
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
        <div style={{ border: '1px solid #ccc', height: '100%', padding: '8px' }}>
          {/* placeholder for resume layout */}
          <p>Resume preview will appear here.</p>
        </div>
      </div>
    </div>
  );
}
