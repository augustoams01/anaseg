# Portal e Sistema ANASEG

Aplicação Laravel + Inertia.js + React + TypeScript para o novo portal da ANASEG - Associação Nacional dos Analistas do Seguro Social.

## Stack

- Laravel 13
- PHP 8.3+
- MySQL 8+
- Inertia.js
- React 18
- TypeScript
- Tailwind CSS 4
- Vite 8
- Spatie Laravel Permission
- HTML Purifier

## Módulos Entregues Nesta Etapa

- Bootstrap Laravel/Inertia/React/TypeScript/Tailwind.
- Autenticação via Laravel Breeze.
- RBAC real com roles e permissões granulares.
- Layouts: público, administrativo, associado e autenticação herdada do Breeze.
- Portal público com homepage inspirada na referência visual, publicações, páginas institucionais, FAQ, contato, filiação e páginas legais.
- CMS inicial de publicações com criar, listar, ver, editar, excluir, publicar, arquivar e restaurar.
- Formulário público de contato persistindo em `contact_messages`.
- Formulário público de filiação persistindo em `affiliations` com protocolo.
- Painel administrativo com dashboard real, revisão de contatos e revisão de filiações.
- Área do associado protegida por autenticação e role.
- Middleware de cabeçalhos de segurança.
- Sanitização backend de HTML em publicações.
- Testes de autenticação herdados do Breeze e testes dos fluxos novos.

## Instalação Local

```bash
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
npm run build
php artisan serve --host=127.0.0.1 --port=8000
```

## Banco de Dados

O `.env.example` está configurado para MySQL:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=anaseg_sys
DB_USERNAME=root
DB_PASSWORD=
```

Crie o banco antes das migrations quando necessário:

```bash
mysql -h 127.0.0.1 -u root -e "CREATE DATABASE IF NOT EXISTS anaseg_sys CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
```

## Acessos Iniciais

Administrador:

```text
E-mail: admin@anaseg.org
Senha: password
```

Associado:

```text
E-mail: associado@anaseg.org
Senha: password
```

## Rotas Principais

- Portal: `/`
- Publicações: `/publicacoes`
- Contato: `/contato`
- Filie-se: `/filie-se`
- Login: `/login`
- Painel: `/painel`
- Área do associado: `/associado`

## Comandos de Verificação

```bash
php artisan route:list
npm run build
php artisan test
```

Resultado validado nesta etapa:

```text
npm run build: OK
php artisan test: 33 testes, 92 assertions, OK
```

## Roles Iniciais

- Super Administrador
- Administrador
- Editor
- Autor
- Moderador
- Diretoria
- Conselho
- Departamento
- Associado

## Próximas Fases Naturais

- CRUD completo de categorias, tags, mídia, FAQ, diretoria, conselhos e documentos.
- Gerenciamento administrativo de usuários, roles e permissões.
- Módulos de enquetes, avaliações, fórum e notificações.
- Importador WordPress idempotente.
- SEO avançado com sitemap, metadados dinâmicos e dados estruturados.
- Uploads com validação de MIME/conteúdo e biblioteca de mídia integrada ao editor.
- Pipeline de deploy com cache, queue worker, scheduler e backup.