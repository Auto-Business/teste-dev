import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api'
})

export const getAllCharacters = (filters = {}, page = 1) => {
  console.log(page)
  const query = new URLSearchParams({ ...filters, page }).toString()
  console.log(query)
  const response = api.get(`/list?${query}`)
  return response
}

export const getCharacterById = async (id) => {
  const response = await api.get(`/character/${id}`)
  return response.data
}
