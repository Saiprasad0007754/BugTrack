import api from './api'

export const bugService = {
  async list(params) {
    const { data } = await api.get('/bugs', { params })
    return data
  },
  async get(id) {
    const { data } = await api.get(`/bugs/${id}`)
    return data
  },
  async create(bug) {
    const { data } = await api.post('/bugs', bug)
    return data
  },
  async update(id, bug) {
    const { data } = await api.put(`/bugs/${id}`, bug)
    return data
  },
  async remove(id) {
    const { data } = await api.delete(`/bugs/${id}`)
    return data
  },
}
