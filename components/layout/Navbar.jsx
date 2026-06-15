'use client';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './Navbar.module.css';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Jobs', path: '/jobs', dropdown: [
    { label: 'Browse Jobs', path: '/jobs' },
  ]},
  { label: 'Pages', path: '/public/about', dropdown: [
    { label: 'About Us', path: '/public/about' },
    { label: 'Contact Us', path: '/public/contact' },
    { label: 'FAQ', path: '/public/faq' },
  ]},
  { label: 'Employer', path: '/employer/dashboard', dropdown: [
    { label: 'Employer List', path: '/employer/list' },
    { label: 'Employer Single', path: '/employer/single' },
    { label: 'Employer Dashboard', path: '/employer/dashboard' },
    { label: 'Employer Profile', path: '/employer/profile' },
    { label: 'Post Job', path: '/employer/post-job' },
    { label: 'Manage Jobs', path: '/employer/manage-jobs' },
    { label: 'Company Profile', path: '/employer/company-profile' },
    { label: 'Company Settings', path: '/employer/company-settings' },
  ]},
  { label: 'Candidate', path: '/candidate/dashboard', dropdown: [
    { label: 'Candidate Dashboard', path: '/candidate/dashboard' },
    { label: 'Edit Profile', path: '/candidate/edit-profile' },
    { label: 'Build Resume', path: '/candidate/build-resume' },
    { label: 'Download CV', path: '/candidate/download-cv' },
    { label: 'View Public Profile', path: '/candidate/public-profile' },
    { label: 'My Job Applications', path: '/candidate/my-applications' },
    { label: 'My Favourite Jobs', path: '/candidate/favourites' },
    { label: 'Job Alerts', path: '/candidate/job-alert' },
    { label: 'Manage Resume', path: '/candidate/manage-resume' },
    { label: 'My Messages', path: '/candidate/my-messages' },
    { label: 'My Followings', path: '/candidate/my-followings' },
    { label: 'Packages', path: '/candidate/packages' },
    { label: 'Payment History', path: '/candidate/payment-history' },
  ]},
  { label: 'Contact Us', path: '/public/contact' },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [openIdx, setOpenIdx] = useState(-1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState([]);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem('user') || 'null');
    const t = localStorage.getItem('token');
    setUser(u);
    setToken(t);
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
    setUser(null);
    setToken(null);
    router.push('/');
  };

  const isEmployer = user?.role === 'recruiter';
  const isCandidate = user?.role === 'user';

  const filteredNavItems = navItems.filter(item => {
    if (item.label === 'Employer' && !isEmployer) return false;
    if (item.label === 'Candidate' && !isCandidate) return false;
    return true;
  });

  return (
    <header
      className={styles.header}
      style={{
        background: '#fff',
        borderBottom: '1px solid #f1f5f9',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
        left: 0,
        position: 'fixed',
        right: 0,
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        className={styles.headerInner}
        style={{
          alignItems: 'center',
          display: 'flex',
          height: 72,
          justifyContent: 'space-between',
          margin: '0 auto',
          maxWidth: 1280,
          padding: '0 24px',
        }}
      >
        {/* Logo */}
        <Link href="/" className={styles.logo} style={{ alignItems: 'center', display: 'flex', gap: 12, textDecoration: 'none' }}>
          <div className={styles.logoIcon} style={{ height: 40, position: 'relative', width: 48 }}>
            <div className={`${styles.logoShape} ${styles.logoShape1}`} style={{ background: '#fde047', borderRadius: 6, bottom: 0, height: 28, left: 0, position: 'absolute', transform: 'rotate(45deg)', width: 28 }} />
            <div className={`${styles.logoShape} ${styles.logoShape2}`} style={{ background: '#4ade80', borderRadius: 6, bottom: 0, height: 28, left: 10, opacity: 0.9, position: 'absolute', transform: 'rotate(45deg) translate(2px, -2px)', width: 28 }} />
            <div className={`${styles.logoShape} ${styles.logoShape3}`} style={{ background: '#06b6d4', borderRadius: 6, bottom: 0, height: 28, left: 20, opacity: 0.9, position: 'absolute', transform: 'rotate(45deg) translate(4px, -4px)', width: 28 }} />
          </div>
          <div>
            <div className={styles.logoText} style={{ color: '#1a9bc0', fontFamily: 'Georgia, serif', fontSize: 20, fontWeight: 800, letterSpacing: 1 }}>NMK <span>GLOBAL</span></div>
            <div className={styles.logoTagline} style={{ color: '#9ca3af', fontSize: 9, letterSpacing: 3, textTransform: 'uppercase' }}>incorporated</div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className={`${styles.nav} desktop-nav`} style={{ alignItems: 'center', display: 'flex', gap: 4 }}>
          {filteredNavItems.map((item, i) => (
            <div key={i} className={styles.navItemWrap} style={{ position: 'relative' }}
              onMouseEnter={() => item.dropdown && setOpenIdx(i)}
              onMouseLeave={() => setOpenIdx(-1)}>
              <Link href={item.dropdown ? '#' : item.path}
                onClick={(e) => { if (item.dropdown) e.preventDefault(); }}
                className={`${styles.navLink}${openIdx === i ? ' ' + styles.navLinkActive : ''}`}
                style={{
                  alignItems: 'center',
                  background: openIdx === i ? '#f0fdfa' : 'transparent',
                  borderRadius: 8,
                  color: '#4b5563',
                  cursor: 'pointer',
                  display: 'flex',
                  fontSize: 14,
                  fontWeight: 500,
                  gap: 4,
                  padding: '8px 14px',
                  textDecoration: 'none',
                }}>
                {item.label}
                {item.dropdown && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"/></svg>}
              </Link>
              {item.dropdown && openIdx === i && (
                <div
                  className={styles.dropdown}
                  style={{
                    background: '#fff',
                    border: '1px solid #f1f5f9',
                    borderRadius: 12,
                    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.12)',
                    left: 0,
                    maxHeight: 420,
                    minWidth: 220,
                    overflowY: 'auto',
                    padding: '6px 0',
                    position: 'absolute',
                    top: '100%',
                    zIndex: 99,
                  }}
                >
                  {item.dropdown.map((sub, j) => (
                    <Link key={j} href={sub.path}
                      onClick={() => setOpenIdx(-1)}
                      className={styles.dropdownLink}
                      style={{
                        background: 'transparent',
                        color: '#4b5563',
                        display: 'block',
                        fontSize: 13,
                        padding: '9px 16px',
                        textDecoration: 'none',
                      }}>
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Actions */}
        <div className={styles.actions} style={{ alignItems: 'center', display: 'flex', gap: 10 }}>
          {user && token ? (
            <div className={styles.profileWrap}
              onMouseEnter={() => setProfileMenuOpen(true)}
              onMouseLeave={() => setProfileMenuOpen(false)}>
              <button
                onClick={() => router.push(user.role === 'recruiter' ? '/employer/dashboard' : '/candidate/dashboard')}
                className={styles.profileBtn}>
                <div className={styles.avatar}>
                  {user.email ? user.email[0].toUpperCase() : 'U'}
                </div>
                <span className={styles.profileName}>
                  {user.email || (user.role === 'recruiter' ? 'Employer' : 'Candidate')}
                </span>
              </button>
              {profileMenuOpen && (
                <div className={styles.profileMenu}>
                  <div className={styles.profileMenuHeader}>
                    <div className={styles.profileMenuName}>{user.email || 'User'}</div>
                    <div className={styles.profileMenuRole}>{user.role === 'recruiter' ? 'Employer Account' : 'Candidate Account'}</div>
                  </div>
                  <Link href={user.role === 'recruiter' ? '/employer/dashboard' : '/candidate/dashboard'}
                    onClick={() => setProfileMenuOpen(false)}
                    className={styles.profileMenuLink}>Dashboard</Link>
                  <button onClick={handleLogout}
                    className={styles.profileMenuLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/auth/login" className={styles.authSignIn} style={{ border: '2px solid #06b6d4', borderRadius: 999, color: '#06b6d4', fontSize: 13, fontWeight: 700, padding: '8px 20px', textDecoration: 'none' }}>Sign in</Link>
              <Link href="/auth/signup" className={styles.authRegister} style={{ background: '#22c55e', borderRadius: 999, color: '#fff', fontSize: 13, fontWeight: 700, padding: '8px 20px', textDecoration: 'none' }}>Register</Link>
            </>
          )}
          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`${styles.mobileToggle} mobile-menu-btn`}
            style={{ background: 'none', border: 0, cursor: 'pointer', display: 'none', padding: 8 }}
          >
            <svg width="20" height="20" fill="none" stroke="#4b5563" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}/></svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {filteredNavItems.map((item, i) => (
            <div key={i}>
              <div onClick={() => {
                if (!item.dropdown) { router.push(item.path); setMenuOpen(false); }
                else setMobileOpen(p => p.includes(i) ? p.filter(x => x !== i) : [...p, i]);
              }}
                className={styles.mobileItem}>
                {item.label}
              </div>
              {item.dropdown && mobileOpen.includes(i) && item.dropdown.map((sub, j) => (
                <Link key={j} href={sub.path} onClick={() => setMenuOpen(false)}
                  className={styles.mobileSubLink}>
                  {sub.label}
                </Link>
              ))}
            </div>
          ))}
          <div className={styles.mobileActions}>
            {user && token ? (
              <>
                <Link href={user.role === 'recruiter' ? '/employer/dashboard' : '/candidate/dashboard'}
                  onClick={() => setMenuOpen(false)}
                  className={styles.mobileDashboard}>Dashboard</Link>
                <button onClick={() => { handleLogout(); setMenuOpen(false); }}
                  className={styles.mobileLogout}>Logout</button>
              </>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setMenuOpen(false)}
                  className={styles.mobileSignIn}>Sign in</Link>
                <Link href="/auth/signup" onClick={() => setMenuOpen(false)}
                  className={styles.mobileRegister}>Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
