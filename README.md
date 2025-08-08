# Projeto Inffus – Teste Desenvolvedor Web

Este repositório contém a implementação do teste para vaga de **Desenvolvedor Web** na Inffus, utilizando **Laravel** (Back‑end) e **Next.js** (Front‑end) para consumir e exibir dados da API Rick & Morty.

---

##  Estrutura do Repositório

```
Inffus Teste/
├─ backend-laravel/    # API Laravel
└─ frontend-next/      # App Next.js
```

---

##  Tecnologias

* **Back‑end**: PHP 8+, Laravel 10, MySQL
* **Front‑end**: Node.js 18+, Next.js 15, React, Tailwind CSS
* **Ferramentas**: Composer, npm, Git, XAMPP (Apache + MySQL)

---

##  Pré‑requisitos

* PHP 8.1 ou superior
* Composer
* MySQL (via XAMPP ou outro)
* Node.js (v18+) e npm
* Git

---

##  Configuração e Execução

### 1. Back‑end (Laravel)

```bash
# 1. Acesse a pasta do backend
cd backend-laravel

# 2. Instale dependências
composer install

# 3. Copie e configure o .env
cp .env.example .env
# Ajuste as variáveis DB_* para apontar ao seu MySQL

# 4. Gere a chave de aplicação
php artisan key:generate

# 5. Rode migrations
php artisan migrate

# 6. Inicie o servidor
php artisan serve
# API disponível em http://localhost:8000/api/characters
```

### 2. Front‑end (Next.js)

```bash
# 1. Acesse a pasta do frontend
cd frontend-next

# 2. Copie e configure as variáveis de ambiente
cp .env.example .env.local
# Defina:
# NEXT_PUBLIC_API_URL=http://localhost:8000/api

# 3. Instale dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
# App disponível em http://localhost:3000/characters
```

---

## 🔍 Testando a API Manualmente

1. Liste todos os personagens (paginado):

   ```
   GET http://localhost:8000/api/characters
   ```

2. Aplique filtros e paginação:

   ```
   GET http://localhost:8000/api/characters?name=rick&status=alive&species=Human&page=2&per_page=5
   ```
