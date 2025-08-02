import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
})

export const getAllCharacters = (filters = {}, page = 1) => {
  const query = new URLSearchParams({ ...filters, page }).toString()
  const response = api.get(`/list?${query}`)
  return response
}

export const getCharacterById = async (id) => {
  const response = await api.get(`/character/${id}`)
  return response.data
}

export const importData = () => api.get('/import')
