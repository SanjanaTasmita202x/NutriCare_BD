# NutriCare BD — Home & Authentication Build

Minimal standalone React + Vite (JavaScript) build containing **Home / Dashboard**, **Sign Up**, **Sign In**, and **Profile**, backed by Supabase Authentication and the `profiles` table.

## Included Pages

- **Home / Dashboard** (`src/features/main-pages/home/HomeView.jsx`)
- **Sign In** (`src/features/main-pages/sign-in/LoginView.jsx`)
- **Sign Up** (`src/features/main-pages/sign-up/SignupView.jsx`)
- **Profile** (`src/features/main-pages/profile/ProfileView.jsx`)

## Core Architecture

- **Supabase Client:** `src/core/lib/supabaseClient.js` (public URL & publishable client configuration only)
- **Authentication:** `src/core/context/AuthContext.jsx` (session restoration, Sign In, Sign Up with minimum 8-character password validation, Log Out)
- **Profile Data & Guest Fallback:** `src/core/context/AppDataContext.jsx` and `src/core/utils/storage.js`

## Running Locally

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production (`dist/`):
   ```bash
   npm run build
   ```
4. Preview production build:
   ```bash
   npm run preview
   ```
