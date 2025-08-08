// frontend-next/src/app/characters/page.js

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default async function CharactersPage({ searchParams }) {
  // 1️⃣ Await nos params
  const params    = await searchParams
  const page      = parseInt(params.page ?? '1', 10)
  const name      = params.name    ?? ''
  const status    = params.status  ?? ''
  const species   = params.species ?? ''
  const gender    = params.gender  ?? ''

  // 2️⃣ Monta URL da API com todos os filtros
  const apiUrl = new URL('http://localhost:8000/api/characters')
  apiUrl.searchParams.set('page', page.toString())
  if (name)    apiUrl.searchParams.set('name', name)
  if (status)  apiUrl.searchParams.set('status', status)
  if (species) apiUrl.searchParams.set('species', species)
  if (gender)  apiUrl.searchParams.set('gender', gender)

  // 3️⃣ Fetch na API Laravel
    const res = await fetch(apiUrl.toString(), { next: { revalidate: 60 }});

  if (!res.ok) throw new Error(`Erro ao buscar personagens: ${res.statusText}`)
  const json        = await res.json()
  const data        = json.data ?? []
  const currentPage = json.meta?.current_page ?? json.current_page ?? 1
  const lastPage    = json.meta?.last_page    ?? json.last_page    ?? 1

  return (
    <main className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Personagens Rick & Morty</h1>

      {/* ==== FORMULÁRIO DE FILTROS ==== */}
      <form method="get" className="mb-6 flex flex-wrap gap-2">
        <input
          type="text"
          name="name"
          placeholder="Nome"
          defaultValue={name}
          className="border rounded px-3 py-1"
        />

        <select
          name="status"
          defaultValue={status}
          className="border rounded px-3 py-1"
        >
          <option value="">Status</option>
          <option value="Alive">Alive</option>
          <option value="Dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>

        <select
          name="species"
          defaultValue={species}
          className="border rounded px-3 py-1"
        >
          <option value="">Espécie</option>
          <option value="Human">Human</option>
          <option value="Alien">Alien</option>
          {/* adicione mais se quiser */}
        </select>

        <select
          name="gender"
          defaultValue={gender}
          className="border rounded px-3 py-1"
        >
          <option value="">Gênero</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Genderless">Genderless</option>
          <option value="unknown">Unknown</option>
        </select>

        <button
          type="submit"
          className="px-4 py-1 bg-blue-600 text-white rounded"
        >
          Filtrar
        </button>
      </form>

      {/* ==== LISTAGEM ==== */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.map(p => (
          <li key={p.id} className="border rounded p-2 shadow">
            <Image
              src={p.image}
              alt={p.name}
              width={200}
              height={200}
              className="mx-auto rounded"
            />
            <Link
              href={`/characters/${p.id}`}
              className="block mt-2 text-center font-medium hover:underline"
            >
              {p.name}
            </Link>
          </li>
        ))}
      </ul>

      {/* ==== PAGINAÇÃO ==== */}
      <nav className="flex justify-between mt-6">
        {currentPage > 1 ? (
          <Link
            href={{
              pathname: '/characters',
              query: { ...params, page: currentPage - 1 }
            }}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            ← Anterior
          </Link>
        ) : <span />}

        {currentPage < lastPage ? (
          <Link
            href={{
              pathname: '/characters',
              query: { ...params, page: currentPage + 1 }
            }}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            Próxima →
          </Link>
        ) : <span />}
      </nav>
    </main>
  )
}
