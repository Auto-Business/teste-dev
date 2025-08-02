<?php
namespace App\Http\Controllers;

use App\Models\Character;
use App\Services\RickMortyService;
use Illuminate\Http\Request;
use App\Repositories\CharacterRepository;

class CharacterController extends Controller
{
    protected $characterService;
    protected $characterRepository;

    public function __construct(RickMortyService $characterService, CharacterRepository $characterRepository)
    {
        $this->characterService = $characterService;
        $this->characterRepository = $characterRepository;
    }

    public function import()
    {
        $json = $this->characterService->getCharacterData();
        $this->characterService->saveCharacter($json);
        return response()->json(['message' => 'Importação realizada com sucesso!']);
    }

    public function index(Request $request)
    {
        $filters = $request->only(['name', 'status', 'type', 'species', 'gender']);
        $characters = $this->characterRepository->getAllFiltred($filters);

        return response()->json($characters);
    }

    public function getCharacter(int $external_id)
    {
        $character = $this->characterRepository->getCharacter($external_id);
        return response()->json($character);
    }
}
