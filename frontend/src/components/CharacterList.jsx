import { Link } from "react-router-dom";

function CharacterList({ characters }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Personagens</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {characters.map(character => (
            <div
              key={character.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={character.image}
                alt={character.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold">{character.name}</h2>
                <p className="text-gray-600 text-sm">Espécie: {character.species}</p>
                <p className="text-gray-600 text-sm">Status: {character.status}</p>
                <Link
                  to={`/character/${character.id}`}
                  className="text-blue-500 hover:underline text-sm mt-2 inline-block"
                >
                  Ver detalhes
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CharacterList;
