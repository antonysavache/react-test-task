import axios from 'axios'

const BASE_URL = 'https://66b1f8e71ca8ad33d4f5f63e.mockapi.io'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`)
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`)
    return response
  },
  (error) => {
    console.error('API Error:', error.message)
    return Promise.reject(error)
  }
)

export const campersAPI = {
  // Get all campers with optional filters
  getCampers: async ({ page = 1, limit = 4, location, form, ...features } = {}) => {
    const params = { page, limit }
    
    // Add location filter
    if (location && location.trim()) {
      params.location = location.trim()
    }
    
    // Add form filter
    if (form) {
      params.form = form
    }
    
    // Add feature filters
    Object.entries(features).forEach(([key, value]) => {
      if (value && value !== '' && value !== false) {
        params[key] = value
      }
    })
    
    return api.get('/campers', { params })
  },

  // Get camper by ID
  getCamperById: (id) => {
    return api.get(`/campers/${id}`)
  },
}

export default api
