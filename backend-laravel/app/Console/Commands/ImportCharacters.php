<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use App\Models\Character;

class ImportCharacters extends Command
{
    protected $signature = 'import:characters';
    protected $description = 'Importa personagens da API Rick and Morty e salva no banco de dados';

    public function handle()
    {
        $this->info('🔄 Importando personagens da API Rick and Morty...');

        $page = 1;

        do {
            // Faz a requisição para a API com paginação
            $response = Http::get("https://rickandmortyapi.com/api/character?page={$page}");

            if ($response->failed()) {
                $this->error("❌ Falha ao buscar dados na página {$page}");
                return;
            }

            $data = $response->json();

            foreach ($data['results'] as $char) {
                Character::updateOrCreate(
                    ['id' => $char['id']], // Usa o ID da API como chave
                    [
                        'name'    => $char['name'],
                        'status'  => $char['status'],
                        'species' => $char['species'],
                        'type'    => $char['type'],
                        'gender'  => $char['gender'],
                        'image'   => $char['image'],
                    ]
                );
            }

            $this->info("✅ Página {$page} importada com sucesso.");

            $page++;

        } while ($data['info']['next']); // Continua se houver próxima página

        $this->info('🎉 Importação concluída com sucesso!');
    }
}
