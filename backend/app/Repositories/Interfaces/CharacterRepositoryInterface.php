<?php

namespace App\Repositories\Interfaces;

interface CharacterRepositoryInterface
{
     public function upsertCharacters(array $data): void;
}
