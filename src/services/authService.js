import api from './api'

export const authAPI = {
  login: async (data) => {
    return api.post('/auth/login', data)
  },

  register: async (data) => {
    return api.post('/auth/register', {
      name: data.fullName || data.name,
      email: data.email,
      phone: data.phone,
      password: data.password,
    })
  },

  me: async () => {
    return api.get('/auth/me')
  },

  updateProfile: async (data) => {
    return api.put('/auth/profile', data)
  },
}
