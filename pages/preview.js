import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

const STORAGE_KEY = 'resumeBuilderData';
const TEMPLATE_KEY = 'resumeTemplate';
const COLOR_KEY = 'resumeColor';
const TEMPLATES = ['Classic','Modern','Minimal'];
const COLORS = [
  {name:'Teal', value:'hsl(168, 60%, 40%)'},
  {name:'Navy', value:'hsl(220, 60%, 35%)'},
  {name:'Burgundy', value:'hsl(345, 60%, 35%)'},
  {name:'Forest', value:'hsl(150, 50%, 30%)'},
  {name:'Charcoal', value:'hsl(0, 0%, 25%)'}
];

export default function Preview({ template: propTemplate, color: propColor }) {
  const router = useRouter();
  const [data, setData] = useState({});
  const [template, setTemplate] = useState(propTemplate || TEMPLATES[0]);
  const [color, setColor] = useState(propColor || COLORS[0].value);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setData(JSON.parse(stored));
    // sync template/color from storage when not provided via props
    if (!propTemplate) {
      const tmpl = localStorage.getItem(TEMPLATE_KEY);
      if (tmpl && TEMPLATES.includes(tmpl)) setTemplate(tmpl);
    }
    if (!propColor) {
      const col = localStorage.getItem(COLOR_KEY);
      if (col) setColor(col);
    }
  }, []);

  // reflect prop updates
  useEffect(() => {
    if (propTemplate) setTemplate(propTemplate);
  }, [propTemplate]);
  useEffect(() => {
    if (propColor) setColor(propColor);
  }, [propColor]);

  // apply accent color to document
  useEffect(() => {
    document.documentElement.style.setProperty('--accent-color', color);
  }, [color]);

  // ensure we always have an object to avoid null checks in JSX
  const safeData = data || {};

  const [warning, setWarning] = useState('');
  const [atsScore, setAtsScore] = useState(0);
  const [atsSuggestions, setAtsSuggestions] = useState([]);

  const calculateATS = d => {
    let s = 0;
    const hasName = d.personal && d.personal.name;
    const hasEmail = d.personal && d.personal.email;
    const hasPhone = d.personal && d.personal.phone;
    const hasLinked = d.links && d.links.linkedin;
    const hasGithub = d.links && d.links.github;
    const summaryText = (d.summary||'');
    const summaryLen = summaryText.length;
    const actionVerbRegex = /\b(built|led|designed|improved|developed|created|implemented)\b/i;
    const hasAction = actionVerbRegex.test(summaryText);
    const expEntries = d.experience || [];
    const eduEntries = d.education || [];
    const projEntries = d.projects || [];
    let skillsList = [];
    if (d.skills) {
      if (typeof d.skills === 'string') {
        skillsList = d.skills.split(',').map(x=>x.trim()).filter(Boolean);
      } else {
        skillsList = Object.values(d.skills).flat().filter(Boolean);
      }
    }
    if (hasName) s += 10;
    if (hasEmail) s += 10;
    if (summaryLen > 50) s += 10;
    if (expEntries.length >= 1) s += 15;
    if (eduEntries.length >= 1) s += 10;
    if (skillsList.length >= 5) s += 10;
    if (projEntries.length >= 1) s += 10;
    if (hasPhone) s += 5;
    if (hasLinked) s += 5;
    if (hasGithub) s += 5;
    if (summaryLen > 0 && hasAction) s += 10;
    if (s > 100) s = 100;
    // suggestions
    const sugg = [];
    if (!hasName) sugg.push('Add your name (+10)');
    if (!hasEmail) sugg.push('Add an email address (+10)');
    if (summaryLen <= 50) sugg.push('Write a longer summary (+10)');
    if (expEntries.length < 1) sugg.push('Add at least one experience entry (+15)');
    if (eduEntries.length < 1) sugg.push('Add education details (+10)');
    if (skillsList.length < 5) sugg.push('Add more skills (+10)');
    if (projEntries.length < 1) sugg.push('Add a project (+10)');
    if (!hasPhone) sugg.push('Include a phone number (+5)');
    if (!hasLinked) sugg.push('Add LinkedIn link (+5)');
    if (!hasGithub) sugg.push('Add GitHub link (+5)');
    if (!hasAction && summaryLen>0) sugg.push('Use action verbs in summary (+10)');
    return {score:s, sugg};
  };

  useEffect(() => {
    // run validation
    let msg = '';
    if (!safeData.personal || !safeData.personal.name) msg = 'Name missing.';
    if ((!safeData.projects || safeData.projects.length===0) && (!safeData.experience || safeData.experience.length===0)) {
      msg += (msg?' ':'') + 'At least one project or experience required.';
    }
    if (msg) setWarning('Your resume may look incomplete. '+msg);
    else setWarning('');

    // compute ATS score
    const {score, sugg} = calculateATS(safeData);
    setAtsScore(score);
    setAtsSuggestions(sugg);
  }, [data]);

  const copyText = () => {
    let out = '';
    if (safeData.personal && safeData.personal.name) out += safeData.personal.name + '\n';
    if (safeData.personal) {
      const parts = [safeData.personal.email, safeData.personal.phone, safeData.personal.location].filter(Boolean);
      if (parts.length) out += 'Contact: ' + parts.join(' | ') + '\n';
    }
    if (safeData.summary) {
      out += '\nSummary\n' + safeData.summary + '\n';
    }
    const sec = (label, arr) => {
      if (arr && arr.length) {
        out += '\n' + label + '\n';
        arr.forEach(e => {
          if (label==='Projects') {
            // include project fields
            out += (e.name||'') + ' - ' + (e.description||'') + '\n';
            if (e.techStack && e.techStack.length) out += 'Tech: ' + e.techStack.join(', ') + '\n';
            if (e.liveUrl) out += 'Live: ' + e.liveUrl + '\n';
            if (e.githubUrl) out += 'GitHub: ' + e.githubUrl + '\n';
          } else {
            out += Object.values(e).filter(Boolean).join(' ') + '\n';
          }
        });
      }
    };
    sec('Education', safeData.education);
    sec('Experience', safeData.experience);
    sec('Projects', safeData.projects);
    if (safeData.skills) {
      out += '\nSkills\n';
      Object.entries(safeData.skills).forEach(([cat,arr]) => {
        if (arr && arr.length) out += cat + ': ' + arr.join(', ') + '\n';
      });
    }
    if (safeData.links) {
      out += '\nLinks\n';
      if (safeData.links.github) out += 'GitHub: ' + safeData.links.github + '\n';
      if (safeData.links.linkedin) out += 'LinkedIn: ' + safeData.links.linkedin + '\n';
    }
    navigator.clipboard.writeText(out);
    alert('Copied resume text');
  };

  return (
    <div className="workspace" style={{ padding: '24px' }}>
      {/* template thumbnails */}
      <div style={{ display:'flex', gap: '8px', marginBottom:'8px' }}>
        {TEMPLATES.map(t => (
          <div key={t} className={`template-thumb thumb-${t.toLowerCase()}`} onClick={()=>{setTemplate(t); localStorage.setItem(TEMPLATE_KEY,t);}}
               style={{width:120, height:80, border: t===template ? '2px solid blue' : '1px solid #ccc', position:'relative', cursor:'pointer'}}>
            {t===template && <span style={{position:'absolute', top:2, right:4, color:'blue'}}>✓</span>}
            <span style={{position:'absolute', bottom:2, left:4, fontSize:'10px'}}>{t}</span>
          </div>
        ))}
      </div>
      {/* color picker */}
      <div style={{ display:'flex', gap:'8px', marginBottom:'16px' }}>
        {COLORS.map(c=> (
          <div key={c.name} onClick={()=>{setColor(c.value); localStorage.setItem(COLOR_KEY,c.value);}}
            style={{width:24,height:24,borderRadius:'50%',background:c.value,cursor:'pointer',border: color===c.value ? '2px solid black' : '1px solid #666'}} />
        ))}
      </div>
      <div style={{ marginBottom:'16px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="btn-soft" onClick={() => router.push('/builder')}>Back to Builder</button>
          <button className="btn-soft" onClick={() => { if(warning) alert(warning); window.print(); setToast('PDF export ready! Check your downloads.'); setTimeout(()=>setToast(''),3000); }}>Print / Save as PDF</button>
          <button className="btn-soft" onClick={() => { if(warning) alert(warning); copyText(); }}>Copy Resume as Text</button>
          <button className="btn-danger" onClick={() => {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(TEMPLATE_KEY);
            localStorage.removeItem(COLOR_KEY);
            setData({});
            setToast('Stored resume data cleared');
            setTimeout(()=>setToast(''),3000);
          }}>
            Clear Data
          </button>
        </div>
      </div>
      {warning && <div style={{color:'#aa0', marginBottom:'8px'}}>{warning}</div>}
      {toast && <div style={{position:'fixed', top:16, right:16, background:'rgba(0,0,0,0.8)', color:'#fff', padding:'8px 12px', borderRadius:'4px'}}>{toast}</div>}
      {/* ATS score display */}
      <div style={{textAlign:'center', marginBottom:'16px'}}>
        <svg width="100" height="100">
          <circle cx="50" cy="50" r="45" stroke="#eee" strokeWidth="10" fill="none" />
          <circle cx="50" cy="50" r="45" stroke={atsScore<=40?'red':atsScore<=70?'orange':'green'} strokeWidth="10" fill="none"
            strokeDasharray={`${(atsScore/100)*2*Math.PI*45} ${2*Math.PI*45}`} transform="rotate(-90 50 50)" />
          <text x="50" y="55" textAnchor="middle" fontSize="20" fill="#333">{atsScore}</text>
        </svg>
        <div style={{marginTop:'4px', color: atsScore<=40?'red':atsScore<=70?'orange':'green'}}>
          {atsScore<=40?'Needs Work':atsScore<=70?'Getting There':'Strong Resume'}
        </div>
        {atsSuggestions.length>0 && (
          <ul style={{textAlign:'left', display:'inline-block', marginTop:'8px'}}>
            {atsSuggestions.map((s,i)=><li key={i}>{s}</li>)}
          </ul>
        )}
      </div>
      <div id="resume-content" className={`resume-paper template-${template.toLowerCase()}`} style={{ maxWidth: '860px', margin: '0 auto', fontFamily: 'Georgia, Times New Roman, serif', color: '#000' }}>
        {template === 'Modern' ? (
          <div className="modern-container" style={{display:'flex'}}>
            <aside className="sidebar" style={{width:'200px',padding:'16px',background:'var(--accent-color)',color:'#fff'}}>
              {safeData.personal && safeData.personal.name && (
                <div className="resume-section personal">
                  <h1 style={{ fontSize: '32px', marginBottom: '8px', textAlign: 'center', fontFamily: 'Georgia, Times New Roman, serif', letterSpacing: '0.02em' }}>{safeData.personal.name}</h1>
                  {safeData.personal.email || safeData.personal.phone || safeData.personal.location ? (
                    <p className="contact-line" style={{ margin: '4px 0', textAlign: 'center' }}>
                      {safeData.personal.email} {safeData.personal.phone && `| ${safeData.personal.phone}`} {safeData.personal.location && `| ${safeData.personal.location}`}
                    </p>
                  ) : null}
                </div>
              )}
              {safeData.skills && (
                <div className="resume-section skills">
                  <h2 style={{ fontSize: '18px', marginTop: '24px' }}>Skills</h2>
                  {Object.entries(safeData.skills).map(([cat,arr])=> arr && arr.length>0 && (
                    <div key={cat} className="skill-group">
                      <h4 style={{margin:'4px 0'}}>{cat==='technical'? 'Technical' : cat==='soft'? 'Soft' : 'Tools'}:</h4>
                      <div className="tech-list">
                        {arr.map(s=><span key={s} className="tag" style={{background:'#fff',color:'#000'}}>{s}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {(safeData.links && (safeData.links.github || safeData.links.linkedin)) && (
                <div className="resume-section links">
                  <h2 style={{ fontSize: '18px', marginTop: '24px' }}>Links</h2>
                  {safeData.links.github && <p>GitHub: {safeData.links.github}</p>}
                  {safeData.links.linkedin && <p>LinkedIn: {safeData.links.linkedin}</p>}
                </div>
              )}
            </aside>
            <div className="main" style={{flex:1,padding:'16px'}}>
              {safeData.summary && (
                <section className="resume-section summary">
                  <h2 style={{ fontSize: '20px', marginTop: '0' }}>Summary</h2>
                  <p>{safeData.summary}</p>
                </section>
              )}
              {safeData.experience && safeData.experience.length > 0 && (
                <section className="resume-section experience">
                  <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Experience</h2>
                  {safeData.experience.map((e,i)=>(
                    <div key={i} className="experience-item">
                      <p>{e.role} at {e.company} {e.years && `(${e.years})`}</p>
                      {e.details && <p>{e.details}</p>}
                    </div>
                  ))}
                </section>
              )}
              {safeData.education && safeData.education.length > 0 && (
                <section className="resume-section education">
                  <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Education</h2>
                  {safeData.education.map((e,i)=>(
                    <p key={i}>{e.degree} {e.school} {e.years}</p>
                  ))}
                </section>
              )}
              {safeData.projects && safeData.projects.length > 0 && (
                <section className="resume-section projects">
                  <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Projects</h2>
                  {safeData.projects.map((p,i)=>(
                    <div key={i} className="project-card">
                      <h3>{p.name}</h3>
                      <p>{p.description}</p>
                      {p.techStack && p.techStack.length > 0 && (
                        <div className="tech-list">
                          {p.techStack.map(t=> <span key={t} className="tag">{t}</span>)}
                        </div>
                      )}
                      <div className="links">
                        {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">Live</a>}
                        {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{marginLeft:'8px'}}>GitHub</a>}
                      </div>
                    </div>
                  ))}
                </section>
              )}
            </div>
          </div>
        ) : (
          <>         
            {safeData.personal && safeData.personal.name && (
              <section className="resume-section personal">
                <h1 style={{ fontSize: '42px', marginBottom: '8px', textAlign: 'center', fontFamily: 'Georgia, Times New Roman, serif', letterSpacing: '0.02em' }}>{safeData.personal.name}</h1>
                {safeData.personal.email || safeData.personal.phone || safeData.personal.location ? (
                  <p className="contact-line" style={{ margin: '4px 0', textAlign: 'center' }}>
                    {safeData.personal.email} {safeData.personal.phone && `| ${safeData.personal.phone}`} {safeData.personal.location && `| ${safeData.personal.location}`}
                  </p>
                ) : null}
              </section>
            )}
            {safeData.summary && (
              <section className="resume-section summary">
                <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Summary</h2>
                <p>{safeData.summary}</p>
              </section>
            )}
            {safeData.experience && safeData.experience.length > 0 && (
              <section className="resume-section experience">
                <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Experience</h2>
                {safeData.experience.map((e,i)=>(
                  <div key={i} className="experience-item">
                    <p>{e.role} at {e.company} {e.years && `(${e.years})`}</p>
                    {e.details && <p>{e.details}</p>}
                  </div>
                ))}
              </section>
            )}
            {safeData.education && safeData.education.length > 0 && (
              <section className="resume-section education">
                <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Education</h2>
                {safeData.education.map((e,i)=>(
                  <p key={i}>{e.degree} {e.school} {e.years}</p>
                ))}
              </section>
            )}
            {safeData.projects && safeData.projects.length > 0 && (
              <section className="resume-section projects">
                <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Projects</h2>
                {safeData.projects.map((p,i)=>(
                  <div key={i} className="project-card">
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    {p.techStack && p.techStack.length > 0 && (
                      <div className="tech-list">
                        {p.techStack.map(t=> <span key={t} className="tag">{t}</span>)}
                      </div>
                    )}
                    <div className="links">
                      {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">Live</a>}
                      {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" style={{marginLeft:'8px'}}>GitHub</a>}
                    </div>
                  </div>
                ))}
              </section>
            )}
            {safeData.skills && (
              <section className="resume-section skills">
                <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Skills</h2>
                {Object.entries(safeData.skills).map(([cat,arr])=> arr && arr.length>0 && (
                  <div key={cat} className="skill-group">
                    <h4 style={{margin:'4px 0'}}>{cat==='technical'? 'Technical' : cat==='soft'? 'Soft' : 'Tools'}:</h4>
                    <div className="tech-list">
                      {arr.map(s=><span key={s} className="tag">{s}</span>)}
                    </div>
                  </div>
                ))}
              </section>
            )}
            {(safeData.links && (safeData.links.github || safeData.links.linkedin)) && (
              <section className="resume-section links">
                <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Links</h2>
                {safeData.links.github && <p>GitHub: {safeData.links.github}</p>}
                {safeData.links.linkedin && <p>LinkedIn: {safeData.links.linkedin}</p>}
              </section>
            )}
          </>
        )}
      </div>
      <style jsx>{`
        .resume-paper {
          background: #fff;
          border: 1px solid #d9dfdc;
          border-radius: 12px;
          box-shadow: 0 12px 30px rgba(12, 32, 26, 0.08);
          padding: 28px 34px;
          line-height: 1.55;
        }

        .resume-paper .resume-section {
          margin-bottom: 18px;
        }

        .resume-paper .resume-section h2 {
          text-transform: uppercase;
          letter-spacing: 0.06em;
          font-size: 0.95rem !important;
          border-bottom: 1px solid #cfd7d3;
          padding-bottom: 4px;
          margin-bottom: 8px;
        }

        .resume-paper .contact-line {
          font-size: 0.95rem;
          color: #2e3c37;
        }

        .resume-paper .experience-item {
          margin-bottom: 10px;
        }

        .resume-paper .project-card {
          border: 1px solid #dbe2de;
          border-radius: 10px;
          padding: 10px 12px;
          margin: 10px 0;
          background: #fcfdfd;
        }

        .resume-paper .project-card h3 {
          margin: 0 0 4px;
          font-size: 1.05rem;
        }

        .resume-paper .tag {
          background: #edf3f0;
          border: 1px solid #d1dbd6;
          font-size: 0.8rem;
        }

        .resume-paper .links a {
          color: #0f5440;
          text-decoration: none;
          font-weight: 600;
        }

        .resume-paper .links a:hover {
          text-decoration: underline;
        }

        .resume-paper.template-modern .sidebar h2,
        .resume-paper.template-modern .sidebar h4,
        .resume-paper.template-modern .sidebar p {
          color: #fff !important;
        }

        .resume-paper.template-modern .sidebar .resume-section h2 {
          border-bottom-color: rgba(255, 255, 255, 0.45);
        }

        @media (max-width: 720px) {
          .resume-paper {
            padding: 18px;
          }
        }
      `}</style>
    </div>
  );
}
