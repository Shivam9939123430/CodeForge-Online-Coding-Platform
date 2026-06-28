# CodeForge

A modern online coding platform with a VS Code-style Monaco workspace, local authentication, project persistence, and Judge0 CE-powered code execution.

## Quick Start

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite. To use a different Judge0-compatible endpoint, copy `.env.example` to `.env` and change `VITE_JUDGE0_URL`.

## Scripts

- `pnpm dev` starts the local development server.
- `pnpm build` runs TypeScript and creates a production build.
- `pnpm preview` serves the production build locally.

## Notes

- Auth, profile, projects, snippets, stdin, theme, and execution history are stored in `localStorage` for MVP simplicity.
- Code execution uses a Judge0 CE-compatible API and does not run compilers on the client or local machine.
- `Ctrl+S` saves the workspace locally and `Ctrl+Enter` runs the active file.
