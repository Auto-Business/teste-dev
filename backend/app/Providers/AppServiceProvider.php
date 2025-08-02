<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use App\Repositories\CharacterRepository;
use App\Repositories\Interfaces\CharacterRepositoryInterface;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(CharacterRepositoryInterface::class, CharacterRepository::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
