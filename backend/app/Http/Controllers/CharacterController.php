<?php
namespace App\Http\Controllers;

use App\Models\Character;
use App\Services\RickMortyService;
use Illuminate\Http\Request;
use App\Repositories\CharacterRepositoryInterface;

class CharacterController extends Controller
{
    protected $characterService;

    public function __construct(RickMortyService $characterService)
    {
        $this->characterService = $characterService;
    }

    public function import()
    {
        $json = $this->characterService->getCharacterData();
        $this->characterService->saveCharacter($json);
        return response()->json(['message' => 'Importação realizada com sucesso!']);
    }
}
