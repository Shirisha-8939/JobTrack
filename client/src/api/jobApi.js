
import axios from 'axios'

const API = axios.create({
  baseURL: 'http://localhost:5000/api/jobs'
})

// Get all jobs
export const getJobs = () => API.get('/')

// Add a new job
export const addJob = (jobData) => API.post('/', jobData)

// Update a job
export const updateJob = (id, jobData) =>
  API.put(`/${id}`, jobData)

// Delete a job
export const deleteJob = (id) => API.delete(`/${id}`)
