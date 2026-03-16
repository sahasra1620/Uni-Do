# Implementation Plan: Uni-Do Task App

## Overview

Full-stack React + Node.js/Express task manager. Tasks are built incrementally: backend first (auth + tasks API), then frontend (auth screens, dashboard, components), wired together at the end.

## Tasks

- [x] 1. Initialize project structure and tooling
  - Scaffold a `server/` directory with `package.json`, Express, Prisma, bcrypt, jsonwebtoken, cors, dotenv
  - Scaffold the React frontend with Vite, Tailwind CSS, React Router, Axios, fast-check, Vitest, React Testing Library
  - Configure `tailwind.config.js` with the Uni-Do color palette and Russo One / Poppins font families
  - Add Google Fonts import for Russo One and Poppins to `src/index.css`
  - _Requirements: 14.1, 14.4_

- [x] 2. Backend — Database schema and Prisma setup
  - [x] 2.1 Write `server/prisma/schema.prisma` with User and Task models (including Priority enum)
    - _Requirements: 15.1, 16.1_
  - [x] 2.2 Run `prisma migrate dev` to create the SQLite database
    - _Requirements: 13.1_

- [x] 3. Backend — Auth utilities and middleware
  - [x] 3.1 Implement `server/src/utils/hash.js` — `hashPassword(plain)` and `verifyPassword(plain, hash)` using bcrypt
    - _Requirements: 15.6_
  - [ ]* 3.2 Write property test for password hashing (Property 13)
    - **Property 13: Passwords are stored as hashes, not plaintext**
    - **Validates: Requirements 15.6**
  - [x] 3.3 Implement `server/src/utils/jwt.js` — `signToken(payload)` and `verifyToken(token)`
    - _Requirements: 15.1, 15.2_
  - [x] 3.4 Implement `server/src/middleware/authenticate.js` — verify Bearer JWT, attach `req.user`, return 401 if missing/invalid
    - _Requirements: 16.5_
  - [x] 3.5 Write property test for authenticate middleware (Property 14)


    - **Property 14: Unauthenticated and unauthorized API requests are rejected**
    - **Validates: Requirements 16.5, 16.6**

- [x] 4. Backend — Auth routes
  - [x] 4.1 Implement `POST /auth/register` in `authController.js` — validate fields, check uniqueness, hash password, create User, return JWT
    - _Requirements: 15.1, 15.4_
  - [x] 4.2 Implement `POST /auth/login` — validate fields, find User, verify password, return JWT
    - _Requirements: 15.2, 15.5_
  - [x] 4.3 Implement `POST /auth/forgot-password` — accept email, return success regardless of existence
    - _Requirements: 15.3_
  - [ ]* 4.4 Write unit tests for auth controller (duplicate user → 409, bad credentials → 401)
    - _Requirements: 15.4, 15.5_

- [x] 5. Backend — Tasks routes
  - [x] 5.1 Implement `GET /tasks` — return all tasks for `req.user.id`, ordered by createdAt desc
    - _Requirements: 16.1_
  - [x] 5.2 Implement `POST /tasks` — validate non-empty description, create task, return 201
    - _Requirements: 16.2, 16.7_
  - [x] 5.3 Implement `PUT /tasks/:id` — verify ownership (403 if mismatch), update fields, return updated task
    - _Requirements: 16.3, 16.6_
  - [x] 5.4 Implement `DELETE /tasks/:id` — verify ownership, delete, return 204
    - _Requirements: 16.4, 16.6_
  - [ ]* 5.5 Write property test for empty description rejection (Property 8 — backend side)
    - **Property 8: Empty task description is invalid**
    - **Validates: Requirements 16.7**
  - [ ]* 5.6 Write unit tests for tasks controller (ownership 403, empty description 400)
    - _Requirements: 16.6, 16.7_

- [x] 6. Backend — Wire up Express app
  - Assemble `server/server.js`: apply cors, json middleware, mount `/auth` and `/tasks` routers, add centralized error handler
  - _Requirements: 15.1–15.3, 16.1–16.7_

- [x] 7. Checkpoint — Backend tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. Frontend — Utilities and validators
  - [x] 8.1 Implement `src/utils/quotes.js` — export `QUOTES` array (≥6 entries) and `getRandomQuote()`
    - _Requirements: 4.1, 4.2_
  - [ ]* 8.2 Write property test for getRandomQuote (Property 7)
    - **Property 7: getRandomQuote always returns a QuotePool member**
    - **Validates: Requirements 4.2**
  - [x] 8.3 Implement `src/utils/validators.js` — `validateLoginForm()`, `validateRegisterForm()`, `isValidEmail()`, `passwordsMatch()`, `isNonEmptyString()`
    - _Requirements: 1.12, 2.5, 2.6, 2.7, 6.6_
  - [ ]* 8.4 Write property tests for validators (Properties 1, 4, 5, 6, 8 — frontend side)
    - **Property 1: Login form validation rejects empty fields**
    - **Property 4: Registration password-match validation**
    - **Property 5: Email format validation**
    - **Property 6: Registration empty-field validation**
    - **Property 8: Empty task description is invalid (frontend)**
    - **Validates: Requirements 1.12, 2.5, 2.6, 2.7, 6.6**

- [x] 9. Frontend — API service layer
  - [x] 9.1 Implement `src/services/api.js` — Axios instance with `baseURL` from env, request interceptor to attach `Authorization: Bearer <token>`, response interceptor to handle 401 → redirect to login
    - _Requirements: 13.3_
  - [x] 9.2 Implement `src/services/authService.js` — `login()`, `register()`, `forgotPassword()`
    - _Requirements: 1.9, 2.8, 3.4_
  - [x] 9.3 Implement `src/services/taskService.js` — `getTasks()`, `createTask()`, `updateTask()`, `deleteTask()`
    - _Requirements: 7.6, 6.4, 9.2, 10.1_

