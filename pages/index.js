import { useRouter } from 'next/router';
import React from 'react';

export default function Home() {
  const router = useRouter();
  const start = () => {
    router.push('/builder');
  };

  return (
    <div className="workspace home-hero">
      <h1>Build a Resume That Gets Read and Shortlisted.</h1>
      <p>Create a job-ready resume in minutes with smart suggestions and ATS-focused formatting.</p>
      <button onClick={start}>
        Start Building
      </button>

      <style jsx>{`
        .home-hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 70vh;
          padding: 24px;
        }

        h1 {
          font-size: clamp(2.2rem, 5.5vw, 5rem);
          line-height: 1.08;
          margin: 0;
          max-width: 1000px;
          font-weight: 800;
          color: #000;
        }

        p {
          margin: 16px 0 0;
          font-size: clamp(1.05rem, 1.8vw, 1.45rem);
          line-height: 1.45;
          max-width: 760px;
          color: #1d2f2a;
        }

        button {
          margin-top: 28px;
          font-size: clamp(1.2rem, 2.6vw, 2rem);
          padding: 16px 34px;
          border-radius: 12px;
          font-weight: 700;
          color: #000;
          background: #fff;
          border: 2px solid #000;
        }
      `}</style>
    </div>
  );
}
