<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Character;
use Illuminate\Support\Facades\Cache;

class CharacterController extends Controller
{
    /**
     * Lista personagens com filtros e paginação
     */
    public function index(Request $request)
{
    // 1️⃣ Monta a query base com filtros
    $query = Character::query();
    $query->when($request->filled('name'),    fn($q) => $q->where('name', 'like', "%{$request->name}%"));
    $query->when($request->filled('status'),  fn($q) => $q->where('status', $request->status));
    $query->when($request->filled('species'), fn($q) => $q->where('species', $request->species));
    $query->when($request->filled('gender'),  fn($q) => $q->where('gender', $request->gender));

    // 2️⃣ Pega per_page e page da query string (defaults)
    $perPage = $request->input('per_page', 10);
    $page    = $request->input('page', 1);

    // 3️⃣ Gera chave única de cache com filtros + página
    $cacheKey = 'characters:' . md5(
        implode('|', [
            $perPage,
            $page,
            $request->name,
            $request->status,
            $request->species,
            $request->gender,
        ])
    );

    // 4️⃣ Busca do cache ou executa a query + paginate
    $characters = Cache::remember(
        $cacheKey,
        now()->addMinutes(5),
        fn() => $query->paginate($perPage, ['*'], 'page', $page)
    );

    // 5️⃣ Retorna JSON
    return response()->json($characters);
}
}
