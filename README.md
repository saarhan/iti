# ITI — Post Desk

Full-stack posts management app built with a Laravel 9 REST API (Sanctum authentication, image uploads, soft-delete trash) and a React 18 + Vite frontend.

## Overview

ITI — Post Desk is a full-stack web application for managing posts. A Laravel 9 backend exposes a REST API with token-based authentication, and a separate React 18 single-page application in `frontend/` consumes that API. Authenticated users can create, read, update, and delete posts, attach an image to a post, and recover deleted posts from a trash area before removing them permanently.

## Features

- Token-based authentication with Laravel Sanctum (register, login, logout, and profile)
- Password reset flow (forgot password and reset password endpoints)
- Full CRUD for posts: create, list, view, update, and delete
- Image upload support for posts
- Slug-based post URLs, generated with Eloquent Sluggable
- Soft deletes with a trash list, restore, and permanent (force) delete
- All post endpoints are protected: a valid Sanctum token is required to read or write posts

## Tech Stack

### Backend

- PHP ^8.0.2
- Laravel 9 (`laravel/framework` ^9.19)
- Laravel Sanctum ^3.0 for API token authentication
- Laravel UI ^4.0
- Eloquent Sluggable (`cviebrock/eloquent-sluggable` ^9.0) for slug generation
- MySQL (default database connection in `.env.example`)

### Frontend

- React 18.3
- Vite 5 with `@vitejs/plugin-react`
- React Router DOM 6 for client-side routing

## Project Structure

```text
iti/
├── app/          # Laravel application code (controllers, models, etc.)
├── config/       # Laravel configuration files
├── database/     # Migrations, factories, and seeders
├── frontend/     # React 18 + Vite single-page application
├── plan/         # Project planning documents (analysis, ERD, API plan, tasks)
├── public/       # Web server document root
├── resources/    # Laravel views and frontend assets
├── routes/       # Route definitions (api.php, web.php, channels.php, console.php)
├── storage/      # Logs, cache, and uploaded files
└── tests/        # PHPUnit tests
```

The repository also contains `.cursor/rules/` with editor rules for the project.

## Getting Started

### Prerequisites

- PHP 8.0.2 or higher
- Composer
- MySQL
- Node.js and npm (for the frontend)

### Backend

Clone the repository and install the PHP dependencies:

```bash
git clone https://github.com/saarhan/iti.git
cd iti
composer install
```

Create your environment file from the example and generate an application key:

```bash
cp .env.example .env
php artisan key:generate
```

Configure your database connection in `.env` (the defaults in `.env.example` use MySQL), then run the migrations:

```bash
php artisan migrate
```

Start the development server:

```bash
php artisan serve
```

The API will be available at `http://127.0.0.1:8000/api`.

### Frontend

In a separate terminal, install the frontend dependencies and start the Vite development server:

```bash
cd frontend
npm install
npm run dev
```

The frontend reads the API base URL from `VITE_API_URL`. Copy `frontend/.env.example` to `frontend/.env` if you need to change it; the example value is:

```text
VITE_API_URL=http://127.0.0.1:8000/api
```

Other frontend scripts defined in `frontend/package.json` are `npm run build` (production build) and `npm run preview` (preview the production build).

## API Overview

All endpoints are defined in `routes/api.php` and are prefixed with `/api`. Endpoints marked "Yes" require a valid Laravel Sanctum token (`Authorization: Bearer <token>`).

| Method | Endpoint | Description | Auth required |
| --- | --- | --- | --- |
| POST | `/api/register` | Register a new user | No |
| POST | `/api/login` | Log in and receive a token | No |
| POST | `/api/forgot-password` | Request a password reset link | No |
| POST | `/api/reset-password` | Reset the password | No |
| GET | `/api/user` | Get the authenticated user | Yes |
| POST | `/api/logout` | Log out | Yes |
| GET | `/api/profile` | Get the authenticated user's profile | Yes |
| GET | `/api/posts/trash` | List soft-deleted posts | Yes |
| POST | `/api/posts/{id}/restore` | Restore a soft-deleted post | Yes |
| DELETE | `/api/posts/{id}/force` | Permanently delete a post | Yes |
| GET | `/api/posts` | List posts | Yes |
| POST | `/api/posts` | Create a post | Yes |
| GET | `/api/posts/{post}` | Get a single post | Yes |
| PUT/PATCH | `/api/posts/{post}` | Update a post | Yes |
| DELETE | `/api/posts/{post}` | Soft-delete a post | Yes |

## Author

**Hesham Mahmoud Sarhan**

- GitHub: [github.com/saarhan](https://github.com/saarhan)
- LinkedIn: [linkedin.com/in/hesham-sarhan-2ba2a437a](https://www.linkedin.com/in/hesham-sarhan-2ba2a437a/)
