// frontend-next/src/app/characters/[id]/page.js

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default async function CharacterDetail({ params }) {
  // ▲ aguarda o objeto de params
  const { id } = await params

  // 1️⃣ Busca o personagem por ID na API Laravel
  const res = await fetch(
   `http://localhost:8000/api/characters/${id}`,
   { next: { revalidate: 60 } }
 );

  // 2️⃣ Se der erro, mostra mensagem de “não encontrado”
  if (!res.ok) {
    return (
      <main className="p-4">
        <h1 className="text-xl font-bold mb-4">Personagem não encontrado</h1>
        <Link href="/characters" className="text-blue-500 hover:underline">
          ← Voltar à lista
        </Link>
      </main>
    )
  }

  // 3️⃣ Converte o JSON
  const personagem = await res.json()

  return (
    <main className="p-4 max-w-lg mx-auto">
      <Link href="/characters" className="inline-block mb-4 text-blue-500 hover:underline">
        ← Voltar
      </Link>
      <div className="border rounded shadow-lg p-6 flex flex-col items-center">
        <Image
          src={personagem.image}
          alt={personagem.name}
          width={300}
          height={300}
          className="rounded mb-4"
        />
        <h1 className="text-3xl font-bold mb-2">{personagem.name}</h1>
        <ul className="space-y-1 text-lg">
          <li><strong>Status:</strong> {personagem.status}</li>
          <li><strong>Espécie:</strong> {personagem.species}</li>
          {personagem.type && <li><strong>Tipo:</strong> {personagem.type}</li>}
          <li><strong>Gênero:</strong> {personagem.gender}</li>
        </ul>
      </div>
    </main>
  )
}
