# Design Document: Uni-Do Task App

## Overview

Uni-Do is a full-stack task management application for university students. The frontend is a React SPA styled with Tailwind CSS, designed mobile-first (393 px base) and fully responsive for desktop. The backend is a Node.js/Express REST API with JWT authentication and a SQLite database (via Prisma ORM) for zero-config local development. The two tiers communicate over HTTP/JSON.

The color palette is green-based: primary `#7B9669`, muted teal `#6C8480`, light green `#BAC8B1`, dark green `#404E3B`, background `#E6E6E6`. Fonts are Russo One (headings/logo) and Poppins (all other text), loaded from Google Fonts.

---

## Architecture

```mermaid
graph TD
    subgraph Client ["Frontend (React + Tailwind)"]
        A[React Router] --> B[Auth Pages]
        A --> C[Dashboard Page]
        B --> D[AuthContext]
        C --> D
        D --> E[API Service Layer]
    end

    subgraph Server ["Backend (Node.js + Express)"]
        F[Express Router] --> G[Auth Controller]
        F --> H[Tasks Controller]
        G --> I[JWT Middleware]
        H --> I
        G --> J[Prisma ORM]
        H --> J
    end

    subgraph DB ["Database"]
        J --> K[(SQLite via Prisma)]
    end

    E -->|HTTP/JSON| F
```

The frontend never stores task data in localStorage — only the JWT and dark mode preference. All task and user data lives in the database.

---

## Components and Interfaces

### Frontend Components

```
src/
  components/
    AuthCard.jsx          # Reusable white card wrapper for auth screens
    InputField.jsx        # Labeled input with green-tinted style
    PrimaryButton.jsx     # Full-width green button
    MotivationalQuote.jsx # Displays random quote from QuotePool
    Navbar.jsx            # Top bar with logo + dark mode toggle
    TaskInput.jsx         # New task text input + priority dropdown + Add button
    TaskCard.jsx          # Individual task row with checkbox, badge, edit, delete
    PriorityBadge.jsx     # Pill badge colored by priority
    EditModal.jsx         # Modal for editing task description and priority
    PriorityFilter.jsx    # Filter bar: All / High / Medium / Low
  pages/
    LoginPage.jsx
    RegisterPage.jsx
    ForgotPasswordPage.jsx
    DashboardPage.jsx
  context/
    AuthContext.jsx       # Provides user/token state + login/logout helpers
    ThemeContext.jsx      # Provides darkMode state + toggle, persists to localStorage
  services/
    api.js                # Axios instance with base URL + JWT interceptor
    authService.js        # login(), register(), forgotPassword()
    taskService.js        # getTasks(), createTask(), updateTask(), deleteTask()
  utils/
    quotes.js             # QuotePool array + getRandomQuote()
    validators.js         # Email, password match, non-empty validators
  App.jsx
  main.jsx
  index.css               # Tailwind directives + Google Fonts import
```

### Backend Structure

```
server/
  prisma/
    schema.prisma         # User + Task models
  src/
    routes/
      auth.js             # POST /auth/register, /auth/login, /auth/forgot-password
      tasks.js            # GET/POST /tasks, PUT/DELETE /tasks/:id
    controllers/
      authController.js
      tasksController.js
    middleware/
      authenticate.js     # JWT verification middleware
    utils/
      jwt.js              # sign / verify helpers
      hash.js             # bcrypt helpers
  server.js               # Express app entry point
```

---

## Data Models

### Database (Prisma Schema)

```prisma
model User {
  id        Int      @id @default(autoincrement())
  username  String   @unique
  email     String   @unique
  password  String   // bcrypt hash
  createdAt DateTime @default(now())
  tasks     Task[]
}

model Task {
  id          Int      @id @default(autoincrement())
  description String
  priority    Priority @default(MEDIUM)
  completed   Boolean  @default(false)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  userId      Int
  user        User     @relation(fields: [userId], references: [id])
}

enum Priority {
  HIGH
  MEDIUM
  LOW
}
```

### API Request/Response Shapes

**POST /auth/register**
```json
// Request
{ "username": "alice", "email": "alice@uni.edu", "password": "secret123" }
// Response 201
{ "token": "<jwt>", "user": { "id": 1, "username": "alice" } }
```

**POST /auth/login**
```json
// Request
{ "username": "alice", "password": "secret123" }
// Response 200
{ "token": "<jwt>", "user": { "id": 1, "username": "alice" } }
```

**GET /tasks** — requires `Authorization: Bearer <token>`
```json
// Response 200
[{ "id": 1, "description": "Study for exam", "priority": "HIGH", "completed": false, "createdAt": "..." }]
```

**POST /tasks**
```json
// Request
{ "description": "Study for exam", "priority": "HIGH" }
// Response 201
{ "id": 1, "description": "Study for exam", "priority": "HIGH", "completed": false }
```

**PUT /tasks/:id**
```json
// Request (any subset)
{ "description": "Updated text", "priority": "LOW", "completed": true }
// Response 200 — updated task object
```

**DELETE /tasks/:id** — Response 204 No Content

### Frontend State Shape

