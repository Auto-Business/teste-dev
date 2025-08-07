<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Route;

class RouteServiceProvider extends ServiceProvider
{
    /**
     * Define as rotas para sua aplicação.
     */
    public function boot(): void
    {
        $this->routes(function () {
            // carrega as rotas de API com prefixo /api
            Route::middleware('api')
                ->prefix('api')
                ->group(base_path('routes/api.php'));

            // carrega as rotas web (Blade, etc.)
            Route::middleware('web')
                ->group(base_path('routes/web.php'));
        });
    }
}
