# NutriCare BD

NutriCare BD is a nutrition, calorie-tracking, and daily wellness web application tailored for Bangladeshi diets. Built with React, Vite, and Supabase, it helps users track everyday local and international foods, understand body metrics, and plan balanced daily meals from ingredients they already have at home.

## Why NutriCare BD?

Many nutrition apps are built around Western food databases and scatter daily health tools across separate workflows. NutriCare BD brings everything into one place with local context:

- **Bangladeshi food coverage:** Includes 348 Bangladeshi and everyday global foods with English names, Bengali script, and phonetic search support (e.g., searching `"bhat"` or `"dal"`).
- **Connected daily tools:** Links profile details, BMI, BMR/TDEE calorie targets, food logging, weight tracking, and meal planning into one workflow.
- **Practical meal planning:** Builds Breakfast, Lunch, Dinner, and optional Snack suggestions from the ingredients currently in your kitchen.
- **Condition-aware guidance:** Offers quick food references for Uric Acid / Gout, Diabetes, High Cholesterol, and weight-management habits.

---

## Key Features

- **Home Dashboard (`home-screen`):** Shows today's logged calories, weight progress, active daily calorie target, pantry count, and quick-access cards for every tool.
- **Food Library (`food-library`):** Browse and filter 348 foods by category and Bangladeshi/Global cuisine, with English search, Bengali Unicode normalization, and transliteration matching.
- **Daily Food Log & History (`daily-calorie-log`):** Log foods under Breakfast, Lunch, Dinner, or Snacks using a live search modal, view meal and daily calorie totals, and inspect archived previous days after midnight date rollover.
- **BMR & TDEE Calculator (`bmr-calculator`):** Calculates BMR using the Mifflin-St Jeor equation and estimates maintenance calories (TDEE) across five activity levels. Adults (18+) can set Lose, Maintain, or Gain Weight targets that automatically sync to the Diet Planner and log via Supabase RPC when signed in; users under 18 receive a growth-safety notice instead of calorie-goal planning.
- **Personalized Diet Planner (`diet-planner`):** Manage your available pantry items (with a 24-hour automatic reset cycle), use either your BMR goal or a manual calorie target, and generate a structured daily plan across Breakfast, Lunch, Dinner, and Snacks with meal-compatibility rules and suggested additions.
- **BMI Calculator (`bmi-calculator`):** Computes Body Mass Index (`kg/m^2`), classifies results using WHO categories (`Underweight`, `Normal`, `Overweight`, `Obese`), and prefills height/weight from your profile when available.
- **Health Food Guide (`health-guide`):** Searchable **Recommended** and **Limit** food lists for **Uric Acid / Gout**, **Diabetes**, and **High Cholesterol** (60 items per condition; 180 total).
- **Diet-Friendly Food Habits (`diet-habits-view`):** Curated recommendations for **Lose Weight** (41 foods) and **Gain Weight** (32 foods) resolved directly from the Food Library with search, category filter, and alphabetical sorting.
- **Weight History & Progress Graph (`history-progress`):** Add, edit, and delete dated weight records, view Starting, Current, and Change summary cards, and inspect an interactive SVG progress chart that unlocks once at least 5 valid entries are recorded.
- **Wellness Tips (`WellnessTipBell`):** Header notification popover rotating through 20 Bangladeshi lifestyle and nutrition tips with daily non-repeating rotation.
- **Profile & Authentication (`profile-setup`, `login-screen`, `signup-screen`):** Email/password Sign Up (minimum 8-character password), Sign In, session restoration, Log Out, and personal profile management (`name`, `age`, `gender`, `height`, `weight`).

---

## How It Works: Guest Mode vs. Signed-In Users

You can use NutriCare BD immediately as a **Guest** or create an account for cloud sync:

- **Guest Mode:** Works right away without signing in. Profile data, today's food log, archived food history, weight entries, pantry items, wellness tip state, and targets are stored locally in browser `localStorage` with automatic daily rollovers.
- **Signed-In Mode:** Uses Supabase Authentication. Signing in loads your cloud profile, food logs, weight history, and today's diet plan, persists updates across devices, and isolates user-scoped browser storage keys per account ID. Signing out or switching accounts clears in-memory state cleanly.

---

## Technology Stack

- **Frontend:** React 18 (`^18.3.1`), React DOM (`^18.3.1`)
- **Build Tool:** Vite 6 (`^6.0.0`) with `@vitejs/plugin-react` (`^4.3.4`)
- **Language & Styling:** JavaScript (ES Modules / JSX), modular CSS, Google Fonts (`Inter`)
- **Backend & Auth:** Supabase (`@supabase/supabase-js` `^2.120.0`)
- **Offline Persistence:** Browser `localStorage` fallback via shared storage utilities

---

## Project Structure

