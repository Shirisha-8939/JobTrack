
import { useEffect, useState } from 'react'
import { getJobs, addJob, updateJob, deleteJob } from './api/jobApi'
import './App.css'

const initialFormData = {
  company: '',
  role: '',
  status: 'Applied',
  location: '',
  jobLink: '',
  notes: ''
}

const statuses = ['Applied', 'Assessment', 'Interview', 'Selected', 'Rejected']

function App() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState(initialFormData)

  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [activePage, setActivePage] = useState('Dashboard')
  const [darkMode, setDarkMode] = useState(false)

  const fetchJobs = async () => {
    try {
      const response = await getJobs()
      setJobs(response.data)
      setError('')
    } catch {
      setError('Unable to load applications. Please check the backend.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJobs()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const openAddForm = () => {
    setEditingId(null)
    setFormData(initialFormData)
    setFormError('')
    setShowForm(true)
  }

  const openEditForm = (job) => {
    setEditingId(job._id)
    setFormData({
      company: job.company || '',
      role: job.role || '',
      status: job.status || 'Applied',
      location: job.location || '',
      jobLink: job.jobLink || '',
      notes: job.notes || ''
    })
    setFormError('')
    setShowForm(true)
  }

  const closeForm = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData(initialFormData)
    setFormError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')

    const company = formData.company.trim()
    const role = formData.role.trim()
    const jobLink = formData.jobLink.trim()

    if (!company) {
      setFormError('Please enter a valid company name.')
      return
    }

    if (!role) {
      setFormError('Please enter a valid job role.')
      return
    }

    if (jobLink) {
      try {
        const url = new URL(jobLink)
        if (!['http:', 'https:'].includes(url.protocol)) {
          throw new Error('Invalid URL')
        }
      } catch {
        setFormError('Please enter a valid link starting with http:// or https://.')
        return
      }
    }

    const cleanedFormData = {
      ...formData,
      company,
      role,
      jobLink,
      location: formData.location.trim(),
      notes: formData.notes.trim()
    }

    setSaving(true)

    try {
      if (editingId) {
        await updateJob(editingId, cleanedFormData)
      } else {
        await addJob(cleanedFormData)
      }

      closeForm()
      await fetchJobs()
    } catch (err) {
      setFormError(
        err.response?.data?.message || 'Unable to save job. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this job application?'
    )

    if (!confirmed) return

    try {
      await deleteJob(id)
      await fetchJobs()
    } catch {
      setError('Unable to delete application. Please try again.')
    }
  }

  const filteredJobs = jobs.filter((job) => {
    const search = searchTerm.toLowerCase()

    const matchesSearch =
      (job.company || '').toLowerCase().includes(search) ||
      (job.role || '').toLowerCase().includes(search)

    const matchesStatus =
      statusFilter === 'All' || job.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Date unavailable'
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    })
  }

  const pageDescriptions = {
    Dashboard: 'Track and manage your job applications.',
    'My Applications': 'View and manage all your job applications.',
    Settings: 'Manage your application preferences.'
  }

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <aside className="sidebar">
        <h2>JobTrack</h2>

        <nav>
          {['Dashboard', 'My Applications', 'Settings'].map((page) => (
            <button
              key={page}
              type="button"
              className={activePage === page ? 'active' : ''}
              onClick={() => setActivePage(page)}
            >
              {page}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <header>
          <div>
            <h1>{activePage}</h1>
            <p>{pageDescriptions[activePage]}</p>
          </div>

          {activePage !== 'Settings' && (
            <button className="add-button" onClick={openAddForm}>
              + Add Job
            </button>
          )}
        </header>

        {activePage === 'Dashboard' && (
          <>
            <section className="stats">
              <div className="stat-card">
                <h3>Total Applications</h3>
                <h2>{jobs.length}</h2>
              </div>

              <div className="stat-card">
                <h3>Interviews</h3>
                <h2>{jobs.filter(job => job.status === 'Interview').length}</h2>
              </div>

              <div className="stat-card">
                <h3>Selected</h3>
                <h2>{jobs.filter(job => job.status === 'Selected').length}</h2>
              </div>

              <div className="stat-card">
                <h3>Rejected</h3>
                <h2>{jobs.filter(job => job.status === 'Rejected').length}</h2>
              </div>
            </section>

            <section className="applications">
              <h2>Recent Applications</h2>

              {loading && <p>Loading applications...</p>}
              {error && <p className="form-error">{error}</p>}

              {!loading && !error && jobs.length === 0 && (
                <p>No applications yet. Click Add Job to get started.</p>
              )}

              {!loading && !error && [...jobs]
                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                .slice(0, 5)
                .map(job => (
                  <JobCard
                    key={job._id}
                    job={job}
                    formatDate={formatDate}
                    openEditForm={openEditForm}
                    handleDelete={handleDelete}
                  />
                ))}
            </section>
          </>
        )}

        {activePage === 'My Applications' && (
          <section className="applications">
            <h2>All Applications ({filteredJobs.length})</h2>

            <div className="search-filter">
              <input
                type="text"
                placeholder="Search company or job role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {loading && <p>Loading applications...</p>}
            {error && <p className="form-error">{error}</p>}

            {!loading && !error && filteredJobs.length === 0 && (
              <p>No matching applications found.</p>
            )}

            {!loading && !error && filteredJobs.map(job => (
              <JobCard
                key={job._id}
                job={job}
                formatDate={formatDate}
                openEditForm={openEditForm}
                handleDelete={handleDelete}
              />
            ))}
          </section>
        )}

        {activePage === 'Settings' && (
          <section className="applications settings-page">
            <h2>Appearance</h2>

            <div className="setting-item">
              <div>
                <h3>Dark Mode</h3>
                <p>Change the appearance of your JobTrack dashboard.</p>
              </div>

              <label className="toggle-control">
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={(e) => setDarkMode(e.target.checked)}
                />
                <span>{darkMode ? 'On' : 'Off'}</span>
              </label>
            </div>

            <div className="setting-item">
              <div>
                <h3>Application Information</h3>
                <p>JobTrack - Job Application Tracker</p>
                <p>Built using React, Node.js, Express.js and MongoDB.</p>
              </div>
            </div>

            <div className="setting-item">
              <div>
                <h3>Application Statuses</h3>
                <p>{statuses.join(' • ')}</p>
              </div>
            </div>
          </section>
        )}
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <button
              type="button"
              className="close-button"
              onClick={closeForm}
            >
              ×
            </button>

            <h2>{editingId ? 'Edit Job' : 'Add New Job'}</h2>
            <p>Enter your job application details.</p>

            <form className="job-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={formData.company}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="role"
                placeholder="Job Role"
                value={formData.role}
                onChange={handleChange}
                required
              />

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                {statuses.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>

              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleChange}
              />

              <input
                type="url"
                name="jobLink"
                placeholder="Job Application Link"
                value={formData.jobLink}
                onChange={handleChange}
              />

              <textarea
                name="notes"
                placeholder="Notes"
                value={formData.notes}
                onChange={handleChange}
              />

              {formError && <p className="form-error">{formError}</p>}

              <button
                type="submit"
                className="add-button"
                disabled={saving}
              >
                {saving
                  ? 'Saving...'
                  : editingId
                    ? 'Update Job'
                    : 'Save Job'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function JobCard({ job, formatDate, openEditForm, handleDelete }) {
  return (
    <div className="job-item">
      <div>
        <h3>{job.company}</h3>
        <p>{job.role}</p>
        <p>{job.location || 'Location not specified'}</p>
        <p>Applied on: {formatDate(job.appliedDate || job.createdAt)}</p>

        <span className={`status-badge ${(job.status || 'Applied').toLowerCase()}`}>
          {job.status}
        </span>
      </div>

      <div className="job-actions">
        <button onClick={() => openEditForm(job)}>Edit</button>
        <button onClick={() => handleDelete(job._id)}>Delete</button>
      </div>
    </div>
  )
}

export default App
