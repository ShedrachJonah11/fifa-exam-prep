## FIFA Exam Preparation – Frontend

React + Vite app using Tailwind, Redux Toolkit, React Router, and Axios with a custom mock adapter. No backend required — all endpoints are mocked in the browser.

### Tech Stack
- React 18 + Vite
- TailwindCSS
- Redux Toolkit + React-Redux
- React Router v6
- Axios with custom mock adapter

### Getting Started
1. Install dependencies:
   - `npm install`
2. Run dev server:
   - `npm run dev`
3. Open the app (Vite prints a local URL).

Default seed user: `test@example.com` / `password123`.

### Project Structure
- `src/components` – Reusable UI (Button, Input, Modal, Loader, Timer, Toast, ProtectedRoute, QuestionCard)
- `src/pages` – Pages (auth, dashboard, practice, past, exam, profile, subscription)
- `src/layouts` – Shared app layout (header, sidebar, footer)
- `src/services` – Axios instance, mock adapter, and service modules
- `src/store` – Redux store and slices (auth, subscription, questions, ui)
- `src/mock` – Mock data JSON (users, questions, subscriptions)

### Mock API
Axios is configured with `src/services/mockAdapter.js`. Endpoints:
- `/auth/login`, `/auth/register`, `/auth/reset`
- `/user/me`, `/user/update`, `/user/change-password`
- `/subscription/plans`, `/subscription/subscribe`, `/subscription/status`
- `/questions/subjects`, `/questions/list`, `/questions/q/:id`
- `/exam/start`, `/exam/submit`

### Notes
- Access control: practice, past questions, and exam simulator display a lock overlay until subscription is active. Use the Plans/Payment screens to activate a mock subscription.
- State persistence: auth token, user, and subscription stored in localStorage.
- Responsive layout: mobile drawer navigation, adaptive cards.

### Scripts
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview production build

### Customization
- Update or extend question data in `src/mock/questions.json`.
- Adjust mock behavior in `src/services/mockAdapter.js`.

