import React from 'react';

export default function Preview() {
  return (
    <div className="workspace" style={{ padding: '24px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', fontFamily: 'serif', color: '#000' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Your Name</h1>
        <p style={{ margin: '4px 0' }}>Email | Phone | Location</p>
        <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Summary</h2>
        <p>[Summary text goes here]</p>
        <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Experience</h2>
        <p>[Job title at Company, years]</p>
        <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Education</h2>
        <p>[Degree, School]</p>
        <h2 style={{ fontSize: '20px', marginTop: '24px' }}>Skills</h2>
        <p>[Skill, Skill, Skill]</p>
      </div>
    </div>
  );
}
