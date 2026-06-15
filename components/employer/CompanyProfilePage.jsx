'use client';

import { useMemo, useRef, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  CircleAlert,
  Clock3,
  ImageUp,
  Lock,
  MapPin,
  Phone,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  XCircle,
} from 'lucide-react';
import EmployerSidebar from '../layout/sidebars/EmployerSidebar';
import styles from './CompanyProfilePage.module.css';

const supportedLogoTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
const maxLogoSize = 10 * 1024 * 1024;

const seedProfile = {
  companyName: 'NMK Global Inc.',
  logoUrl: '',
  industry: 'Information Technology',
  description:
    'NMK Global Inc. connects employers with skilled candidates through practical recruiting technology, verified employer branding, and efficient hiring workflows.',
  website: 'https://nmkglobalinc.com',
  companySize: '50-200 employees',
  foundedYear: '2015',
  headquarters: 'New York, United States',
  contactEmail: 'info@nmkglobalinc.com',
  contactPhone: '+1 555 123 4567',
  verificationStatus: 'Pending Verification',
};

const companies = [
  seedProfile,
  {
    companyName: 'Power Wave',
    logoUrl: 'https://www.sharjeelanjum.com/html/jobs-portal/images/employers/emplogo2.jpg',
    industry: 'Cloud Infrastructure',
    description: 'Developer tools and cloud infrastructure for scaling modern teams.',
    website: 'https://powerwave.example',
    companySize: '200-500 employees',
    foundedYear: '2014',
    headquarters: 'San Francisco, United States',
    contactEmail: 'careers@powerwave.example',
    contactPhone: '+1 555 882 1400',
    verificationStatus: 'Verified',
  },
  {
    companyName: 'Connect People',
    logoUrl: 'https://www.sharjeelanjum.com/html/jobs-portal/images/employers/emplogo7.jpg',
    industry: 'HR Technology',
    description: 'AI-powered recruiting and onboarding software for growing companies.',
    website: 'https://connectpeople.example',
    companySize: '10-50 employees',
    foundedYear: '2019',
    headquarters: 'Chicago, United States',
    contactEmail: 'hello@connectpeople.example',
    contactPhone: '+1 555 332 9880',
    verificationStatus: 'Verified',
  },
  {
    companyName: 'Net Design',
    logoUrl: 'https://www.sharjeelanjum.com/html/jobs-portal/images/employers/emplogo5.jpg',
    industry: 'Design & Creative',
    description: 'Brand identity, web design, and growth marketing for digital teams.',
    website: 'https://netdesign.example',
    companySize: '50-200 employees',
    foundedYear: '2016',
    headquarters: 'Austin, United States',
    contactEmail: 'work@netdesign.example',
    contactPhone: '+1 555 889 4020',
    verificationStatus: 'Rejected Verification',
  },
];

const statusConfig = {
  Verified: { icon: CheckCircle2, className: styles.statusVerified },
  'Pending Verification': { icon: Clock3, className: styles.statusPending },
  'Rejected Verification': { icon: XCircle, className: styles.statusRejected },
};

const requiredFields = [
  ['companyName', 'Company name'],
  ['industry', 'Industry type'],
  ['description', 'Company description'],
  ['website', 'Website URL'],
  ['companySize', 'Company size'],
  ['foundedYear', 'Founded year'],
  ['headquarters', 'Headquarters location'],
  ['contactEmail', 'Contact email'],
  ['contactPhone', 'Contact phone number'],
];

function StatusBadge({ status }) {
  const config = statusConfig[status] || statusConfig['Pending Verification'];
  const Icon = config.icon;

  return (
    <span className={`${styles.statusBadge} ${config.className}`}>
      <Icon size={15} />
      {status}
    </span>
  );
}

function validateProfile(profile) {
  const nextErrors = {};

  requiredFields.forEach(([key, label]) => {
    if (!String(profile[key] || '').trim()) {
      nextErrors[key] = `${label} is required.`;
    }
  });

  if (profile.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.contactEmail)) {
    nextErrors.contactEmail = 'Enter a valid contact email.';
  }

  if (profile.website && !/^https?:\/\/[\w.-]+\.[a-z]{2,}/i.test(profile.website)) {
    nextErrors.website = 'Website must start with http:// or https://.';
  }

  const foundedYear = Number(profile.foundedYear);
  const currentYear = new Date().getFullYear();
  if (!Number.isInteger(foundedYear) || foundedYear < 1800 || foundedYear > currentYear) {
    nextErrors.foundedYear = `Founded year must be between 1800 and ${currentYear}.`;
  }

  return nextErrors;
}