```typescript
// AuthContext
interface AuthState {
  token: string | null;       // stored in localStorage key "uni_do_token"
  user: { id: number; username: string } | null;
}

// ThemeContext
interface ThemeState {
  darkMode: boolean;          // stored in localStorage key "uni_do_dark"
}

// Task (client-side)
interface Task {
  id: number;
  description: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  completed: boolean;
  createdAt: string;
}
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


Property 1: Login form validation rejects empty fields
*For any* login form submission where username or password is empty or whitespace-only, the validator should return an error and the API login call should not be made.
**Validates: Requirements 1.12**

Property 2: AuthToken storage round-trip
*For any* successful login response containing a JWT, storing it and then reading `localStorage.getItem("uni_do_token")` should return the same token value.
**Validates: Requirements 1.10, 13.2**

Property 3: API error surfaces as UI error message
*For any* API response with a 4xx or 5xx status code during login or registration, the App should display a non-empty error message to the User.
**Validates: Requirements 1.11, 2.10**

Property 4: Registration password-match validation
*For any* pair of strings where password !== confirmPassword, the registration validator should return a mismatch error.
**Validates: Requirements 2.5**

Property 5: Email format validation
*For any* string that does not conform to a valid email pattern (contains "@" and a domain), the email validator should return false.
**Validates: Requirements 2.6**

Property 6: Registration empty-field validation
*For any* registration form state where at least one required field (username, email, password, confirmPassword) is empty or whitespace-only, the validator should return an error.
**Validates: Requirements 2.7**

Property 7: getRandomQuote always returns a QuotePool member
*For any* call to `getRandomQuote()`, the returned string should be strictly equal to one of the entries in QuotePool.
**Validates: Requirements 4.2**

Property 8: Empty task description is invalid (frontend and backend)
*For any* string that is empty or composed entirely of whitespace, both the frontend validator and the backend POST /tasks handler should reject it as an invalid task description.
**Validates: Requirements 6.6, 16.7**

Property 9: Task completion toggle is a round-trip
*For any* Task, toggling its completion status twice (incomplete → complete → incomplete) should return the Task to its original `completed` state.
**Validates: Requirements 8.1, 8.2**

Property 10: Task edit updates description and priority
*For any* Task and any non-empty new description and priority, after a successful edit the Task in the list should reflect the new description and priority values.
**Validates: Requirements 9.2**

Property 11: Priority filter correctness
*For any* TaskList and any Priority filter value (HIGH, MEDIUM, LOW), all tasks returned by the filter function should have a priority equal to the selected filter. When the filter is ALL, the filter function should return the full TaskList unchanged.
**Validates: Requirements 11.1, 11.3**

Property 12: Dark mode preference round-trip
*For any* boolean dark mode value, toggling it and reading `localStorage.getItem("uni_do_dark")` should return the string representation of the new value.
**Validates: Requirements 13.5**

Property 13: Passwords are stored as hashes, not plaintext
*For any* plaintext password, the value stored in the database should not equal the plaintext, and `bcrypt.compare(plaintext, storedHash)` should return true.
**Validates: Requirements 15.6**

Property 14: Unauthenticated and unauthorized API requests are rejected
*For any* request to a /tasks endpoint made without a valid JWT, the API should return 401. *For any* request targeting a Task owned by a different User, the API should return 403.
**Validates: Requirements 16.5, 16.6**

---

## Error Handling

### Frontend
- All API calls are wrapped in try/catch; errors are surfaced as inline messages near the relevant form or as a toast notification on the Dashboard.
- If a 401 is received on any authenticated request, AuthContext clears the token and redirects to `/login`.
- Network errors (no connection) display a generic "Unable to reach server" message.
- Form validation runs client-side before any API call to give instant feedback.

### Backend
- Express uses a centralized error-handling middleware that maps known error types to HTTP status codes.
- Prisma unique constraint violations → 409 Conflict.
- JWT verification failures → 401 Unauthorized.
- Ownership mismatches → 403 Forbidden.
- Validation failures (empty description, bad email) → 400 Bad Request.
- Unhandled errors → 500 Internal Server Error with a generic message (no stack traces in production).

---

## Testing Strategy

### Dual Testing Approach

Both unit tests and property-based tests are used and are complementary:
- Unit tests cover specific examples, integration points, and edge cases.
- Property-based tests verify universal correctness across many generated inputs.

### Property-Based Testing

Library: **fast-check** (JavaScript/TypeScript) — used for both frontend utilities and backend logic.

Each property test runs a minimum of 100 iterations. Tests are tagged with:
`// Feature: uni-do-task-app, Property N: <property_text>`

| Property | Test Target |
|---|---|
| P1 | `validators.js` — `validateLoginForm()` |
| P2 | `AuthContext` — token storage after mock login |
| P3 | API service — error response → UI error state |
| P4 | `validators.js` — `passwordsMatch()` |
| P5 | `validators.js` — `isValidEmail()` |
| P6 | `validators.js` — `validateRegisterForm()` |
| P7 | `quotes.js` — `getRandomQuote()` |
| P8 | `validators.js` + `tasksController.js` — empty description rejection |
| P9 | Task toggle logic — round-trip completion |
| P10 | Task update logic — description/priority mutation |
| P11 | `filterTasks()` utility — priority filter correctness |
| P12 | `ThemeContext` — dark mode localStorage round-trip |
| P13 | `hash.js` — bcrypt hash vs plaintext |
| P14 | `authenticate.js` middleware — 401/403 responses |

### Unit Tests

- Auth controller: register duplicate user → 409, login bad credentials → 401.
- Tasks controller: create task with empty description → 400, delete task owned by other user → 403.
- Frontend: EditModal cancel discards changes, Dashboard redirects unauthenticated users.

### Test Configuration

- Frontend: **Vitest** + **React Testing Library**
- Backend: **Vitest** (or Jest) with **supertest** for HTTP integration tests
- Run with `vitest --run` (single pass, no watch mode)
