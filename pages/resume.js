export default function ResumePage() {
  return (
    <div className="workspace" style={{ padding: '24px' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Resume Workspace</h1>
      <p style={{ fontSize: '1.05rem', color: '#2f4b43', maxWidth: '700px' }}>
        Build and refine your resume content in the Builder, then open Preview to export a polished,
        ATS-friendly version.
      </p>
      <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
        <a href="/builder"><button className="btn-soft">Go to Builder</button></a>
        <a href="/preview"><button>Open Preview</button></a>
      </div>
    </div>
  );
}
