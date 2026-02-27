import { useRouter } from 'next/router';
import Link from 'next/link';
import React from 'react';

export default function Layout({ children }) {
  const router = useRouter();
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/builder', label: 'Builder' },
    { href: '/preview', label: 'Preview' },
    { href: '/resume', label: 'Resume' },
    { href: '/jobs', label: 'Jobs' },
    { href: '/analyze', label: 'Analyze' },
    { href: '/applications', label: 'Applications' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/settings', label: 'Settings' },
    { href: '/proof', label: 'Proof' },
  ];

  let pageTitle = '';
  switch (router.pathname) {
    case '/':
      pageTitle = 'Home';
      break;
    case '/jobs':
      pageTitle = 'Jobs';
      break;
    case '/analyze':
      pageTitle = 'Analyze';
      break;
    case '/resume':
      pageTitle = 'Resume';
      break;
    case '/applications':
      pageTitle = 'Applications';
      break;
    case '/dashboard':
      pageTitle = 'Dashboard';
      break;
    case '/settings':
      pageTitle = 'Settings';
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
    default: {
      const stepMatch = router.pathname.match(/\/rb\/(\d{2})/);
      if (stepMatch) {
        pageTitle = `Project 3 - Step ${parseInt(stepMatch[1], 10)} of 8`;
      } else if (router.pathname === '/rb/proof') {
        pageTitle = 'Project 3 - Proof';
      }
    }
  }

  return (
    <div className="container">
      <div className="topbar">
        <div className="brand-wrap">
          <Link href="/" className="brand-link">
            AI Resume Builder
          </Link>
        </div>
        <nav className="nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={router.pathname === item.href ? 'active' : ''}
            >
              {item.label}
            </Link>
          ))}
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
