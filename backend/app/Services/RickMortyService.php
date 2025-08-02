<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use App\Repositories\Interfaces\CharacterRepositoryInterface;

class RickMortyService
{
    protected $characterRepository;

    public function __construct(CharacterRepositoryInterface $characterRepository)
    {
        $this->characterRepository = $characterRepository;
    }

    public function getCharacterData(string $urlApi)
    {
        $response = Http::get($urlApi ?? "https://rickandmortyapi.com/api/character");

        if (!$response->successful()) {
            return null;
        }

        return $response->json();
    }

    public function saveCharacter(array $json): void
    {
        $characters = [];

        foreach ($json['results'] as $item) {
            $characters[] = [
                'id_esterno'    => $item['id'],
                'name'          => $item['name'],
                'status'        => $item['status'],
                'species'       => $item['species'],
                'gender'        => $item['gender'],
                'image'         => $item['image'],
                'origin_url'    => $item['origin']['url'],
                'location_url'  => $item['location']['url'],
                'created_at'    => now(),
                'updated_at'    => now(),
            ];
        }

        $this->characterRepository->upsertCharacters($characters);
    }


}