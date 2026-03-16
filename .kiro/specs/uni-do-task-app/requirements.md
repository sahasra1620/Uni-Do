# Requirements Document

## Introduction

Uni-Do is a mobile-first task management web application for university students. It provides authentication screens (login, register, forgot password), a main task dashboard with priority-based task management, and dark mode. The frontend is built with React and Tailwind CSS. The backend is a REST API that handles user authentication (JWT-based), task CRUD operations, and persists data in a database. The frontend communicates with the backend via HTTP and caches the dark mode preference in localStorage.

## Glossary

- **App**: The Uni-Do React web application (frontend)
- **API**: The Uni-Do backend REST API server
- **User**: A university student using the App
- **Task**: A to-do item with a description, a priority level, and a completion status, owned by a User
- **Priority**: A classification of a Task — one of High, Medium, or Low
- **TaskList**: The ordered collection of Tasks belonging to a User
- **JWT**: JSON Web Token used to authenticate API requests
- **AuthToken**: The JWT issued by the API upon successful login or registration, stored client-side
- **DarkModeStore**: The localStorage-based store that persists the User's dark mode preference on the client
- **QuotePool**: The static array of motivational quotes displayed on auth screens
- **Dashboard**: The main task management screen shown after login
- **PriorityBadge**: A pill-shaped UI element that displays a Task's Priority with a color
- **EditModal**: The inline or modal UI for editing an existing Task
- **Database**: The server-side persistent store for User accounts and Tasks

---

## Requirements

### Requirement 1: Authentication — Login

**User Story:** As a User, I want to log in with my username and password, so that I can access my personal task list.

#### Acceptance Criteria

1. THE App SHALL display a login screen with a white card (340×471 px, border-radius 24 px, box-shadow) centered on a #E6E6E6 background.
2. THE App SHALL render the title "Welcome to Uni-Do" in Russo One font, color #404E3B, above the card.
3. THE App SHALL render a subtitle "Login to your account" in Poppins Light, color #6C8480, inside the card.
4. THE App SHALL display a Username input field with label "Username" and placeholder "Enter your Username", styled with rgba(186,200,177,0.5) background and border-radius 12 px.
5. THE App SHALL display a Password input field with label "Password" and placeholder "Enter your Password", styled identically to the Username field.
6. THE App SHALL display a full-width Login button with #7B9669 background, border-radius 14 px, and white "Login" text in Poppins 500.
7. THE App SHALL display a "Forgot Password?" link below the card.
8. THE App SHALL display a "Don't have an account? Sign up" link, where "Sign up" is visually distinct (bold, different color).
9. WHEN a User submits the login form, THE App SHALL send the credentials to the API's login endpoint.
10. WHEN the API returns a valid AuthToken, THE App SHALL store the AuthToken client-side and navigate to the Dashboard.
11. WHEN the API returns an authentication error, THE App SHALL display an inline error message without navigating away.
12. WHEN a User submits the login form with an empty username or empty password field, THE App SHALL display a validation error and prevent the API call.
13. WHEN the login screen loads, THE App SHALL select and display one quote from QuotePool at random.

---

### Requirement 2: Authentication — Registration

**User Story:** As a User, I want to create a new account, so that I can start using Uni-Do.

#### Acceptance Criteria

1. THE App SHALL display a registration screen with the same card layout and background as the login screen.
2. THE App SHALL display input fields for Username, Email, Password, and Confirm Password, each styled with rgba(186,200,177,0.5) background and border-radius 12 px.
3. THE App SHALL display a full-width Register button styled identically to the Login button.
4. THE App SHALL display an "Already have an account? Login" link.
5. WHEN a User submits the registration form with a Password that does not match Confirm Password, THE App SHALL display a validation error and prevent the API call.
6. WHEN a User submits the registration form with an invalid email format, THE App SHALL display a validation error and prevent the API call.
7. WHEN a User submits the registration form with any empty required field, THE App SHALL display a validation error and prevent the API call.
8. WHEN a User submits a valid registration form, THE App SHALL send the registration data to the API's register endpoint.
9. WHEN the API returns a valid AuthToken after registration, THE App SHALL store the AuthToken client-side and navigate to the Dashboard.
10. WHEN the API returns a conflict error (username or email already exists), THE App SHALL display an inline error message.
11. WHEN the registration screen loads, THE App SHALL select and display one quote from QuotePool at random.

---

### Requirement 3: Authentication — Forgot Password

**User Story:** As a User, I want to request a password reset, so that I can recover access to my account.

#### Acceptance Criteria

