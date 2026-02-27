import { useRouter } from 'next/router';
import Link from 'next/link';
import React from 'react';

export default function Layout({ children }) {
  const router = useRouter();

  // determine headline for context header
  let pageTitle = '';
  switch (router.pathname) {
    case '/':
      pageTitle = '';
      break;
    case '/builder':
      pageTitle = 'Builder';
      break;
    case '/preview':
      pageTitle = 'Preview';
      break;
    case '/proof':
      pageTitle = 'Proof';
      break;
    default:
      // fall back to old rb steps if present
      const stepMatch = router.pathname.match(/\/rb\/(\d{2})/);
      if (stepMatch) {
        pageTitle = `Project 3 — Step ${parseInt(stepMatch[1], 10)} of 8`;
      } else if (router.pathname === '/rb/proof') {
        pageTitle = 'Project 3 — Proof';
      }
  }

  return (
    <div className="container">
      <div className="topbar">
        <div>
          <Link href="/" style={{ color: 'white', fontWeight: 'bold', textDecoration: 'none' }}>
            AI Resume Builder
          </Link>
        </div>
        <nav className="nav">
          <Link href="/builder" className={router.pathname === '/builder' ? 'active' : ''}>
            Builder
          </Link>
          <Link href="/preview" className={router.pathname === '/preview' ? 'active' : ''}>
            Preview
          </Link>
          <Link href="/proof" className={router.pathname === '/proof' ? 'active' : ''}>
            Proof
          </Link>
        </nav>
        <div className="status-badge">In Progress</div>
      </div>
      {pageTitle && <div className="context-header">{pageTitle}</div>}
      <div className="main-content">{children}</div>
      {router.pathname === '/proof' && (
        <footer className="proof-footer">
          AI Resume Builder Final Proof Submission
        </footer>
      )}
    </div>
  );
}
