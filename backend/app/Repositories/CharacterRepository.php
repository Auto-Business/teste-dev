<?php

namespace App\Repositories;

use App\Models\Character;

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

}
