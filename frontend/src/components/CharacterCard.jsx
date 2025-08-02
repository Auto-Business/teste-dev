import { Link } from 'react-router-dom'

export default function CharacterCard({ character }) {
  return (
    <Link to={`/characters/${character.id}`} className="block">
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
        <img
          src={character.image}
          alt={character.name}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h2 className="text-lg font-semibold">{character.name}</h2>
          <p className="text-gray-600">Status: {character.status}</p>
          <p className="text-gray-600">Espécie: {character.species}</p>
        </div>
      </div>
    </Link>
  )
}
