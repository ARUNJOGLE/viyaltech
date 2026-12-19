# Viyal Technologies — Website

Redesign of [viyaltech.com](https://www.viyaltech.com/) covering the four practices:
**Sales Performance Management (SPM) · AWS Cloud · Cyber Security · Application Development**, plus the KnockDok HIS product.

Frontend only (no backend). The app lives in [`frontend/`](frontend/).

## Quick start (Docker)

Everything runs in Docker — no local Node install needed.

```bash
cd frontend

docker compose up web                        # dev server with hot reload → http://localhost:5173
docker compose --profile qa run --rm qa      # browser checks (Playwright) → qa/screenshots, qa/report.json
docker compose --profile prod up --build     # production build served by nginx → http://localhost:8080
```

See [`frontend/README.md`](frontend/README.md) for structure, theming and content notes.

## Branching strategy

```
main ──► develop ──► feature/* ──► task/*
                                  ├► bugfix/*
                                  └► enhancement/*
```

| Branch          | Branches from | Merges into | Purpose                                         |
| --------------- | ------------- | ----------- | ----------------------------------------------- |
| `main`          | —             | —           | Production-ready, released code only            |
| `develop`       | `main`        | `main`      | Integration branch for the next release         |
| `feature/*`     | `develop`     | `develop`   | A user-facing capability, e.g. `feature/frontend-redesign` |
| `task/*`        | `feature/*`   | `feature/*` | A unit of work inside a feature                 |
| `bugfix/*`      | `feature/*`   | `feature/*` | A defect found while building/testing a feature |
| `enhancement/*` | `feature/*`   | `feature/*` | An improvement to something already built       |

- Merge with `--no-ff` so each task/bugfix/enhancement stays visible in history.
- Open pull requests for `feature/* → develop` and `develop → main`.