export default function CompanyProfilePage() {
  const fileInputRef = useRef(null);
  const [profile, setProfile] = useState(seedProfile);
  const [savedProfile, setSavedProfile] = useState(seedProfile);
  const [errors, setErrors] = useState({});
  const [logoError, setLogoError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [authorized, setAuthorized] = useState(true);
  const [query, setQuery] = useState('');
  const [industryFilter, setIndustryFilter] = useState('All industries');
  const [locationFilter, setLocationFilter] = useState('All locations');
  const [sizeFilter, setSizeFilter] = useState('All sizes');

  const searchResults = useMemo(() => {
    const allCompanies = [savedProfile, ...companies.slice(1)];
    return allCompanies.filter((company) => {
      const matchesQuery = company.companyName.toLowerCase().includes(query.toLowerCase());
      const matchesIndustry =
        industryFilter === 'All industries' || company.industry === industryFilter;
      const matchesLocation =
        locationFilter === 'All locations' || company.headquarters.includes(locationFilter);
      const matchesSize = sizeFilter === 'All sizes' || company.companySize === sizeFilter;

      return matchesQuery && matchesIndustry && matchesLocation && matchesSize;
    });
  }, [industryFilter, locationFilter, query, savedProfile, sizeFilter]);

  function updateField(field, value) {
    setProfile((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
    setSaveMessage('');
  }

  function handleLogoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!supportedLogoTypes.includes(file.type)) {
      setLogoError('Use PNG, JPG, WEBP, or GIF for the company logo.');
      event.target.value = '';
      return;
    }

    if (file.size > maxLogoSize) {
      setLogoError('Logo file must be 10MB or smaller.');
      event.target.value = '';
      return;
    }

    const previewUrl = URL.createObjectURL(file);
    updateField('logoUrl', previewUrl);
    setLogoError('');
  }

  function removeLogo() {
    updateField('logoUrl', '');
    setLogoError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  }

  function saveProfile() {
    if (!authorized) {
      setSaveMessage('Only authorized employer users can update this profile.');
      return;
    }

    const validationErrors = validateProfile(profile);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSaveMessage('Please fix the highlighted fields before saving.');
      return;
    }

    setSavedProfile(profile);
    setSaveMessage('Company profile saved successfully.');
  }

  function resetProfile() {
    setProfile(savedProfile);
    setErrors({});
    setLogoError('');
    setSaveMessage('');
  }

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <EmployerSidebar currentPath="/employer/company-profile" />

        <main className={styles.main}>
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>Company Profile</h1>
              <p className={styles.subtitle}>
                Create, manage, and publish company information candidates can trust.
              </p>
            </div>
            <StatusBadge status={savedProfile.verificationStatus} />
          </div>

          <div className={styles.summaryGrid}>
            <article className={styles.summaryCard}>
              <Building2 size={22} />
              <div>
                <span>Public profile</span>
                <strong>{savedProfile.companyName}</strong>
              </div>
            </article>
            <article className={styles.summaryCard}>
              <ShieldCheck size={22} />
              <div>
                <span>Access control</span>
                <strong>{authorized ? 'Employer editor' : 'Read only'}</strong>
              </div>
            </article>
            <article className={styles.summaryCard}>
              <MapPin size={22} />
              <div>
                <span>Headquarters</span>
                <strong>{savedProfile.headquarters}</strong>
              </div>
            </article>
          </div>

          <div className={styles.contentGrid}>
            <div className={styles.formStack}>
              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h2 className={styles.cardTitle}>Media & Branding</h2>
                    <p className={styles.cardSub}>Upload a logo and preview it before saving.</p>
                  </div>
                  <ImageUp size={22} />
                </div>

                <div className={styles.logoRow}>
                  <div className={styles.logoBox}>
                    {profile.logoUrl ? (
                      <img src={profile.logoUrl} alt={`${profile.companyName} logo`} className={styles.logoImg} />
                    ) : (
                      <Building2 size={42} />
                    )}
                  </div>
                  <div className={styles.logoActions}>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept={supportedLogoTypes.join(',')}
                      className={styles.fileInput}
                      onChange={handleLogoChange}
                    />
                    <button type="button" className={styles.btnUpload} onClick={() => fileInputRef.current?.click()}>
                      <Upload size={16} />
                      Upload Logo
                    </button>
                    <button type="button" className={styles.btnRemove} onClick={removeLogo}>
                      <Trash2 size={16} />
                      Remove
                    </button>
                    <p className={styles.logoHint}>PNG, JPG, WEBP, or GIF. Maximum 10MB.</p>
                    {logoError && <p className={styles.errorText}>{logoError}</p>}
                  </div>
                </div>
              </section>

              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h2 className={styles.cardTitle}>Company Information</h2>
                    <p className={styles.cardSub}>Mandatory fields are marked with an asterisk.</p>
                  </div>
                </div>

                <div className={styles.fieldsGrid}>
                  {[
                    ['companyName', 'Company Name *', 'text'],
                    ['industry', 'Industry Type *', 'text'],
                    ['website', 'Website URL *', 'url'],
                    ['companySize', 'Company Size *', 'select'],
                    ['foundedYear', 'Founded Year *', 'number'],
                    ['headquarters', 'Headquarters Location *', 'text'],
                  ].map(([field, label, type]) => (
                    <label key={field} className={styles.fieldGroup}>
                      <span className={styles.fieldLabel}>{label}</span>
                      {type === 'select' ? (
                        <select
                          value={profile[field]}
                          onChange={(event) => updateField(field, event.target.value)}
                          className={styles.fieldInput}
                          disabled={!authorized}
                        >
                          {['1-10 employees', '10-50 employees', '50-200 employees', '200-500 employees', '500+ employees'].map((size) => (
                            <option key={size}>{size}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type={type}
                          value={profile[field]}
                          onChange={(event) => updateField(field, event.target.value)}
                          className={styles.fieldInput}
                          disabled={!authorized}
                        />
                      )}
                      {errors[field] && <span className={styles.errorText}>{errors[field]}</span>}
                    </label>
                  ))}
                  <label className={`${styles.fieldGroup} ${styles.fullSpan}`}>
                    <span className={styles.fieldLabel}>Company Description *</span>
                    <textarea
                      rows={5}
                      value={profile.description}
                      onChange={(event) => updateField('description', event.target.value)}
                      className={styles.fieldTextarea}
                      disabled={!authorized}
                    />
                    {errors.description && <span className={styles.errorText}>{errors.description}</span>}
                  </label>
                </div>
              </section>

              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h2 className={styles.cardTitle}>Contact Information</h2>
                    <p className={styles.cardSub}>Shown on public company and job posting pages.</p>
                  </div>
                  <Phone size={22} />
                </div>
                <div className={styles.fieldsGrid}>
                  <label className={styles.fieldGroup}>
                    <span className={styles.fieldLabel}>Contact Email *</span>
                    <input
                      type="email"
                      value={profile.contactEmail}
                      onChange={(event) => updateField('contactEmail', event.target.value)}
                      className={styles.fieldInput}
                      disabled={!authorized}
                    />
                    {errors.contactEmail && <span className={styles.errorText}>{errors.contactEmail}</span>}
                  </label>
                  <label className={styles.fieldGroup}>
                    <span className={styles.fieldLabel}>Contact Phone Number *</span>
                    <input
                      type="tel"
                      value={profile.contactPhone}
                      onChange={(event) => updateField('contactPhone', event.target.value)}
                      className={styles.fieldInput}
                      disabled={!authorized}
                    />
                    {errors.contactPhone && <span className={styles.errorText}>{errors.contactPhone}</span>}
                  </label>
                </div>
              </section>

              <section className={styles.card}>
                <div className={styles.cardHeader}>
                  <div>
                    <h2 className={styles.cardTitle}>Verification & Security</h2>
                    <p className={styles.cardSub}>Admin status changes and employer edit permissions.</p>
                  </div>
                  <Lock size={22} />
                </div>
                <div className={styles.securityGrid}>
                  <label className={styles.fieldGroup}>
                    <span className={styles.fieldLabel}>Verification Status</span>
                    <select
                      value={profile.verificationStatus}
                      onChange={(event) => updateField('verificationStatus', event.target.value)}
                      className={styles.fieldInput}
                    >
                      {Object.keys(statusConfig).map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.toggleRow}>
                    <input
                      type="checkbox"
                      checked={authorized}
                      onChange={(event) => setAuthorized(event.target.checked)}
                    />
                    <span>Authorized employer can edit this profile</span>
                  </label>
                </div>
              </section>

              <div className={styles.footerActions}>
                {saveMessage && (
                  <span className={saveMessage.includes('successfully') ? styles.successText : styles.warningText}>
                    {saveMessage.includes('successfully') ? <CheckCircle2 size={16} /> : <CircleAlert size={16} />}
                    {saveMessage}
                  </span>
                )}
                <button type="button" className={styles.btnCancel} onClick={resetProfile}>
                  Cancel
                </button>
                <button type="button" className={styles.btnSave} onClick={saveProfile}>
                  <Save size={17} />
                  Save Changes
                </button>
              </div>
            </div>

            <aside className={styles.previewColumn}>
              <section className={styles.previewCard}>
                <div className={styles.previewTop}>
                  <div className={styles.previewLogo}>
                    {savedProfile.logoUrl ? (
                      <img src={savedProfile.logoUrl} alt="" className={styles.logoImg} />
                    ) : (
                      <Building2 size={30} />
                    )}
                  </div>
                  <div>
                    <h2 className={styles.previewTitle}>{savedProfile.companyName}</h2>
                    <StatusBadge status={savedProfile.verificationStatus} />
                  </div>
                </div>
                <p className={styles.previewDesc}>{savedProfile.description}</p>
                <dl className={styles.detailList}>
                  <div><dt>Industry</dt><dd>{savedProfile.industry}</dd></div>
                  <div><dt>Size</dt><dd>{savedProfile.companySize}</dd></div>
                  <div><dt>Founded</dt><dd>{savedProfile.foundedYear}</dd></div>
                  <div><dt>Website</dt><dd>{savedProfile.website}</dd></div>
                </dl>
              </section>

              <section className={styles.displayCard}>
                <h3 className={styles.displayTitle}>Employer Dashboard Display</h3>
                <div className={styles.dashboardPreview}>
                  <strong>{savedProfile.companyName}</strong>
                  <span>{savedProfile.industry}</span>
                  <span>{savedProfile.headquarters}</span>
                </div>
              </section>

              <section className={styles.displayCard}>
                <h3 className={styles.displayTitle}>Job Posting Display</h3>
                <div className={styles.jobPreview}>
                  <div className={styles.jobLogo}>
                    {savedProfile.logoUrl ? <img src={savedProfile.logoUrl} alt="" className={styles.logoImg} /> : <Building2 size={24} />}
                  </div>
                  <div>
                    <strong>Senior Product Manager</strong>
                    <span>{savedProfile.companyName} | {savedProfile.headquarters}</span>
                  </div>
                </div>
              </section>
            </aside>
          </div>

          <section className={styles.searchSection}>
            <div className={styles.searchHeader}>
              <div>
                <h2 className={styles.cardTitle}>Candidate Company Search</h2>
                <p className={styles.cardSub}>Search and filter companies by name, industry, location, and company size.</p>
              </div>
              <Search size={22} />
            </div>
            <div className={styles.searchControls}>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Company name"
                className={styles.fieldInput}
              />
              <select value={industryFilter} onChange={(event) => setIndustryFilter(event.target.value)} className={styles.fieldInput}>
                {['All industries', ...new Set(companies.map((company) => company.industry))].map((industry) => (
                  <option key={industry}>{industry}</option>
                ))}
              </select>
              <select value={locationFilter} onChange={(event) => setLocationFilter(event.target.value)} className={styles.fieldInput}>
                {['All locations', 'New York', 'San Francisco', 'Chicago', 'Austin'].map((location) => (
                  <option key={location}>{location}</option>
                ))}
              </select>
              <select value={sizeFilter} onChange={(event) => setSizeFilter(event.target.value)} className={styles.fieldInput}>
                {['All sizes', '1-10 employees', '10-50 employees', '50-200 employees', '200-500 employees', '500+ employees'].map((size) => (
                  <option key={size}>{size}</option>
                ))}
              </select>
            </div>
            <div className={styles.companyResults}>
              {searchResults.map((company) => (
                <article key={company.companyName} className={styles.companyResult}>
                  <div className={styles.resultLogo}>
                    {company.logoUrl ? <img src={company.logoUrl} alt="" className={styles.logoImg} /> : <Building2 size={24} />}
                  </div>
                  <div className={styles.resultMain}>
                    <div className={styles.resultHeader}>
                      <h3>{company.companyName}</h3>
                      <StatusBadge status={company.verificationStatus} />
                    </div>
                    <p>{company.description}</p>
                    <span>{company.industry} | {company.headquarters} | {company.companySize}</span>
                  </div>
                </article>
              ))}
              {searchResults.length === 0 && <p className={styles.emptyState}>No companies match the selected filters.</p>}
            </div>
          </section>
        </main>
      </div>
    </section>
  );
}
