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

    public function getCharacterData(string $urlApi = null)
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
        do{
            foreach ($json['results'] as $item) {
                $characters[] = [
                    'external_id'    => $item['id'],
                    'name'          => $item['name'],
                    'status'        => $item['status'],
                    'species'       => $item['species'],
                    'gender'        => $item['gender'],
                    'image'         => $item['image'],
                    'origin'    => $item['origin']['url'],
                    'location'  => $item['location']['url'],
                    'url'       => $item['url'],
                    'created_at'    => now(),
                    'updated_at'    => now(),
                ];
            }
            $json = $this->getCharacterData($json['info']['next']);
        }while($json['info']['next'] != null);
        
        $this->characterRepository->upsertCharacters($characters);
    }


}