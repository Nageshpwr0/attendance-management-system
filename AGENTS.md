# AGENTS.md

## Cursor Cloud specific instructions

This is a **Company Attendance System** with two main services: an Express backend (port 5000) and a React frontend (port 3000). Both use `npm` as the package manager (lockfiles are `package-lock.json`).

### Services

| Service | Directory | Dev Command | Port |
|---------|-----------|-------------|------|
| Backend API | `backend/` | `npm run dev` (nodemon) or `npm start` | 5000 |
| Frontend | `frontend/` | `npm start` (react-scripts) | 3000 |

### Running the application

1. Start backend first: `cd backend && npm run dev`
2. Start frontend: `cd frontend && BROWSER=none npm start`
3. The SQLite database (`backend/attendance.db`) is auto-created on first backend start; no external DB setup needed.

### Lint / Build / Test

- **Lint**: `cd frontend && npx eslint src/` (ESLint configured via `react-app` preset; 3 warnings are expected from existing code)
- **Build**: `cd frontend && npm run build`
- No automated test suites exist in this repository.

### Non-obvious notes

- The "Manage Employees", "Summary Report", and "Holidays" tabs are password-protected; the password is `admin123` (hardcoded in the frontend).
- The mobile app (`mobile-app/`) uses Expo/React Native and requires a physical device or emulator — not runnable headlessly in Cloud Agent VMs.
- The `mobile-web/` directory is a standalone HTML file with no build step.
- There are no Docker, Makefile, or shell-based setup scripts; setup is purely `npm install` in each directory.
