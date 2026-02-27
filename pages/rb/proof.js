import { useEffect, useState } from 'react';

export default function Proof() {
  const [stepsCompleted, setStepsCompleted] = useState([]);
  const [lovable, setLovable] = useState('');
  const [github, setGithub] = useState('');
  const [deploy, setDeploy] = useState('');

  useEffect(() => {
    const completed = [];
    for (let i = 1; i <= 8; i++) {
      if (localStorage.getItem(`rb_step_${i}_artifact`)) {
        completed.push(i);
      }
    }
    setStepsCompleted(completed);
  }, []);

  const copyFinal = () => {
    const text = `Lovable: ${lovable}\nGitHub: ${github}\nDeploy: ${deploy}`;
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard');
  };

  return (
    <div className="workspace">
      <h1>Proof & Submission</h1>
      <div>
        {Array.from({ length: 8 }, (_, idx) => {
          const step = idx + 1;
          return (
            <div key={step}>
              Step {step}: {stepsCompleted.includes(step) ? '✅' : '❌'}
            </div>
          );
        })}
      </div>
      <div>
        <label>
          Lovable link: <input value={lovable} onChange={e => setLovable(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          GitHub link: <input value={github} onChange={e => setGithub(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          Deploy link: <input value={deploy} onChange={e => setDeploy(e.target.value)} />
        </label>
      </div>
      <button onClick={copyFinal}>Copy Final Submission</button>
    </div>
  );
}
