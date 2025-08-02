const importData = ({ onImport, loading }) => {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
      <button
        onClick={onImport}
        disabled={loading}
        className="text-2xl px-8 py-4 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 disabled:bg-gray-400 transition-all"
      >
        {loading ? 'Importando...' : 'Importar Personagens'}
      </button>
    </div>
  )
}

export default importData
