'use client';

import { useMemo, useState } from 'react';
import {
  Award,
  BriefcaseBusiness,
  CalendarDays,
  Camera,
  CheckCircle2,
  Clock3,
  Globe,
  Languages,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Save,
  ShieldCheck,
  Star,
  Upload,
  UserRound,
  Users,
} from 'lucide-react';
import EmployerSidebar from '../layout/sidebars/EmployerSidebar';
import styles from './EmployerProfilePage.module.css';

const initialProfile = {
  fullName: 'Gopikiran Reddy',
  jobTitle: 'Talent Acquisition Manager',
  email: 'gopi.kiran@nmkglobalinc.com',
  phone: '+1 555 123 4567',
  location: 'New York, United States',
  timezone: 'Eastern Time',
  department: 'Human Resources',
  hiringRole: 'Primary recruiter',
  experience: '8 years',
  languages: 'English, Hindi, Telugu',
  linkedin: 'https://linkedin.com/in/gopikiran',
  portfolio: 'https://nmkglobalinc.com/team',
  bio:
    'I lead hiring for product, engineering, design, and operations roles. My focus is building a clear interview process, fast candidate feedback, and long-term talent relationships.',
  specialties: ['Technical hiring', 'Executive search', 'Campus hiring', 'Diversity hiring'],
  responseTime: 'Within 24 hours',
  interviewMode: 'Video, phone, and in-person',
  availability: 'Mon - Fri, 9:00 AM - 6:00 PM',
  profileVisibility: 'Public to candidates',
  verificationStatus: 'Verified',
  twoFactorEnabled: true,
};

const activity = [
  { title: 'Shortlisted 12 candidates', meta: 'Senior UI/UX Designer | Today' },
  { title: 'Posted 3 active jobs', meta: 'Engineering and product teams' },
  { title: 'Average response time improved', meta: '24 hours this month' },
];

const openRoles = [
  { title: 'Senior UI/UX Designer', applicants: 24, status: 'Active' },
  { title: 'Full Stack Developer', applicants: 18, status: 'Active' },
  { title: 'Product Manager', applicants: 31, status: 'Paused' },
];

