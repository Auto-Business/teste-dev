import { useEffect, useState } from 'react'
import { getAllCharacters } from '../services/api/charactersApi'
import CharacterCard from '../components/CharacterCard'
import Pagination from '../components/Pagination'


export default function Characters() {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    name: '',
    status: '',
    gender: '',
    species: '',
  })
  const [page, setPage] = useState(1)
  const [pagesCount, setPagesCount] = useState(1)

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  const fetchData = async () => {
    setLoading(true)
    try {
      const res = await getAllCharacters(filters, page)
      setCharacters(res.data.data || res.data)
      setPagesCount(res.data.last_page || 1) 
    } catch (err) {
      console.error('Erro ao buscar personagens:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [page])

  const handleFilterSubmit = (e) => {
    e.preventDefault()
    setPage(1) 
    fetchData()
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Personagens Rick & Morty</h1>

        <form
          onSubmit={handleFilterSubmit}
          className="mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Nome"
            value={filters.name}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            name="status"
            value={filters.status}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Status</option>
            <option value="alive">Vivo</option>
            <option value="dead">Morto</option>
            <option value="unknown">Desconhecido</option>
          </select>

          <select
            name="gender"
            value={filters.gender}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Gênero</option>
            <option value="female">Feminino</option>
            <option value="male">Masculino</option>
            <option value="genderless">Sem Gênero</option>
            <option value="unknown">Desconhecido</option>
          </select>

          <input
            type="text"
            name="species"
            placeholder="Espécie"
            value={filters.species}
            onChange={handleChange}
            className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="col-span-1 sm:col-span-2 md:col-span-4 bg-blue-600 text-white font-semibold p-2 rounded hover:bg-blue-700 transition"
          >
            Filtrar
          </button>
        </form>

        {loading ? (
          <p>Carregando...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {characters.map((char) => (
              <CharacterCard key={char.id} character={char} />
            ))}
          </div>
        )}

        <Pagination
          currentPage={page}
          totalPages={pagesCount}
          onPageChange={setPage}
        />
      </div>
    </div>
  )
}
