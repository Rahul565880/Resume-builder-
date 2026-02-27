import { useRouter } from 'next/router';
import React from 'react';

export default function Home() {
  const router = useRouter();
  const start = () => {
    router.push('/builder');
  };

  return (
    <div className="workspace" style={{ textAlign: 'center', paddingTop: '100px' }}>
      <h1>Build a Resume That Gets Read.</h1>
      <button onClick={start} style={{ fontSize: '18px', padding: '12px 24px', marginTop: '24px' }}>
        Start Building
      </button>
    </div>
  );
}
