<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CharacterController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::get('/import', [CharacterController::class, 'import']);
Route::get('/list', [CharacterController::class, 'index']);
Route::get('/character/{external_id}', [CharacterController::class, 'getCharacter']);
