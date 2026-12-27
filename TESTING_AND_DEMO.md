# NutriCare BD — Testing & Live Demonstration Guide

This guide covers local startup, build verification, prerequisites, and a recommended step-by-step live demonstration flow across all 13 implemented feature areas of NutriCare BD.

---

## 1. Prerequisites

- **Node.js & npm:** Installed locally (Node.js v18+ recommended).
- **Web Browser:** Modern desktop browser (Chrome, Edge, or Firefox).
- **Network / Supabase Access:** Required for live authentication (`Sign Up`, `Sign In`), cloud synchronization (`profiles`, `food_logs`, `weight_logs`, `user_diet_plans`, `calculate_and_log_bmr` RPC), and loading the `Inter` Google Font.
- **Offline / Guest Support:** If unauthenticated or tested locally without cloud credentials, the application supports guest mode backed by browser `localStorage`.

---

## 2. Startup & Build Commands

Run commands inside `react-app/`:

```bash
# Install dependencies (first run or fresh copy)
npm install

# Start Vite development server (default http://localhost:5173/)
npm run dev

# Build production bundle into dist/
npm run build

# Serve the compiled dist/ build locally
npm run preview
```

> **Windows PowerShell note:** Use `npm.cmd` in place of `npm` if PowerShell script execution policies block the `.ps1` wrapper.

---

## 3. Recommended Live Teacher Demonstration Flow

Follow this sequence to showcase all 13 feature areas smoothly without backtracking:

1. **Splash Screen & Home / Dashboard**
   - Launch the app and observe the brief Splash Screen transitioning into the Home Dashboard (`HomeView`).
   - Show the Hero section, **Today's Health Overview** summary cards, and **Explore Your Wellness Tools** feature grid.

2. **Wellness Tips**
   - Click the notification bell icon in the top navigation bar (`WellnessTipBell`).
   - Show the daily practical wellness tip popover (20 unique Bangladeshi lifestyle/nutrition tips with non-repeating daily rotation).
   - Click outside or open the account dropdown to confirm clean popover closing.

3. **Sign Up / Sign In & Profile**
   - Demonstrate **Sign Up** (note the 8-character minimum password rule) or **Sign In** with a test demo account, or continue in Guest Mode.
   - Open **Profile**, inspect or save age, gender, height, and current weight, and return to Home to show overview updates.

4. **Food Library**
   - Open **Food Library** and highlight the 348-food catalog.
   - Test **Category filters** (e.g., Protein, Carbohydrates, Snacks) and **Cuisine filters** (Bangladeshi vs Global).
   - Search by English term (e.g., `"rice"`, `"hilsa"`), Bengali script, or transliterated query (e.g., `"bhat"`, `"dal"`).

5. **BMI Calculator**
   - Open **BMI Calculator**; note automatic prefill from Profile if available.
   - Enter height and weight, calculate BMI, and show the calculated score along with the WHO classification badge and explanatory feedback.

6. **BMR & TDEE Calculator**
   - Open **BMR & TDEE Calculator**.
   - Calculate baseline BMR/TDEE, then select a goal (**Lose Weight**, **Maintain Weight**, or **Gain Weight**) and target weight (for users aged 18+; under-18 users are shown the built-in safety restriction).
   - Point out that the calculated target syncs into the Diet Planner and logs via Supabase when signed in.

7. **Personalized Diet Planner**
   - Open **Personalized Diet Planner**.
   - Verify the target calorie value synced from BMR (or enter a custom calorie target).
   - Click **Add Food to Pantry** (`PantryFoodModal`) and add a balanced mix (for example: rice, lentils/dal, fish/chicken curry, vegetables, plus optional snacks).
   - Click **Generate Diet Plan** to show balanced **Breakfast**, **Lunch**, **Dinner**, and optional **Snacks** under the daily calorie ceiling, sensible food pairing rules (no Rice + Pasta/Noodles together, no Burger/Sandwich attached to Rice meals, no Fries + Wedges side-by-side), and **Suggested Additions**.
   - Mention the automatic 24-hour pantry reset cycle (countdown starts when the first item is added to an empty pantry).

8. **Daily Food Log & Food History**
   - Open **Daily Food Log**.
   - Add foods across the four ordered meal categories (**Breakfast**, **Lunch**, **Dinner**, **Snacks**) using the food search modal, adjust grams, and verify calorie totals update live.
   - Remove an entry and expand/view **Food History** for past daily summaries.

9. **Weight History & Progress Graph**
   - Open **Weight History & Progress**.
   - Point out the Starting, Current, and Change cards.
   - Add, edit, or delete sample weight entries. Note that the interactive SVG **Weight Progress Chart** remains locked below 5 valid entries and unlocks automatically once 5 valid records are present.

10. **Health Food Guide**
    - Open **Health Food Guide** and switch between **Uric Acid / Gout**, **Diabetes**, and **High Cholesterol**.
    - Switch tabs between **Recommended** and **Limit** foods (180 items total) and filter with search.

11. **Diet-Friendly Food Habits**
    - Open **Diet-Friendly Food Habits**.
    - Inspect **Lose Weight** (41 foods) and **Gain Weight** (32 foods), filter by category or search term, and observe alphabetical sorting and **Back to Options** navigation.

---

## 4. Verification Status & Evidence Summary

| Check Type | Scope & Result | Notes |
|---|---|---|
| **Production Build** | `npm.cmd run build` (`vite v6.4.6`) exited `0` (`114 modules transformed`) | Clean compilation into `dist/` with vendor chunking (`vendor-react`, `vendor-supabase`, `index` 357.61 kB; zero chunk-size warnings). |
| **User Manual Browser Verification** | Completed by user prior to final verification | All views, feature cards, navigation flows, inputs, and responsive layouts confirmed working in the browser. |
| **Historical Test Evidence** | Conducted during prior feature implementation & audit phases | Node regression suites and read-only Supabase checks verified: 348 Food Library items & Bengali search normalization, 180 Health Guide items, 73 Diet Habits IDs, BMI/BMR formulas & under-18 gate, Diet Planner calorie-ceiling & compatibility rules, 24-hour pantry rollover logic, and Supabase client/RPC wiring (`calculate_and_log_bmr`, `profiles`, `food_logs`, `weight_logs`, `user_diet_plans`). |

---

## 5. Behavioral Notes

- **Guest Mode Sync Notice:** When calculating BMR/TDEE without an active authenticated Supabase session, calculations still run and persist locally in guest mode (`localStorage`); cloud sync applies when signed in.
- **Browser Autofill:** Login and Signup forms set `autoComplete="off"`, though browser-saved password managers may still display saved entries depending on local browser preferences.