- [x] 10. Frontend — Context providers
  - [x] 10.1 Implement `src/context/AuthContext.jsx` — provide `token`, `user`, `login(token, user)`, `logout()`; persist token to `localStorage` key `uni_do_token`; read on mount
    - _Requirements: 1.10, 13.2, 13.4_
  - [ ]* 10.2 Write property test for AuthToken storage round-trip (Property 2)
    - **Property 2: AuthToken storage round-trip**
    - **Validates: Requirements 1.10, 13.2**
  - [x] 10.3 Implement `src/context/ThemeContext.jsx` — provide `darkMode`, `toggleDarkMode()`; persist to `localStorage` key `uni_do_dark`; read on mount; apply `dark` class to `<html>`
    - _Requirements: 12.1–12.4_
  - [ ]* 10.4 Write property test for dark mode round-trip (Property 12)
    - **Property 12: Dark mode preference round-trip**
    - **Validates: Requirements 13.5**

- [x] 11. Frontend — Shared UI components
  - [x] 11.1 Implement `AuthCard.jsx` — white card 340×471 px, border-radius 24 px, box-shadow, centered
    - _Requirements: 1.1, 2.1_
  - [x] 11.2 Implement `InputField.jsx` — label + input with rgba(186,200,177,0.5) background, border-radius 12 px, error message slot
    - _Requirements: 1.4, 1.5_
  - [x] 11.3 Implement `PrimaryButton.jsx` — full-width, #7B9669 background, border-radius 14 px, white Poppins 500 text
    - _Requirements: 1.6_
  - [x] 11.4 Implement `MotivationalQuote.jsx` — calls `getRandomQuote()` on mount, displays quote at bottom of auth screens
    - _Requirements: 4.2, 4.3_
  - [x] 11.5 Implement `PriorityBadge.jsx` — pill shape, color map: HIGH=#7B9669, MEDIUM=#BAC8B1, LOW=#6C8480
    - _Requirements: 7.4_

- [x] 12. Frontend — Auth pages
  - [x] 12.1 Implement `LoginPage.jsx` — "Welcome to Uni-Do" title (Russo One, #404E3B), AuthCard, two InputFields, PrimaryButton, "Forgot Password?" link, "Sign up" link, MotivationalQuote
    - _Requirements: 1.1–1.8, 1.12_
  - [x] 12.2 Implement `RegisterPage.jsx` — same card layout, four InputFields, Register button, "Login" link, MotivationalQuote
    - _Requirements: 2.1–2.4, 2.11_
  - [x] 12.3 Implement `ForgotPasswordPage.jsx` — email input, "Send Reset Link" button, "Back to Login" link
    - _Requirements: 3.1–3.3_
  - [ ]* 12.4 Write unit test: API error response surfaces as UI error message (Property 3)
    - **Property 3: API error surfaces as UI error message**
    - **Validates: Requirements 1.11, 2.10**

- [x] 13. Frontend — Dashboard components
  - [x] 13.1 Implement `Navbar.jsx` — "Uni-Do" logo (Russo One, #404E3B) left, Dark Mode toggle (#7B9669) right
    - _Requirements: 5.1, 5.2_
  - [x] 13.2 Implement `PriorityFilter.jsx` — filter bar with All / High / Medium / Low buttons
    - _Requirements: 11.1_
  - [x] 13.3 Implement `TaskInput.jsx` — text input "Add a new task...", Priority dropdown (default Medium), "Add Task" button
    - _Requirements: 6.1, 6.2, 6.3_
  - [x] 13.4 Implement `TaskCard.jsx` — checkbox (green border, fills on complete), description text (strikethrough + fade when complete), PriorityBadge, edit icon, delete icon
    - _Requirements: 7.1–7.5, 8.1, 8.2_
  - [x] 13.5 Implement `EditModal.jsx` — pre-populated description + priority inputs, Save and Cancel buttons
    - _Requirements: 9.1, 9.4_

- [x] 14. Frontend — Dashboard page
  - [x] 14.1 Implement `DashboardPage.jsx` — fetch tasks on mount, render Navbar, PriorityFilter, TaskInput, and two task sections (active / completed); wire up add, toggle, edit, delete handlers
    - _Requirements: 5.3, 5.4, 6.4–6.6, 7.6, 7.7, 8.1–8.3, 9.2–9.4, 10.1, 11.2, 11.3_
  - [ ]* 14.2 Write property test for priority filter correctness (Property 11)
    - **Property 11: Priority filter correctness**
    - **Validates: Requirements 11.1, 11.3**
  - [ ]* 14.3 Write property test for task completion toggle round-trip (Property 9)
    - **Property 9: Task completion toggle is a round-trip**
    - **Validates: Requirements 8.1, 8.2**
  - [ ]* 14.4 Write property test for task edit updates (Property 10)
    - **Property 10: Task edit updates description and priority**
    - **Validates: Requirements 9.2**

- [x] 15. Frontend — App routing and protected routes
  - Implement `App.jsx` with React Router: `/login`, `/register`, `/forgot-password`, `/` (Dashboard, protected)
  - Add a `ProtectedRoute` wrapper that redirects to `/login` if no AuthToken
  - Wrap app in `AuthContext.Provider` and `ThemeContext.Provider`
  - _Requirements: 5.4, 13.3_

- [x] 16. Final checkpoint — All tests pass, app is wired end-to-end
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Property tests use fast-check with minimum 100 iterations each
- Run tests with `vitest --run` (no watch mode)
- Backend runs on port 3001 by default; frontend proxies `/api` to it via Vite config
