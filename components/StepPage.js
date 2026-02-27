import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';

export default function StepPage({ stepNumber, title, children }) {
  const router = useRouter();
  const [artifact, setArtifact] = useState(null);
  const [uploaded, setUploaded] = useState(false);

  useEffect(() => {
    // gate: cannot visit step if previous not completed
    const step = Number(stepNumber);
    if (step > 1) {
      const prev = localStorage.getItem(`rb_step_${step - 1}_artifact`);
      if (!prev) {
        router.replace(`/rb/${String(step - 1).padStart(2, '0')}-${getSlug(step - 1)}`);
      }
    }
    // check current for disabling next
    const existing = localStorage.getItem(`rb_step_${step}_artifact`);
    if (existing) {
      setUploaded(true);
    }
  }, []);

  function getSlug(num) {
    const slugs = [
      'problem',
      'market',
      'architecture',
      'hld',
      'lld',
      'build',
      'test',
      'ship'
    ];
    return slugs[num - 1];
  }

  const handleFile = e => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const data = reader.result;
        localStorage.setItem(`rb_step_${stepNumber}_artifact`, data);
        setUploaded(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const goNext = () => {
    if (stepNumber < 8) {
      const next = String(stepNumber + 1).padStart(2, '0');
      router.push(`/rb/${next}-${getSlug(stepNumber + 1)}`);
    } else {
      router.push('/rb/proof');
    }
  };

  return (
    <>
      <div className="workspace">
        <h1>{title}</h1>
        {children}
        <div>
          <label>
            Upload artifact:
            <input type="file" onChange={handleFile} />
          </label>
        </div>
        <button onClick={goNext} disabled={!uploaded}>
          Next
        </button>
      </div>
      <aside className="build-panel">
        <h3>Build panel</h3>
        <textarea rows={6} style={{ width: '100%' }} placeholder="Copy This Into Lovable"></textarea>
        <button>Copy</button>
        <button>Build in Lovable</button>
        <div>
          <button>It Worked</button>
          <button>Error</button>
          <button>Add Screenshot</button>
        </div>
      </aside>
    </>
  );
}
