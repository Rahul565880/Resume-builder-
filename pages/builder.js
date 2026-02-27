import React, { useState, useEffect } from 'react';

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
const ACTION_VERBS = ['Built','Developed','Designed','Implemented','Led','Improved','Created','Optimized','Automated'];

export default function Builder() {
  const [personal, setPersonal] = useState({ name: '', email: '', phone: '', location: '' });
  const [summary, setSummary] = useState('');
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);

  // skills grouped into categories
  const [skills, setSkills] = useState({
    technical: [],
    soft: [],
    tools: []
  });
  const [skillInputs, setSkillInputs] = useState({ technical:'', soft:'', tools:'' });

  const [links, setLinks] = useState({ github: '', linkedin: '' });

  const [template, setTemplate] = useState(TEMPLATES[0]);
  const [color, setColor] = useState(COLORS[0].value);

  const [score, setScore] = useState(0);
  const [suggestions, setSuggestions] = useState([]);
  const [improvements, setImprovements] = useState([]);
  const [suggestingSkills, setSuggestingSkills] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const d = JSON.parse(stored);
      setPersonal(d.personal || personal);
      setSummary(d.summary || summary);
      setEducation(d.education || education);
      setExperience(d.experience || experience);
      if (d.projects) {
        setProjects(d.projects.map(p=>({ techStack: [], expanded: false, ...p })));
      } else {
        setProjects(projects);
      }
      if (d.skills) {
        if (typeof d.skills === 'string') {
          setSkills({ technical: d.skills.split(',').map(s=>s.trim()).filter(Boolean), soft: [], tools: [] });
        } else {
          setSkills(d.skills);
        }
      }
      setLinks(d.links || links);
    }
    const tmpl = localStorage.getItem(TEMPLATE_KEY);
    if (tmpl && TEMPLATES.includes(tmpl)) setTemplate(tmpl);
    const col = localStorage.getItem(COLOR_KEY);
    if (col) setColor(col);
  }, []);

  useEffect(() => {
    // strip internal helper fields before saving
    const cleanProjects = projects.map(p=>{
      const copy = { ...p };
      delete copy._techInput;
      return copy;
    });
    const payload = { personal, summary, education, experience, projects: cleanProjects, skills, links };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    computeScore(payload);
  }, [personal, summary, education, experience, projects, skills, links]);

  useEffect(() => {
    localStorage.setItem(TEMPLATE_KEY, template);
  }, [template]);
  useEffect(() => {
    document.documentElement.style.setProperty('--accent-color', color);
    localStorage.setItem(COLOR_KEY, color);
  }, [color]);

  function addEntry(setter, arr, initial = {}) {
    setter([...arr, initial]);
  }

  function computeScore(data) {
    let s = 0;
    const hasName = data.personal && data.personal.name;
    const hasEmail = data.personal && data.personal.email;
    const hasPhone = data.personal && data.personal.phone;
    const hasLinked = data.links && data.links.linkedin;
    const hasGithub = data.links && data.links.github;
    const summaryText = (data.summary||'');
    const summaryLen = summaryText.length;
    const actionVerbRegex = /\b(built|led|designed|improved|developed|created|implemented)\b/i;
    const hasAction = actionVerbRegex.test(summaryText);
    const expEntries = data.experience || [];
    const eduEntries = data.education || [];
    const projEntries = data.projects || [];
    let skillsList = [];
    if (data.skills) {
      if (typeof data.skills === 'string') {
        skillsList = data.skills.split(',').map(x=>x.trim()).filter(Boolean);
      } else {
        skillsList = Object.values(data.skills).flat().filter(Boolean);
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
    setScore(s);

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
    setSuggestions(sugg.slice(0,5));

    const impr = [...sugg];
    setImprovements(impr.slice(0,3));
  }

  const Preview = () => (
    <div className={`template-${template.toLowerCase()}`}> 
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
          {typeof skills === 'string' ? (
            <p>{skills}</p>
          ) : (
            Object.entries(skills).map(([cat,arr])=> arr && arr.length>0 && (
              <div key={cat} style={{marginBottom:'4px'}}>
                <strong>{cat==='technical'? 'Technical' : cat==='soft'? 'Soft' : 'Tools'}:</strong> {arr.join(', ')}
              </div>
            ))
          )}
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
    <div className="workspace builder-page" style={{ display: 'flex', flex: 1, gap: '16px' }}>
      <div style={{ flex: 1, paddingRight: '16px', overflowY: 'auto' }}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
          <button className="btn-danger" onClick={() => {
          localStorage.removeItem(STORAGE_KEY);
          window.location.reload();
        }}>Clear Data</button>
          <button className="btn-soft" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Back to Top
          </button>
        </div>
        <h2>Personal Info</h2>
        <input
          placeholder="Full name (e.g., Rahul Kumar)"
          value={personal.name}
          onChange={e => setPersonal({ ...personal, name: e.target.value })}
        />
        <input
          placeholder="Professional email (e.g., rahul@email.com)"
          value={personal.email}
          onChange={e => setPersonal({ ...personal, email: e.target.value })}
        />
        <input
          placeholder="Phone number (e.g., +91 98765 43210)"
          value={personal.phone}
          onChange={e => setPersonal({...personal, phone: e.target.value})}
        />
        <input
          placeholder="City, State"
          value={personal.location}
          onChange={e => setPersonal({ ...personal, location: e.target.value })}
        />

        <h2>Summary</h2>
        <textarea
          rows={4}
          style={{ width: '100%' }}
          placeholder="Write a 2-3 line summary with impact, tools, and role focus."
          value={summary}
          onChange={e => setSummary(e.target.value)}
        />

        <h2>Education</h2>
        {education.map((entry, idx) => (
          <div key={idx}>
            <input placeholder="School / College name" value={entry.school || ''} onChange={e => {
              const copy = [...education]; copy[idx].school = e.target.value; setEducation(copy);
            }} />
            <input placeholder="Degree (e.g., B.Tech CSE)" value={entry.degree || ''} onChange={e => {
              const copy = [...education]; copy[idx].degree = e.target.value; setEducation(copy);
            }} />
            <input placeholder="Years (e.g., 2020 - 2024)" value={entry.years || ''} onChange={e => {
              const copy = [...education]; copy[idx].years = e.target.value; setEducation(copy);
            }} />
          </div>
        ))}
        <button onClick={() => addEntry(setEducation, education)}>Add Education</button>

        <h2>Experience</h2>
        {experience.map((entry, idx) => {
          const details = entry.details || '';
          const verbOK = ACTION_VERBS.some(v=>details.startsWith(v));
          const numberOK = /\d|%|k/i.test(details);
          return (
          <div key={idx}>
            <input placeholder="Company name" value={entry.company || ''} onChange={e => {
              const copy = [...experience]; copy[idx].company = e.target.value; setExperience(copy);
            }} />
            <input placeholder="Role / Position" value={entry.role || ''} onChange={e => {
              const copy = [...experience]; copy[idx].role = e.target.value; setExperience(copy);
            }} />
            <input placeholder="Duration (e.g., Jan 2024 - Present)" value={entry.years || ''} onChange={e => {
              const copy = [...experience]; copy[idx].years = e.target.value; setExperience(copy);
            }} />
            <textarea placeholder="Bullet with action + impact (e.g., Built feature improving speed by 30%)." value={details} onChange={e => {
              const copy = [...experience]; copy[idx].details = e.target.value; setExperience(copy);
            }} />
            {!verbOK && details && <small style={{color:'#955'}}>Start with a strong action verb.</small>}
            {!numberOK && details && <small style={{color:'#955'}}>Add measurable impact (numbers).</small>}
          </div>);
        })}
        <button onClick={() => addEntry(setExperience, experience)}>Add Experience</button>

        <h2>Projects</h2>
        {projects.map((entry, idx) => {
          const desc = entry.description || '';
          const verbOK = ACTION_VERBS.some(v=>desc.startsWith(v));
          const numberOK = /\d|%|k/i.test(desc);
          const toggle = () => {
            const copy = [...projects];
            copy[idx].expanded = !copy[idx].expanded;
            setProjects(copy);
          };
          const update = field => e => {
            const copy = [...projects];
            copy[idx][field] = e.target.value;
            setProjects(copy);
          };
          const addTech = tech => {
            const copy = [...projects];
            copy[idx].techStack = copy[idx].techStack || [];
            if (tech && !copy[idx].techStack.includes(tech)) copy[idx].techStack.push(tech);
            setProjects(copy);
          };
          const removeTech = tech => {
            const copy = [...projects];
            copy[idx].techStack = (copy[idx].techStack||[]).filter(t=>t!==tech);
            setProjects(copy);
          };
          return (
          <div key={idx} className="project-entry">
            <div className="project-header" onClick={toggle}>
              <strong>{entry.name || 'New Project'}</strong>
              <button onClick={e=>{e.stopPropagation();
                const copy=[...projects]; copy.splice(idx,1); setProjects(copy);
              }}>Delete</button>
            </div>
            {entry.expanded && (
              <div className="project-body">
                <input placeholder="Project title" value={entry.name||''} onChange={update('name')} />
                <textarea placeholder="Description with measurable result (max 200 chars)." value={desc} maxLength={200} onChange={e => {
                  const copy=[...projects]; copy[idx].description = e.target.value; setProjects(copy);
                }} />
                {!verbOK && desc && <small style={{color:'#955'}}>Start with a strong action verb.</small>}
                {!numberOK && desc && <small style={{color:'#955'}}>Add measurable impact (numbers).</small>}
                <div>
                  <label>Tech Stack:</label>
                  <div className="tag-input">
                    {(entry.techStack||[]).map(t=> (
                      <span key={t} className="tag">{t}<span className="remove" onClick={()=>removeTech(t)}>x</span></span>
                    ))}
                    <input
                      value={entry._techInput||''}
                      onChange={e=>{
                        const copy=[...projects]; copy[idx]._techInput=e.target.value; setProjects(copy);
                      }}
                      onKeyDown={e=>{
                        if(e.key==='Enter'){e.preventDefault(); addTech(entry._techInput); const copy=[...projects]; copy[idx]._techInput=''; setProjects(copy); }
                      }}
                      placeholder="Add tech and press Enter" style={{width:'220px'}}
                    />
                  </div>
                </div>
                <input placeholder="Live URL (https://...)" value={entry.liveUrl||''} onChange={update('liveUrl')} />
                <input placeholder="GitHub URL (https://github.com/...)" value={entry.githubUrl||''} onChange={update('githubUrl')} />
              </div>
            )}
          </div>);
        })}
        <button onClick={() => addEntry(setProjects, projects, { expanded: true, techStack: [] })}>Add Project</button>

        <h2>Skills</h2>
        {['technical','soft','tools'].map(cat=> (
          <div key={cat} style={{marginBottom:'8px'}}>
            <h3>{cat==='technical'? 'Technical Skills' : cat==='soft'? 'Soft Skills' : 'Tools & Technologies'} ({skills[cat].length})</h3>
            <div className="tag-input">
              {skills[cat].map(s=> (
                <span key={s} className="tag">{s}<span className="remove" onClick={()=>{
                  const copy={...skills}; copy[cat]=copy[cat].filter(x=>x!==s); setSkills(copy);
                }}>x</span></span>
              ))}
              <input
                value={skillInputs[cat]||''}
                onChange={e=>setSkillInputs({...skillInputs,[cat]:e.target.value})}
                onKeyDown={e=>{
                  if(e.key==='Enter'){e.preventDefault();
                    const val=skillInputs[cat].trim();
                    if(val){
                      const copy={...skills};
                      if(!copy[cat].includes(val)) copy[cat].push(val);
                      setSkills(copy);
                      setSkillInputs({...skillInputs,[cat]:''});
                    }
                  }
                }}
                placeholder="Add skill and press Enter" style={{width:'220px'}}
              />
            </div>
          </div>
        ))}
        <button disabled={suggestingSkills} onClick={() => {
          setSuggestingSkills(true);
          const suggTECH=["TypeScript","React","Node.js","PostgreSQL","GraphQL"];
          const suggSOFT=["Team Leadership","Problem Solving"];
          const suggTOOLS=["Git","Docker","AWS"];
          setTimeout(()=>{
            setSkills({ technical: [...new Set([...skills.technical,...suggTECH])],
                        soft: [...new Set([...skills.soft,...suggSOFT])],
                        tools: [...new Set([...skills.tools,...suggTOOLS])]});
            setSuggestingSkills(false);
          },1000);
        }}>{suggestingSkills ? 'Loading...' : 'Suggest Skills'}</button>


        <h2>Links</h2>
        <input
          placeholder="GitHub profile URL"
          value={links.github}
          onChange={e => setLinks({ ...links, github: e.target.value })}
        />
        <input
          placeholder="LinkedIn profile URL"
          value={links.linkedin}
          onChange={e => setLinks({ ...links, linkedin: e.target.value })}
        />
      </div>

      <div style={{ flex: 1, paddingLeft: '16px', borderLeft: '1px solid #ddd' }}>
        <h3>Live Preview</h3>
        <div style={{ border: '1px solid #ccc', height: '100%', padding: '8px', overflowY: 'auto' }}>
          <Preview template={template} color={color} />
        </div>
        {/* thumbnail picker */}
        <div style={{ display:'flex', gap:'8px', marginTop:'8px' }}>
          {TEMPLATES.map(t => (
            <div key={t} className={`template-thumb thumb-${t.toLowerCase()}`} onClick={()=>setTemplate(t)}
                 style={{width:60, height:40, border: t===template?'2px solid blue':'1px solid #ccc', position:'relative', cursor:'pointer'}}>
              {t===template && <span style={{position:'absolute', top:2, right:4, color:'blue'}}>✓</span>}
              <span style={{position:'absolute', bottom:2, left:4, fontSize:'8px'}}>{t}</span>
            </div>
          ))}
        </div>
        {/* color picker */}
        <div style={{ display:'flex', gap:'8px', marginTop:'8px', marginBottom:'16px' }}>
          {COLORS.map(c=> (
            <div key={c.name} onClick={()=>setColor(c.value)}
              style={{width:16,height:16,borderRadius:'50%',background:c.value,cursor:'pointer',border: color===c.value ? '2px solid black' : '1px solid #666'}} />
          ))}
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
          {improvements.length > 0 && (
            <div style={{marginTop:'8px'}}>
              <h5>Top 3 Improvements</h5>
              {improvements.map((i,idx)=><p key={idx}>• {i}</p>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

