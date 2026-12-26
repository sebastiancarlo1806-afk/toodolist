# Repository Guidelines

## Project Structure & Module Organization

The app is a dependency-free browser project in the repository root: `index.html` provides the page structure, `styles.css` contains responsive styling, and `script.js` handles task interactions and local storage. `AGENTS.md` documents contributor conventions. Keep files in these locations while the app remains small; move modules into directories only when the project grows. Do not commit generated output or dependency caches.

## Build, Test, and Development Commands

No build step or package installation is required. Open `index.html` in a modern browser to run the app. For local serving, use `python -m http.server 8000` from the repository root and visit `http://localhost:8000`. There is no automated test suite configured yet.

## Coding Style & Naming Conventions

Use two spaces for indentation in HTML, CSS, and JavaScript. Use semantic HTML, kebab-case CSS classes, and camelCase JavaScript variables and functions. Keep task text inserted through DOM text APIs rather than HTML strings. No formatter or linter is configured.

## Testing Guidelines

No testing framework or coverage target is configured. When changing task behavior, manually verify adding a task, toggling completion, deleting, filtering, clearing completed items, and persistence after reload. Keep the app usable at narrow mobile widths and with keyboard controls.

## Commit & Pull Request Guidelines

Git history is not available, so no repository-specific commit convention can be inferred. Use short, imperative commit subjects (for example, `Add task filtering`) and keep each commit focused. Pull requests should explain the change and its motivation, include verification steps, link related issues when applicable, and attach screenshots for visible UI changes.

## Security & Configuration

Do not commit credentials, tokens, or machine-specific settings. Keep secrets in local environment variables and provide a safe example configuration such as `.env.example` when needed.
