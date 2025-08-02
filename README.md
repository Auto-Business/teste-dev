# Rick & Morty
Projeto fullstack com backend em Laravel e frontend em React, que permite importar e listar personagens da API pública de Rick and Morty, com filtros e paginação.

## Tecnologias utilizadas

* Backend: Laravel 10, PHP 8.x, MySQL
* Frontend: React 18, Vite, TailwindCSS
* API externa: [https://rickandmortyapi.com/](https://rickandmortyapi.com/)

---

## ⚙️ Requisitos

* PHP 8.1+
* Composer
* MySQL (ou outro banco compatível)
* Node.js 18+
* npm ou yarn

---

## 📆 Backend (Laravel)

### 1. Acesse a pasta do projeto Laravel

```bash
cd backend
```

### 2. Instale as dependências

```bash
composer install
```

### 3. Copie o arquivo de ambiente

```bash
cp .env.example .env
```

### 4. Configure o `.env` o host da API e com seu banco de dados

Exemplo:

```dotenv
API_HOST="https://rickandmortyapi.com/api/character"

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=inffus
DB_USERNAME=root
DB_PASSWORD=
```
### 5. Crie o schema `inffus` no MySQL manualmente (ou pelo phpMyAdmin ou client MySQL).

### 6. Gere a key da aplicação

```bash
php artisan key:generate
```

### 7. Rode as migrations

```bash
php artisan migrate
```

### 8. Suba o servidor de desenvolvimento

```bash
php artisan serve
```

O backend estará disponível em `http://127.0.0.1:8000`

---

## 💻 Frontend (React + Vite)

### 1. Acesse a pasta do frontend

```bash
cd frontend
```

### 2. Instale as dependências

```bash
npm install
# ou
yarn
```

### 3. Configure a URL da API no `.env`

Crie um arquivo `.env` na pasta `frontend` com:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

### 4. Rode o servidor frontend

```bash
npm run dev
# ou
yarn dev
```

A interface estará disponível em `http://localhost:5173`

---

## 📌 Funcionalidades

* ✅ Importação automática ou manual de personagens
* ✅ Filtros por nome, status, gênero e espécie
* ✅ Paginação
* ✅ Visualização individual dos personagens

---

## 📁 Estrutura de pastas (Laravel)

```
app/
├── Http/
│   ├── Controllers/
│   │   └── CharacterController.php
├── Services/
│   └── RickMortyService.php
├── Models/
│   └── Character.php
├── Repositories/
│   ├── Interfaces/
│   │   └── CharacterRepositoryInterface.php
│   └── CharacterRepository.php
routes/
└── api.php
```

---
## 📁 Estrutura de pastas (React)

```
src/
├── components/
│   └── CharacterCard.jsx
│   └── CharacterList.jsx
│   └── ImportData.jsx
│   └── Pagination.jsx
├── pages/
│   └── CharacterDetails.jsx
│   └── Character.jsx
├── services/
└── └── characterApi.js

```

---
## 🛠️ Observações

* Certifique-se de que o Laravel está acessível no navegador via `http://127.0.0.1:8000`
* Caso use WAMP/XAMPP, use o domínio ou porta correspondente no `VITE_API_BASE_URL`
* Para reiniciar os dados, você pode truncar a tabela `characters` e recarregar via botão de importação no frontend

---

## 📄 Licença

MIT
