<?php

namespace App\Repositories;

use App\Models\Character;
use Illuminate\Support\Facades\DB;
use App\Repositories\Interfaces\CharacterRepositoryInterface;

class CharacterRepository implements CharacterRepositoryInterface
{
    public function upsertCharacters(array $data): void
    {
        DB::table('characters')->upsert(
            $data,
            ['external_id'],
            ['name', 'status', 'species', 'gender', 'image', 'origin', 'location', 'updated_at']
        );
    }

    public function getAllFiltred(array $filters, int $perPage = 15)
    {
        $query = Character::query();

        if (!empty($filters['name'])) {
            $query->where('name', 'like', '%' . $filters['name'] . '%');
        }

        if (!empty($filters['status'])) {
            $query->where('status', $filters['status']);
        }

        if (!empty($filters['type'])) {
            $query->where('type', 'like', '%' . $filters['type'] . '%');
        }

        if (!empty($filters['species'])) {
            $query->where('species', $filters['species']);
        }

        if (!empty($filters['gender'])) {
            $query->where('gender', $filters['gender']);
        }

        return $query->paginate($perPage);
    }

    public function getCharacter(int $external_id)
    {
        return Character::findOrFail($external_id);
    }

}