function ProfileCompleteness({ profile }) {
  const fields = [
    profile.fullName,
    profile.jobTitle,
    profile.email,
    profile.phone,
    profile.location,
    profile.bio,
    profile.linkedin,
    profile.specialties.length,
  ];
  const complete = fields.filter(Boolean).length;
  const percent = Math.round((complete / fields.length) * 100);

  return (
    <div className={styles.completeness}>
      <div className={styles.completenessTop}>
        <span>Profile completeness</span>
        <strong>{percent}%</strong>
      </div>
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default function EmployerProfilePage() {
  const [profile, setProfile] = useState(initialProfile);
  const [savedProfile, setSavedProfile] = useState(initialProfile);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const initials = useMemo(() => {
    return savedProfile.fullName
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  }, [savedProfile.fullName]);

  function updateField(field, value) {
    setProfile((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setMessage('');
  }

  function updateSpecialty(index, value) {
    setProfile((current) => {
      const next = [...current.specialties];
      next[index] = value;
      return { ...current, specialties: next };
    });
  }

  function handleAvatarUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setMessage('Profile photo must be PNG, JPG, or WEBP.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Profile photo must be 5MB or smaller.');
      return;
    }

    setAvatarPreview(URL.createObjectURL(file));
    setMessage('');
  }

  function validate() {
    const nextErrors = {};
    ['fullName', 'jobTitle', 'email', 'phone', 'location', 'bio'].forEach((field) => {
      if (!String(profile[field]).trim()) nextErrors[field] = 'Required';
    });

    if (profile.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) {
      nextErrors.email = 'Enter a valid email';
    }

    return nextErrors;
  }

  function saveProfile() {
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setMessage('Please complete the required employer profile fields.');
      return;
    }

    setSavedProfile(profile);
    setMessage('Employer profile saved successfully.');
  }

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <EmployerSidebar />

        <main className={styles.main}>
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>Employer Profile</h1>
              <p className={styles.subtitle}>Manage your recruiter identity, hiring preferences, and candidate contact details.</p>
            </div>
            <span className={styles.verifiedBadge}>
              <ShieldCheck size={16} />
              {savedProfile.verificationStatus}
            </span>
          </div>

          <div className={styles.hero}>
            <div className={styles.avatarWrap}>
              <div className={styles.avatar}>
                {avatarPreview ? <img src={avatarPreview} alt={profile.fullName} /> : initials}
              </div>
              <label className={styles.avatarBtn}>
                <Camera size={16} />
                Update Photo
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleAvatarUpload} />
              </label>
            </div>

            <div className={styles.heroInfo}>
              <div className={styles.heroNameRow}>
                <h2>{savedProfile.fullName}</h2>
                <span>{savedProfile.hiringRole}</span>
              </div>
              <p>{savedProfile.jobTitle} at NMK Global Inc.</p>
              <div className={styles.heroMeta}>
                <span><MapPin size={15} />{savedProfile.location}</span>
                <span><Clock3 size={15} />{savedProfile.responseTime}</span>
                <span><BriefcaseBusiness size={15} />{savedProfile.department}</span>
              </div>
            </div>

            <ProfileCompleteness profile={savedProfile} />
          </div>

          <div className={styles.statsGrid}>
            {[
              [Users, 'Candidates contacted', '342'],
              [MessageSquare, 'Response rate', '92%'],
              [CalendarDays, 'Interviews scheduled', '58'],
              [Star, 'Candidate rating', '4.8/5'],
            ].map(([Icon, label, value]) => (
              <article key={label} className={styles.statCard}>
                <Icon size={22} />
                <span>{label}</span>
                <strong>{value}</strong>
              </article>
            ))}
          </div>

          <div className={styles.contentGrid}>
            <div className={styles.formStack}>
              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2>Personal Details</h2>
                  <UserRound size={22} />
                </div>
                <div className={styles.fieldsGrid}>
                  {[
                    ['fullName', 'Full Name', 'text'],
                    ['jobTitle', 'Job Title', 'text'],
                    ['email', 'Email Address', 'email'],
                    ['phone', 'Phone Number', 'tel'],
                    ['location', 'Location', 'text'],
                    ['timezone', 'Timezone', 'text'],
                    ['department', 'Department', 'text'],
                    ['experience', 'Recruiting Experience', 'text'],
                  ].map(([field, label, type]) => (
                    <label key={field} className={styles.fieldGroup}>
                      <span>{label}</span>
                      <input
                        type={type}
                        value={profile[field]}
                        onChange={(event) => updateField(field, event.target.value)}
                        className={styles.fieldInput}
                      />
                      {errors[field] && <em>{errors[field]}</em>}
                    </label>
                  ))}
                </div>
              </section>

              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2>Recruiter Bio & Expertise</h2>
                  <Award size={22} />
                </div>
                <label className={styles.fieldGroup}>
                  <span>Professional Bio</span>
                  <textarea
                    rows={5}
                    value={profile.bio}
                    onChange={(event) => updateField('bio', event.target.value)}
                    className={styles.fieldTextarea}
                  />
                  {errors.bio && <em>{errors.bio}</em>}
                </label>
                <div className={styles.specialtyGrid}>
                  {profile.specialties.map((specialty, index) => (
                    <label key={index} className={styles.fieldGroup}>
                      <span>Specialty {index + 1}</span>
                      <input
                        value={specialty}
                        onChange={(event) => updateSpecialty(index, event.target.value)}
                        className={styles.fieldInput}
                      />
                    </label>
                  ))}
                </div>
              </section>

              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2>Hiring Preferences</h2>
                  <BriefcaseBusiness size={22} />
                </div>
                <div className={styles.fieldsGrid}>
                  {[
                    ['hiringRole', 'Hiring Role'],
                    ['responseTime', 'Candidate Response Time'],
                    ['interviewMode', 'Interview Mode'],
                    ['availability', 'Availability'],
                    ['languages', 'Languages'],
                    ['profileVisibility', 'Profile Visibility'],
                  ].map(([field, label]) => (
                    <label key={field} className={styles.fieldGroup}>
                      <span>{label}</span>
                      <input
                        value={profile[field]}
                        onChange={(event) => updateField(field, event.target.value)}
                        className={styles.fieldInput}
                      />
                    </label>
                  ))}
                </div>
              </section>

              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2>Links & Security</h2>
                  <Lock size={22} />
                </div>
                <div className={styles.fieldsGrid}>
                  <label className={styles.fieldGroup}>
                    <span>LinkedIn URL</span>
                    <input value={profile.linkedin} onChange={(event) => updateField('linkedin', event.target.value)} className={styles.fieldInput} />
                  </label>
                  <label className={styles.fieldGroup}>
                    <span>Website / Team Page</span>
                    <input value={profile.portfolio} onChange={(event) => updateField('portfolio', event.target.value)} className={styles.fieldInput} />
                  </label>
                </div>
                <div className={styles.securityRow}>
                  <span><CheckCircle2 size={16} />Email verified</span>
                  <span><CheckCircle2 size={16} />Phone verified</span>
                  <span><Lock size={16} />2FA {profile.twoFactorEnabled ? 'enabled' : 'disabled'}</span>
                </div>
              </section>

              <div className={styles.actions}>
                {message && <span className={message.includes('successfully') ? styles.successText : styles.warningText}>{message}</span>}
                <button type="button" className={styles.secondaryBtn} onClick={() => setProfile(savedProfile)}>Cancel</button>
                <button type="button" className={styles.primaryBtn} onClick={saveProfile}><Save size={17} />Save Employer Profile</button>
              </div>
            </div>

            <aside className={styles.sideStack}>
              <section className={styles.publicCard}>
                <h2>Candidate View</h2>
                <div className={styles.publicTop}>
                  <div className={styles.publicAvatar}>{avatarPreview ? <img src={avatarPreview} alt="" /> : initials}</div>
                  <div>
                    <h3>{savedProfile.fullName}</h3>
                    <p>{savedProfile.jobTitle}</p>
                  </div>
                </div>
                <p className={styles.publicBio}>{savedProfile.bio}</p>
                <div className={styles.contactList}>
                  <span><Mail size={15} />{savedProfile.email}</span>
                  <span><Phone size={15} />{savedProfile.phone}</span>
                  <span><Languages size={15} />{savedProfile.languages}</span>
                  <span><Linkedin size={15} />LinkedIn profile</span>
                  <span><Globe size={15} />Team page</span>
                </div>
              </section>

              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2>Active Hiring</h2>
                  <BriefcaseBusiness size={22} />
                </div>
                <div className={styles.roleList}>
                  {openRoles.map((role) => (
                    <div key={role.title} className={styles.roleItem}>
                      <div>
                        <strong>{role.title}</strong>
                        <span>{role.applicants} applicants</span>
                      </div>
                      <em className={role.status === 'Active' ? styles.activeStatus : styles.pausedStatus}>{role.status}</em>
                    </div>
                  ))}
                </div>
              </section>

              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <h2>Recent Activity</h2>
                  <Upload size={22} />
                </div>
                <div className={styles.activityList}>
                  {activity.map((item) => (
                    <div key={item.title} className={styles.activityItem}>
                      <strong>{item.title}</strong>
                      <span>{item.meta}</span>
                    </div>
                  ))}
                </div>
              </section>
            </aside>
          </div>
        </main>
      </div>
    </section>
  );
}
