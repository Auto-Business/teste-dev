import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getCharacterById } from '../services/api/charactersApi'

export default function CharacterDetails() {
  const { id } = useParams()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getCharacterById(id)
        setCharacter(res)
      } catch (err) {
        console.error('Erro ao buscar personagem:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  if (loading) return <p className="p-6">Carregando...</p>
  if (!character) return <p className="p-6">Personagem não encontrado.</p>

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-md rounded-lg p-6 mt-6">
      <div className="flex items-center gap-4">
        <img src={character.image} alt={character.name} className="w-32 h-32 rounded-full object-cover" />
        <div>
          <h1 className="text-3xl font-bold">{character.name}</h1>
          <p className="text-gray-600">Espécie: {character.species}</p>
          <p className="text-gray-600">Status: {character.status}</p>
          <p className="text-gray-600">Gênero: {character.gender}</p>
          <p className="text-gray-600">Origem: {character.origin}</p>
        </div>
      </div>
    </div>

  )
}
