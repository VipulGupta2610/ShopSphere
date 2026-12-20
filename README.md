# ShopSphere — Full-Stack E-Commerce Application

ShopSphere is a modern, full-stack e-commerce web application built with **React (Vite + Tailwind CSS)** on the frontend and **PHP Laravel (REST API + Sanctum + MySQL)** on the backend.

## Technologies Used

- **Frontend:** React.js, Vite, Tailwind CSS, React Router DOM, Axios, Lucide React
- **Backend:** PHP 8.3+, Laravel 13, Laravel Sanctum, Eloquent ORM
- **Database:** MySQL 8.0+

## Project Structure

```text
ShopSphere/
├── backend/     # Laravel REST API, Sanctum auth, migrations, seeders
└── frontend/    # React + Vite + Tailwind CSS SPA
```

## Database Setup

1. Create a MySQL database named `shopsphere`:
   ```sql
   CREATE DATABASE shopsphere CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. Update `backend/.env` with your MySQL credentials (`DB_DATABASE=shopsphere`, `DB_USERNAME=root`, `DB_PASSWORD=your_password`).

## Backend Setup & Startup

```bash
cd backend
composer install
cp .env.example .env   # (if .env does not exist)
php artisan key:generate
php artisan storage:link
php artisan migrate --seed
php artisan serve
```

The Laravel API will run at `http://localhost:8000` (`http://localhost:8000/api`).

## Frontend Setup & Startup

```bash
cd frontend
npm install
cp .env.example .env   # (if .env does not exist)
npm run dev
```

The React app will run at `http://localhost:5173`.

## Demo Login Credentials

- **Admin Account:**
  - Email: `admin@shopsphere.com`
  - Password: `password`
- **Customer Account:**
  - Email: `customer@shopsphere.com`
  - Password: `password`
