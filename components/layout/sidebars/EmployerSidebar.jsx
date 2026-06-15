'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
  { icon: 'D', label: 'Dashboard', path: '/employer/dashboard' },
  { icon: 'EP', label: 'Employer Profile', path: '/employer/profile' },
  { icon: 'A', label: 'Edit Account Details', path: '/employer/company-settings' },
  { icon: 'CP', label: 'Company Profile', path: '/employer/company-profile' },
  { icon: '+', label: 'Post a Job', path: '/employer/post-job' },
  { icon: 'J', label: 'Manage Jobs', path: '/employer/manage-jobs' },
  { icon: 'PK', label: 'Packages', path: '#' },
  { icon: 'P', label: 'Payment History', path: '#' },
  { icon: 'M', label: 'Company Messages', path: '#' },
  { icon: 'F', label: 'Company Followers', path: '#' },
  { icon: 'L', label: 'Logout', path: '/' },
];

export default function EmployerSidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="sidebar"
      style={{
        width: 260,
        flexShrink: 0,
        background: '#fff',
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        boxShadow: '0 12px 26px rgba(15, 23, 42, 0.04)',
        height: 'fit-content',
        overflow: 'hidden',
      }}
    >
      <div
        className="sidebar__header sidebar__header--employer"
        style={{
          background: 'linear-gradient(135deg, #1a9bc0, #0891b2)',
          color: '#fff',
          padding: 20,
          textAlign: 'center',
        }}
      >
        <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', margin: '0 auto 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, fontWeight: 700 }}>G</div>
        <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px' }}>Gopikiran</h3>
        <p style={{ fontSize: 12, opacity: 0.9, margin: '0 0 10px' }}>gopi.kiran@nmkglobalinc.com</p>
        <span style={{ display: 'inline-block', padding: '4px 12px', background: 'rgba(255,255,255,0.2)', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>Premium Employer</span>
      </div>
      <ul className="sidebar__nav" style={{ listStyle: 'none', margin: 0, padding: '8px 0' }}>
        {NAV_LINKS.map((link) => {
          const isActive = pathname === link.path;
          return (
            <li key={`${link.label}-${link.path}`} style={{ borderBottom: '1px solid #f3f4f6' }}>
              <Link
                href={link.path}
                className={`sidebar__nav-link ${isActive ? 'is-active' : ''}`}
                style={{
                  alignItems: 'center',
                  background: isActive ? '#eff6ff' : 'transparent',
                  borderLeft: `3px solid ${isActive ? '#2563eb' : 'transparent'}`,
                  color: isActive ? '#2563eb' : '#4b5563',
                  display: 'flex',
                  fontSize: 14,
                  fontWeight: isActive ? 700 : 500,
                  gap: 12,
                  padding: '12px 20px',
                  textDecoration: 'none',
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 800, minWidth: 20 }}>{link.icon}</span>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