1. THE App SHALL display a forgot-password screen with an email input field.
2. THE App SHALL display a "Send Reset Link" button.
3. THE App SHALL display a "Back to Login" link.
4. WHEN a User submits the forgot-password form with a valid email, THE App SHALL send the request to the API's forgot-password endpoint.
5. WHEN the API responds to the forgot-password request, THE App SHALL display a success confirmation message regardless of whether the email exists (to avoid account enumeration).
6. WHEN a User submits the forgot-password form with an empty or invalid email, THE App SHALL display a validation error and prevent the API call.

---

### Requirement 4: Motivational Quotes

**User Story:** As a User, I want to see a motivational quote on auth screens, so that I feel encouraged while logging in or registering.

#### Acceptance Criteria

1. THE App SHALL maintain a QuotePool of at least 6 distinct motivational quotes.
2. WHEN any auth screen (login, register, forgot-password) loads, THE App SHALL randomly select one quote from QuotePool and display it at the bottom of the screen.
3. WHEN the same auth screen is reloaded or re-navigated to, THE App SHALL select a new random quote from QuotePool (the selection is not guaranteed to differ but is independently random each time).

---

### Requirement 5: Dashboard — Layout and Navigation

**User Story:** As a User, I want a clear dashboard layout, so that I can manage my tasks efficiently on mobile.

#### Acceptance Criteria

1. THE App SHALL display a top navbar containing the "Uni-Do" logo in Russo One font, color #404E3B, on the left.
2. THE App SHALL display a Dark Mode toggle on the right side of the navbar, styled with #7B9669 color.
3. THE Dashboard SHALL be designed mobile-first with a 393 px base width and be responsive on larger screens.
4. WHEN a User is not authenticated, THE App SHALL redirect the User to the login screen if they attempt to access the Dashboard.

---

### Requirement 6: Dashboard — Task Creation

**User Story:** As a User, I want to add new tasks with a priority level, so that I can organize my workload.

#### Acceptance Criteria

1. THE Dashboard SHALL display a text input with placeholder "Add a new task..." styled with a green-tinted background.
2. THE Dashboard SHALL display a Priority dropdown defaulting to "Medium", with options High, Medium, and Low, each visually distinguished by color: High = #7B9669, Medium = #BAC8B1, Low = #6C8480.
3. THE Dashboard SHALL display a full-width "Add Task" button with #7B9669 background.
4. WHEN a User enters a non-empty task description and clicks "Add Task", THE App SHALL send a create-task request to the API with the description and selected Priority.
5. WHEN the API confirms task creation, THE App SHALL append the new Task to the displayed TaskList and clear the task input field.
6. WHEN a User clicks "Add Task" with an empty task description, THE App SHALL display a validation error and prevent the API call.

---

### Requirement 7: Dashboard — Task Display

**User Story:** As a User, I want to see all my tasks in a list, so that I can track what needs to be done.

#### Acceptance Criteria

1. THE Dashboard SHALL render each Task as a card with white background, box-shadow, and border-radius 16 px.
2. EACH Task card SHALL display a checkbox on the left with a green border.
3. EACH Task card SHALL display the task description text.
4. EACH Task card SHALL display a PriorityBadge: pill-shaped, High = #7B9669, Medium = #BAC8B1, Low = #6C8480.
5. EACH Task card SHALL display an edit icon (pencil) and a delete icon (trash).
6. WHEN the Dashboard loads, THE App SHALL fetch the TaskList from the API and render all Tasks belonging to the authenticated User.
7. THE Dashboard SHALL display incomplete Tasks and completed Tasks in visually distinct sections or with clear visual separation.

---

### Requirement 8: Dashboard — Task Completion

**User Story:** As a User, I want to mark tasks as complete, so that I can track my progress.

#### Acceptance Criteria

1. WHEN a User clicks the checkbox of an incomplete Task, THE App SHALL send an update request to the API to mark the Task as completed, then fill the checkbox green, apply strikethrough styling to the task description, and fade the text.
2. WHEN a User clicks the checkbox of a completed Task, THE App SHALL send an update request to the API to mark the Task as incomplete and restore the original styling.
3. IF the API returns an error when updating Task completion status, THE App SHALL revert the UI change and display an error message.

---

### Requirement 9: Dashboard — Task Editing

**User Story:** As a User, I want to edit existing tasks, so that I can update descriptions or change priorities.

#### Acceptance Criteria

1. WHEN a User clicks the edit icon on a Task card, THE App SHALL open an EditModal pre-populated with the Task's current description and Priority.
2. WHEN a User saves changes in the EditModal with a non-empty description, THE App SHALL send an update request to the API and reflect the changes in the TaskList on success.
3. WHEN a User saves changes in the EditModal with an empty description, THE App SHALL display a validation error and prevent the API call.
4. WHEN a User cancels the EditModal, THE App SHALL discard changes and close the modal without making an API call.

