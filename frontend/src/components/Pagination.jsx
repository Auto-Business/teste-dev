function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages === 0) return null

  const paginationRange = () => {
    const delta = 2
    const range = []
    let l

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - delta && i <= currentPage + delta)
      ) {
        range.push(i)
      } else if (l && l !== '...') {
        range.push('...')
      }
      l = range[range.length - 1]
    }
    return range
  }

  const pages = paginationRange()

  return (
    <nav className="flex justify-center items-center space-x-2 mt-8" aria-label="Pagination">
      <button
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
        className="px-3 py-1 rounded bg-gray-300 disabled:opacity-50 hover:bg-gray-400"
      >
        {'<<'}
      </button>

      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 rounded bg-gray-300 disabled:opacity-50 hover:bg-gray-400"
      >
        {'<'}
      </button>

      {pages.map((page, index) =>
        page === '...' ? (
          <span key={index} className="px-3 py-1 select-none">
            ...
          </span>
        ) : (
          <button
            key={index}
            onClick={() => onPageChange(page)}
            className={`px-3 py-1 rounded hover:bg-blue-500 hover:text-white ${
              page === currentPage ? 'bg-blue-600 text-white' : 'bg-gray-200'
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 rounded bg-gray-300 disabled:opacity-50 hover:bg-gray-400"
      >
        {'>'}
      </button>

      <button
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 rounded bg-gray-300 disabled:opacity-50 hover:bg-gray-400"
      >
        {'>>'}
      </button>
    </nav>
  )
}

export default Pagination
