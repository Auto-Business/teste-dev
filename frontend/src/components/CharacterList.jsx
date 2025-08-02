import React, { useEffect, useState } from 'react'
import ImportPrompt from '../components/ImportData'
import { getAllCharacters, importData } from '../services/api/charactersApi'

const CharacterList = () => {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)

  const fetchCharacters = async () => {
    setChecking(true)
    try {
      const response = await getAllCharacters()
      setCharacters(response.data.data || [])
    } catch (error) {
      console.error('Erro ao buscar personagens:', error)
    } finally {
      setChecking(false)
    }
  }

  const handleImport = async () => {
    setLoading(true)
    try {
      await importData()
      await fetchCharacters()
    } catch (error) {
      console.error('Erro ao importar:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCharacters()
  }, [])

  if (checking) return null;

  if (characters.length === 0) {
    return <ImportPrompt onImport={handleImport} loading={loading} />;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Personagens</h1>
    </div>
  )
}

export default CharacterList
