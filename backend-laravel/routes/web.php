<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CharacterController;

Route::get('/', function () {
    return view('welcome');
});

// Rotas de API (JSON) dentro do web.php
Route::prefix('api')->group(function () {

    // Rota de teste
    Route::get('/teste', function () {
        return response()->json(['mensagem' => 'API funcionando!']);
    });

    // Listagem de personagens
    Route::get('/characters', [CharacterController::class, 'index']);

    // Detalhes de um personagem
    Route::get('/characters/{id}', [CharacterController::class, 'show']);
});
