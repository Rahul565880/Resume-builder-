import React, { useState, useEffect } from 'react';

const STORAGE_KEY = 'resumeBuilderData';

export default function Preview() {
  const [data, setData] = useState({});

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setData(JSON.parse(stored));
  }, []);

  if (!data) data = {};

  return (
    <div className="workspace" style={{ padding: '24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'serif', color: '#000' }}>
        {data.personal && data.personal.name && (
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>{data.personal.name}</h1>
        )}
        {data.personal && (
          <p style={{ margin: '4px 0' }}>
            {data.personal.email} {data.personal.phone && `| ${data.personal.phone}`} {data.personal.location && `| ${data.personal.location}`}
          </p>
        )}
        {data.summary && (
          <>
            <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Summary</h2>
            <p>{data.summary}</p>
          </>
        )}
        {data.experience && data.experience.length > 0 && (
          <>
            <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Experience</h2>
            {data.experience.map((e,i)=>(
              <div key={i}>
                <p>{e.role} at {e.company} {e.years && `(${e.years})`}</p>
                {e.details && <p>{e.details}</p>}
              </div>
            ))}
          </>
        )}
        {data.education && data.education.length > 0 && (
          <>
            <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Education</h2>
            {data.education.map((e,i)=>(
              <p key={i}>{e.degree} {e.school} {e.years}</p>
            ))}
          </>
        )}
        {data.projects && data.projects.length > 0 && (
          <>
            <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Projects</h2>
            {data.projects.map((p,i)=>(
              <div key={i}><p>{p.name}</p><p>{p.description}</p></div>
            ))}
          </>
        )}
        {data.skills && (
          <>
            <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Skills</h2>
            <p>{data.skills}</p>
          </>
        )}
        {(data.links && (data.links.github || data.links.linkedin)) && (
          <>
            <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Links</h2>
            {data.links.github && <p>GitHub: {data.links.github}</p>}
            {data.links.linkedin && <p>LinkedIn: {data.links.linkedin}</p>}
          </>
        )}
      </div>
    </div>
  );
}