```text
NutriCare BD/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── README.md
├── TESTING_AND_DEMO.md
├── SUBMISSION_CHECKLIST.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── core/
    │   ├── components/       # SplashScreen
    │   ├── context/          # AuthContext, AppDataContext
    │   ├── data/             # Shared 348-food catalog (foodDatabase.js)
    │   ├── lib/              # Supabase client initialization (supabaseClient.js)
    │   ├── styles/           # Shared theme/layout CSS and calculator CSS
    │   └── utils/            # localStorage helpers, date helpers, weight sorting
    └── features/
        ├── bmi/              # BMI calculator view & formula helpers
        ├── bmr/              # BMR/TDEE/goal view & Mifflin-St Jeor helpers
        ├── daily-food-log/   # Meal logging view, AddFoodModal, totals & history
        ├── diet-habits/      # Lose/Gain weight food habits view, data & CSS
        ├── diet-planner/     # Meal plan generator, PantryFoodModal & algorithm
        ├── food-library/     # Searchable 348-food browser & FoodCard
        ├── health-guide/     # Condition guides (Uric Acid, Diabetes, Cholesterol)
        ├── main-pages/       # HomeView, DashboardNav, LoginView, SignupView, ProfileView
        ├── weight-history/   # Weight log view, SVG WeightProgressChart & helpers
        └── wellness/         # Header WellnessTipBell & daily tip dataset
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or newer recommended)
- **npm** (bundled with Node.js)

### Local Setup

1. Clone the repository and open the project folder:
   ```bash
   git clone https://github.com/SanjanaTasmita202x/NutriCare_BD.git
   cd NutriCare_BD
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the local URL shown in the terminal (typically `http://localhost:5173/`).

> **Windows PowerShell tip:** If PowerShell execution policy blocks `npm`, run `npm.cmd install` and `npm.cmd run dev` instead.

### Environment Variables

No `.env` or `.env.example` file is required to run locally in the current setup—`src/core/lib/supabaseClient.js` connects directly using the hosted Supabase project URL and public publishable client configuration. `.gitignore` excludes `.env`, `.env.local`, and `.env.*.local` so local overrides are never committed.

---

## Supabase & Backend Overview

The frontend communicates with an already provisioned Supabase project through the singleton client in [supabaseClient.js](src/core/lib/supabaseClient.js) and centralized data layer in [AppDataContext.jsx](src/core/context/AppDataContext.jsx):

- **Authentication:** Supabase Auth (`signInWithPassword`, `signUp`, `getSession`, `onAuthStateChange`, `signOut`).
- **Database Tables Used:**
  - `profiles` — User profile (`name`, `age`, `gender`, `height`, `weight`)
  - `food_logs` — Daily meal entries (`log_date`, `meal_type`, `food_id`, `food_name`, `grams`, `calories`)
  - `weight_logs` — Dated body-weight entries (`weight`, `recorded_at`)
  - `user_diet_plans` — Daily generated meal plans keyed by `user_id` and `plan_date` (using `Asia/Dhaka` calendar dates)
- **Database RPC Used:**
  - `calculate_and_log_bmr` — Records adult (18+) BMR and calorie-goal calculations on the backend (`p_age`, `p_gender`, `p_height_cm`, `p_weight_kg`, `p_activity_multiplier`, `p_goal`, `p_target_weight_kg`).

*(No SQL migration scripts are bundled in this repository; schema, tables, RLS policies, and RPC functions live on the hosted Supabase project.)*

---

## Build for Production

Generate an optimized production bundle in `dist/`:

```bash
npm run build
```

Preview the compiled `dist/` build locally:

```bash
npm run preview
```

[vite.config.js](vite.config.js) splits React (`vendor-react`) and Supabase (`vendor-supabase`) dependencies into separate vendor chunks alongside the main app stylesheet and bundle.

---

## Security & Privacy

- **User data isolation:** Authenticated queries filter and upsert by the signed-in user's `user_id`, and clearing or switching sessions increments an internal `sessionSeqRef` guard and resets in-memory state immediately to prevent cross-user data leaks.
- **Guest privacy:** Guest mode stores data only in the local browser (`localStorage`) without sending personal health entries to the backend.
- **Under-18 protection:** BMR/TDEE goal planning and `calculate_and_log_bmr` backend logging are skipped when age is under 18.
- **No secret keys in code or Git:** Only the public client publishable configuration is present in `supabaseClient.js`. Never store Supabase service-role keys, database passwords, or private tokens in frontend source files, `.env` commits, or documentation.

---

## Project Status & Companion Docs

All 13 feature areas are implemented in `src/`, wired through `src/App.jsx` and `HomeView.jsx`, and pass `npm run build` cleanly into `dist/`.

Additional project documentation included in this repository:
- [TESTING_AND_DEMO.md](TESTING_AND_DEMO.md) — Startup checklist and step-by-step live demo walkthrough
- [SUBMISSION_CHECKLIST.md](SUBMISSION_CHECKLIST.md) — Clean ZIP packaging and repository verification checklist
