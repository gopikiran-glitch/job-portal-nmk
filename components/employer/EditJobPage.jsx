'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { jobApi } from '../../lib/api';
import EmployerSidebar from '../layout/sidebars/EmployerSidebar';
import styles from './EditJobPage.module.css';

const fld = (label, key, type = "text", placeholder = "", required = false) => ({ label, key, type, placeholder, required });
const sel = (label, key, opts) => ({ label, key, type: "select", opts });

const sections = [
  { title: "Role basics", fields: [
    fld("Job title *", "title", "text", "e.g. Senior Product Designer", true),
    fld("Department", "department", "text", "Design Systems"),
    fld("Location *", "location", "text", "Hybrid · Seattle, USA", true),
    sel("Employment type", "employment_type", ["Full Time", "Part Time", "Contract", "Freelance"]),
    fld("Salary min", "salary_min", "number", "90000"),
    fld("Salary max", "salary_max", "number", "120000"),
  ] },
  { title: "Candidate preferences", fields: [
    sel("Experience", "experience", ["1+ years", "3+ years", "5+ years", "7+ years"]),
    fld("Open roles", "open_roles", "number", "1"),
    sel("Visa sponsorship", "visa_sponsorship", ["Not available", "Available", "Case by case"]),
  ] },
];

export default function EditJobPage({ params }) {
  const router = useRouter();
  const [form, setForm] = useState(null);
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const data = await jobApi.getJobById(params.id);
        setForm({
          id: data.id,
          title: data.title || "",
          department: data.department || "",
          location: data.location || "",
          employment_type: data.employment_type || "Full Time",
          salary_min: data.salary_min ?? "",
          salary_max: data.salary_max ?? "",
          experience: data.min_experience ? `${data.min_experience}+ years` : "1+ years",
          open_roles: String(data.open_roles || data.positions_available || 1),
          visa_sponsorship: data.visa_sponsorship || "Not available",
          summary: data.description || "",
          responsibilities: data.responsibilities || "",
          skills: data.skills ? data.skills.join(", ") : "",
          application_email: data.application_email || "",
          external_apply_link: data.external_apply_link || "",
          featured: data.featured || false,
          logo: data.logo || "",
        });
      } catch (error) {
        setStatus({ type: "error", message: "Failed to load job details." });
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [params.id]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form) return;
    setSending(true);
    setStatus(null);

    try {
      const jobData = {
        title: form.title,
        description: form.summary || `${form.department} role in ${form.location}`,
        location: form.location,
        min_experience: form.experience ? Number(form.experience.replace(/\D/g, "")) : undefined,
        max_experience: undefined,
        salary_min: form.salary_min ? Number(form.salary_min) : undefined,
        salary_max: form.salary_max ? Number(form.salary_max) : undefined,
        employment_type: form.employment_type,
        featured: form.featured,
        logo: form.logo || undefined,
        skills: form.skills.split(",").map((skill) => skill.trim()).filter(Boolean),
        open_roles: Number(form.open_roles),
      };

      await jobApi.updateJob(params.id, jobData);
      setStatus({ type: "success", message: "Job updated successfully." });
      setTimeout(() => router.push("/employer/manage-jobs"), 1000);
    } catch (error) {
      const message = error?.response?.data?.detail || error?.message || "Could not update job.";
      setStatus({ type: "error", message });
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <section className={styles.page}>
        <div className={styles.loading}>Loading job details...</div>
      </section>
    );
  }

  if (!form) {
    return (
      <section className={styles.page}>
        <div className={styles.errorBlock}>
          <p>Job not found.</p>
          <button onClick={() => router.push("/employer/manage-jobs")} className={styles.backBtn}>Back to Manage Jobs</button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <div className={styles.heroEyebrow}>Northwind Commerce</div>
            <h2 className={styles.heroTitle}>Edit job</h2>
            <p className={styles.heroSubtitle}>Update role details so the right candidates can find you faster.</p>
          </div>
          <button onClick={() => router.push("/employer/manage-jobs")} className={styles.heroBackBtn}>← Back to Manage Jobs</button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <EmployerSidebar currentPath="/employer/edit-job" />
        <div className={styles.main}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div>
                <h3 className={styles.cardTitle}>Job overview</h3>
                <p className={styles.cardSub}>Fields marked * are required</p>
              </div>
            </div>

            {sections.map((sec, si) => (
              <div key={si} className={styles.section}>
                <h4 className={styles.sectionTitle}>{sec.title}</h4>
                <div className={styles.fieldGrid3}>
                  {sec.fields.map((f, fi) => (
                    <div key={fi}>
                      <label className={styles.fieldLabel}>{f.label}</label>
                      {f.type === "select" ? (
                        <select value={form[f.key]} onChange={(e) => handleChange(f.key, e.target.value)} className={styles.select}>
                          {f.opts.map((o, i) => (
                            <option key={i} value={o}>{o}</option>
                          ))}
                        </select>
                      ) : (
                        <input value={form[f.key]} onChange={(e) => handleChange(f.key, e.target.value)} type={f.type} placeholder={f.placeholder} className={styles.input} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <h4 className={styles.sectionTitle}>Role description</h4>
            <div className={styles.summaryBlock}>
              <label className={styles.fieldLabel}>Summary *</label>
              <textarea value={form.summary} onChange={(e) => handleChange('summary', e.target.value)} placeholder="Describe the mission for this role..." rows={4} className={styles.textarea} />
            </div>
            <div className={styles.fieldGrid2}>
              <div>
                <label className={styles.fieldLabel}>Responsibilities</label>
                <textarea value={form.responsibilities} onChange={(e) => handleChange('responsibilities', e.target.value)} placeholder="Use bullet points or short sentences" rows={4} className={styles.textarea} />
              </div>
              <div>
                <label className={styles.fieldLabel}>Skills</label>
                <input value={form.skills} onChange={(e) => handleChange('skills', e.target.value)} placeholder="e.g. React, TypeScript, UX" className={styles.input} />
              </div>
            </div>

            <h4 className={styles.sectionTitle}>Publishing</h4>
            <div className={styles.fieldGrid2Tight}>
              {[
                ["Application email", "application_email", "talent@northwind.com"],
                ["External apply link", "external_apply_link", "https://company.com/careers"],
              ].map(([label, key, placeholder], i) => (
                <div key={i}>
                  <label className={styles.fieldLabel}>{label}</label>
                  <input value={form[key]} onChange={(e) => handleChange(key, e.target.value)} placeholder={placeholder} className={styles.input} />
                </div>
              ))}
            </div>
            <label className={styles.featuredRow}>
              <input type="checkbox" checked={form.featured} onChange={(e) => handleChange('featured', e.target.checked)} className={styles.featuredCheckbox} />
              <span>Feature this job on the portal</span>
            </label>

            {status && (
              <div className={`${styles.status} ${status.type === 'success' ? styles.statusSuccess : styles.statusError}`}>
                {status.message}
              </div>
            )}
            <div className={styles.footer}>
              <button type="button" onClick={() => router.push('/employer/manage-jobs')} className={styles.cancelBtn}>Cancel</button>
              <button type="submit" disabled={sending} className={styles.publishBtn}>
                {sending ? 'Saving…' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </section>
  );
}
