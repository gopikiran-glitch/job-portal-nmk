'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import EmployerSidebar from '../layout/sidebars/EmployerSidebar';
import styles from './ManageJobsPage.module.css';
import { ROUTES } from '../../lib/constants/routes';

export default function ManageJobsPage() {
  const router = useRouter();

  const [jobs, setJobs] = useState([
    {
      id: 1,
      title: 'Senior UI/UX Designer',
      type: 'Full Time',
      apps: 24,
      newApps: 3,
      views: 345,
      status: 'active',
      posted: 'Mar 07, 2025',
      expires: 'Apr 07, 2025',
    },
    {
      id: 2,
      title: 'Full Stack Developer',
      type: 'Contract',
      apps: 18,
      newApps: 0,
      views: 289,
      status: 'active',
      posted: 'Mar 10, 2025',
      expires: 'Apr 10, 2025',
    },
    {
      id: 3,
      title: 'Product Manager',
      type: 'Full Time',
      apps: 31,
      newApps: 5,
      views: 412,
      status: 'paused',
      posted: 'Feb 28, 2025',
      expires: 'Mar 28, 2025',
    },
    {
      id: 4,
      title: 'Data Analyst',
      type: 'Full Time',
      apps: 15,
      newApps: 2,
      views: 198,
      status: 'expired',
      posted: 'Jan 15, 2025',
      expires: 'Feb 15, 2025',
    },
  ]);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const statColors = {
    active: '#dcfce7|#166534',
    paused: '#fef3c7|#92400e',
    expired: '#fee2e2|#dc2626',
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'all' || job.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [jobs, search, statusFilter]);

  const stats = useMemo(() => {
    return {
      totalJobs: jobs.length,
      activeJobs: jobs.filter((job) => job.status === 'active').length,
      totalApplications: jobs.reduce(
        (sum, job) => sum + job.apps,
        0
      ),
      expiredJobs: jobs.filter(
        (job) => job.status === 'expired'
      ).length,
    };
  }, [jobs]);

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this job?'
    );

    if (!confirmed) return;

    setJobs((prev) => prev.filter((job) => job.id !== id));
  };

  const handleEdit = (id) => {
    router.push(ROUTES.EMPLOYER.EDIT_JOB(id));
  };

  const handleView = (id) => {
    router.push(`/jobs/${id}`);
  };

  return (
    <section className={styles.page}>
      <div className={styles.layout}>
        <EmployerSidebar currentPath="/employer/manage-jobs" />

        <div className={styles.main}>
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>Manage Jobs</h1>
              <p className={styles.subtitle}>
                View and manage all your job postings
              </p>
            </div>

            <button
              onClick={() =>
                router.push('/employer/post-job')
              }
              className={styles.postBtn}
            >
              + Post New Job
            </button>
          </div>

          <div className={styles.filters}>
            <input
              type="text"
              placeholder="Search jobs..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className={styles.searchInput}
            />

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(e.target.value)
              }
              className={styles.filterSelect}
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="paused">Paused</option>
              <option value="expired">Expired</option>
            </select>
          </div>

          <div className={styles.statsGrid}>
            {[
              [
                'Total Jobs',
                stats.totalJobs,
                'fa-briefcase',
                '#e0e7ff',
                '#4f46e5',
              ],
              [
                'Active',
                stats.activeJobs,
                'fa-check-circle',
                '#dcfce7',
                '#16a34a',
              ],
              [
                'Applications',
                stats.totalApplications,
                'fa-users',
                '#dbeafe',
                '#2563eb',
              ],
              [
                'Expired',
                stats.expiredJobs,
                'fa-clock',
                '#fef3c7',
                '#d97706',
              ],
            ].map(
              ([label, value, icon, bg, color], i) => (
                <div
                  key={i}
                  className={styles.statCard}
                >
                  <div
                    className={styles.statIcon}
                    style={{
                      background: bg,
                      color,
                    }}
                  >
                    <i
                      className={`fa-solid ${icon}`}
                    />
                  </div>

                  <div>
                    <div className={styles.statValue}>
                      {value}
                    </div>
                    <div className={styles.statLabel}>
                      {label}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          <div className={styles.tableCard}>
            {filteredJobs.length === 0 ? (
              <div className={styles.emptyState}>
                No jobs found.
              </div>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr className={styles.theadRow}>
                    {[
                      'Job Info',
                      'Applications',
                      'Views',
                      'Status',
                      'Dates',
                      'Actions',
                    ].map((th) => (
                      <th
                        key={th}
                        className={styles.th}
                      >
                        {th}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {filteredJobs.map((job) => {
                    const [bg, color] = (
                      statColors[job.status] ||
                      '#f3f4f6|#6b7280'
                    ).split('|');

                    return (
                      <tr
                        key={job.id}
                        className={styles.tbodyRow}
                      >
                        <td className={styles.td}>
                          <div
                            className={styles.jobTitle}
                          >
                            {job.title}
                          </div>

                          <div
                            className={styles.jobType}
                          >
                            {job.type}
                          </div>
                        </td>

                        <td className={styles.td}>
                          <span
                            className={
                              styles.appsCount
                            }
                          >
                            {job.apps}
                          </span>

                          {job.newApps > 0 && (
                            <span
                              className={
                                styles.newAppsBadge
                              }
                            >
                              +{job.newApps} new
                            </span>
                          )}
                        </td>

                        <td
                          className={`${styles.td} ${styles.viewsCell}`}
                        >
                          {job.views}
                        </td>

                        <td className={styles.td}>
                          <span
                            className={
                              styles.statusBadge
                            }
                            style={{
                              background: bg,
                              color,
                            }}
                          >
                            {job.status}
                          </span>
                        </td>

                        <td className={styles.td}>
                          <div
                            className={
                              styles.datePosted
                            }
                          >
                            Posted: {job.posted}
                          </div>

                          <div
                            className={
                              styles.dateExpires
                            }
                          >
                            Expires: {job.expires}
                          </div>
                        </td>

                        <td className={styles.td}>
                          <div
                            className={
                              styles.actions
                            }
                          >
                            <button
                              title="Edit Job"
                              onClick={() =>
                                handleEdit(job.id)
                              }
                              className={
                                styles.actionBtn
                              }
                              style={{
                                color: '#6b7280',
                              }}
                            >
                              <i className="fa-solid fa-pen" />
                            </button>

                            <button
                              title="View Job"
                              onClick={() =>
                                handleView(job.id)
                              }
                              className={
                                styles.actionBtn
                              }
                              style={{
                                color: '#2563eb',
                              }}
                            >
                              <i className="fa-solid fa-eye" />
                            </button>

                            <button
                              title="Delete Job"
                              onClick={() =>
                                handleDelete(job.id)
                              }
                              className={
                                styles.actionBtn
                              }
                              style={{
                                color: '#dc2626',
                              }}
                            >
                              <i className="fa-solid fa-trash" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}