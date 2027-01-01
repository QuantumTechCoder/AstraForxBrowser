# Contributing to AstraForx

Thank you for your interest in contributing to **AstraForx**! Whether you are fixing a bug, proposing a new feature, improving documentation, or adding a `good first issue` enhancement, your help is welcome.

## Getting Started

1. **Fork & Clone** the repository:
   ```bash
   git clone https://github.com/QuantumTechCoder/AstraForxBrowser.git
   cd AstraForxBrowser
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run in development mode**:
   ```bash
   npm start
   ```

## Project Structure

- `src/main/` — Electron main process (`main.js`, `tabs.js`, `navigation.js`, `config.js`)
- `src/preload/` — Context-isolated preload bridges (`chrome-preload.js`, `tab-preload.js`)
- `src/renderer/` — Browser chrome UI (`index.html`, `renderer.js`, `styles.css`) and internal `astra://` pages (`newtab`, `settings`, `history`, `bookmarks`, `downloads`, `error` / `game`)
- `build/` — App icons and packaging resources
- `.github/workflows/` — Automated CI checks for pull requests

## Development Guidelines

- **No hardcoded local paths**: Never commit machine-specific paths (e.g., `C:\Users\...`, `D:\...`, `/Users/...`). Always use `path.join(__dirname, ...)` or `app.getPath(...)`.
- **Context Isolation**: Keep `nodeIntegration: false` and `contextIsolation: true` across all views and expose only minimal, explicit APIs via preload scripts.
- **Syntax & Build Checks**: Before opening a pull request, verify all JavaScript files pass syntax validation:
  ```bash
  node -c src/main/main.js
  node -c src/main/tabs.js
  node -c src/main/navigation.js
  node -c src/preload/chrome-preload.js
  node -c src/renderer/renderer.js
  ```
- **Keep PRs focused**: One feature or bug fix per pull request makes review fast and clean.

## Pull Request Process

1. Create a descriptive branch (`feat/my-feature` or `fix/issue-name`).
2. Test your changes locally with `npm start`.
3. Push your branch and open a Pull Request using the PR template.
4. Ensure all automated GitHub Actions checks pass.

## Code of Conduct

Please note that this project follows our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to uphold its standards.