---

### Requirement 10: Dashboard — Task Deletion

**User Story:** As a User, I want to delete tasks, so that I can remove items I no longer need.

#### Acceptance Criteria

1. WHEN a User clicks the delete icon on a Task card, THE App SHALL send a delete request to the API and remove the Task from the displayed TaskList on success.

---

### Requirement 11: Dashboard — Priority Filtering

**User Story:** As a User, I want to filter tasks by priority, so that I can focus on what matters most.

#### Acceptance Criteria

1. THE Dashboard SHALL provide a mechanism to filter the displayed TaskList by Priority (All, High, Medium, Low).
2. WHEN a User selects a Priority filter, THE Dashboard SHALL display only Tasks matching that Priority.
3. WHEN a User selects "All", THE Dashboard SHALL display all Tasks regardless of Priority.

---

### Requirement 12: Dark Mode

**User Story:** As a User, I want to toggle dark mode, so that I can use the app comfortably in low-light environments.

#### Acceptance Criteria

1. WHEN a User toggles the Dark Mode switch to on, THE App SHALL apply a dark theme across all screens.
2. WHEN a User toggles the Dark Mode switch to off, THE App SHALL restore the light theme across all screens.
3. WHEN the App loads, THE App SHALL read the dark mode preference from DarkModeStore and apply it before rendering.
4. WHEN the dark mode preference changes, THE App SHALL persist the new preference to DarkModeStore immediately.

---

### Requirement 13: Data Persistence

**User Story:** As a User, I want my tasks and account data stored on a server, so that my data is available across devices and sessions.

#### Acceptance Criteria

1. THE API SHALL persist User accounts and Tasks in a Database.
2. THE App SHALL store the AuthToken in localStorage so the User remains logged in across page refreshes.
3. WHEN the AuthToken expires or is invalid, THE App SHALL redirect the User to the login screen.
4. WHEN a User logs out, THE App SHALL remove the AuthToken from localStorage and redirect to the login screen.
5. THE App SHALL persist the dark mode preference in localStorage independently of the AuthToken.

---

### Requirement 15: Backend API — User Management

**User Story:** As a developer, I want a REST API for user management, so that the frontend can authenticate users securely.

#### Acceptance Criteria

1. THE API SHALL expose a POST /auth/register endpoint that accepts username, email, and password, creates a User in the Database, and returns a JWT AuthToken.
2. THE API SHALL expose a POST /auth/login endpoint that accepts username and password, validates credentials against the Database, and returns a JWT AuthToken on success.
3. THE API SHALL expose a POST /auth/forgot-password endpoint that accepts an email and initiates a password reset flow.
4. WHEN a registration request contains a username or email that already exists in the Database, THE API SHALL return a 409 Conflict response.
5. WHEN a login request contains invalid credentials, THE API SHALL return a 401 Unauthorized response.
6. THE API SHALL hash passwords before storing them in the Database and SHALL NOT store plaintext passwords.

---

### Requirement 16: Backend API — Task Management

**User Story:** As a developer, I want a REST API for task CRUD operations, so that the frontend can manage tasks server-side.

#### Acceptance Criteria

1. THE API SHALL expose a GET /tasks endpoint that returns all Tasks belonging to the authenticated User.
2. THE API SHALL expose a POST /tasks endpoint that creates a new Task for the authenticated User with a description and priority.
3. THE API SHALL expose a PUT /tasks/:id endpoint that updates the description, priority, or completion status of a Task owned by the authenticated User.
4. THE API SHALL expose a DELETE /tasks/:id endpoint that deletes a Task owned by the authenticated User.
5. WHEN a request to any /tasks endpoint is made without a valid AuthToken, THE API SHALL return a 401 Unauthorized response.
6. WHEN a request targets a Task not owned by the authenticated User, THE API SHALL return a 403 Forbidden response.
7. WHEN a POST /tasks request contains an empty description, THE API SHALL return a 400 Bad Request response.

---

### Requirement 14: Fonts and Visual Design

**User Story:** As a developer, I want consistent fonts and colors applied throughout the app, so that the UI matches the Figma design.

#### Acceptance Criteria

1. THE App SHALL load Russo One and Poppins fonts from Google Fonts.
2. THE App SHALL use Russo One exclusively for the "Uni-Do" logo and the "Welcome to Uni-Do" title.
3. THE App SHALL use Poppins for all other text elements.
4. THE App SHALL apply the color palette: #7B9669 (primary green), #6C8480 (muted teal), #BAC8B1 (light green), #404E3B (dark green), #E6E6E6 (background).
