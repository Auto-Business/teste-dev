<?php

namespace App\Repositories\Interfaces;

interface CharacterRepositoryInterface
{
     public function upsertCharacters(array $data): void;
     public function getAllFiltred(array $filters = [], int $perpage);
     public function getCharacter(int $external_id);
}
