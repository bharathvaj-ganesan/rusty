# rusty

Starter kit for building web apps with Rust in this AI Era.

Built on [Laravel for Rust](https://laravel.com/rust) (Axum + Tokio) with Inertia, React, TypeScript, Tailwind and Vite. Configured for **SQLite** out of the box, so there is no database server to run.

## Requirements

- Rust 1.99+ (`rustup`)
- Node.js LTS
- Laravel CLI: `curl -fsSL https://laravel.com/install.sh | sh`
  - If GitHub release downloads are blocked on your network, build it from source instead:
    `cargo install --git https://github.com/laravel/cli --locked --root ~/.laravel`

## Getting started

```sh
cp .env.example .env
laravel key:generate     # or set APP_KEY yourself
npm install
laravel migrate          # creates storage/app/database.sqlite
laravel dev              # http://127.0.0.1:8000
```

## Routes

| Route    | What it does                    |
|----------|---------------------------------|
| `/`      | Welcome page (Inertia + React)  |
| `/hello` | Returns `Hello World from Rusty` |
| `/up`    | Health check                    |

## Useful commands

```sh
laravel route:list       # list routes
laravel list             # all commands
cargo test               # Rust tests
cargo clippy --all-targets -- -D warnings
npm run check            # frontend format + lint + types
npm run build && cargo run --release   # production
```

## Layout

- `src/routes/web.rs`: web routes (sessions, CSRF, Inertia)
- `src/routes/api.rs`: stateless API routes under `/api`
- `src/http/handlers/`: request handlers
- `src/models/`: models
- `database/migrations/`: migrations
- `resources/js/pages/`: React pages
- `AGENTS.md` / `.agents/skills/`: guidance for AI coding agents

## License

MIT
