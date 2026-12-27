# System Architecture & API

<span class="ia-badge ia-badge--designed">Architecture Spec</span> <span class="ia-badge ia-badge--wip">PHP Backend Foundation WIP</span>

In Absentia is architected around one foundational principle: **the server is the single source of truth, and the API is the game.**

## API-First & Bot-Friendly by Design

Every consumer — the official desktop client, community dashboards, custom scripts, or player-operated bots — talks to the exact same versioned API surface (`/api/v1/...`) with zero privileged shortcuts:

- **RESTful HTTP** for queries and contract mutations.
- **WebSocket (`/api/v1/ws`)** for real-time event streaming (`character:{id}`, `zone:{id}`, `world`).
- **Account-level JWT authentication**, with character selection handled as a separate step.
- **Per-account rate limiting** (not per-character) to define fair play for both humans and bots.
- **Server timestamps** included on all responses for deterministic client synchronization.

## Planned API Surface (`/api/v1/`)

| Domain | Core Endpoints | Purpose |
|---|---|---|
| **Auth &amp; Account** | `POST /auth/{register,login,refresh}`, `GET /account`, `/account/skillpoints`, `/account/knowledge-library` | Identity, skillpoint bank, and permanent Knowledge Library |
| **Characters** | `POST/GET/DELETE /characters`, `/{id}/{stats,expertise,knowledge,inventory,contracts,wallet}` | Creation, retirement, stats, stamina, inventory, and research materials |
| **Contracts** | `POST/GET/PATCH/DELETE /contracts`, `/{id}/{contribute,contributions,approve,invite}` | Declaring, pausing, resuming, cancelling, and multi-contributor work |
| **Research** | `POST/GET /contracts/{id}/trial(s)`, `GET /knowledge/{id}/research-paths`, `/characters/{id}/research-journal` | Deconstruction, experimental trials, observations, and discovery tracking |
| **World State** | `GET /world/{time,zones,events,raids/next}`, `/world/zones/{id}/{buildings,stockpile,mana,treasury}` | Live zones, infrastructure health, mana pools, and raid schedules |
| **Economy** | `GET/POST /market/listings`, `POST /market/buy`, `POST /transfers`, `GET /economy/stats` | WU-priced trade contracts, direct transfers, and supply velocity |
| **Governance** | `GET /governance/{offices,elections,policies}`, `POST /elections/{id}/vote`, `POST /policies` | Elections, voting, and office-holder policy proposals |
| **Realtime** | `WS /api/v1/ws` | Contract progress/pause/completion, research drops, raids, stamina, and world events |

## Persistence & Concurrency (PostgreSQL)

The architecture specifies **PostgreSQL** as the shared relational store:
- **Atomic reservations** using `SELECT ... FOR UPDATE` and transactional updates so two simultaneous contracts can never double-reserve the same inventory item or workstation.
- **`FOR UPDATE SKIP LOCKED`** for contention-free tick processing across workers.
- **JSONB** for flexible contract requirements, infrastructure dependencies, trial parameters, and audit metadata.
- **Append-only ledgers** (`wu_transactions`, `account_knowledge_library`, `research_trials`) for full economic and legacy auditability.

## World Tick Cadences & Lazy Evaluation

| Cadence | Interval | Responsibilities |
|---|---|---|
| **Fast Tick** | Every `1–5s` | Stamina regeneration, active contract effort accrual, infrastructure checks, contract completion/auto-pause/auto-resume, and research material drops. |
| **Slow Tick** | Every `60s` | Civic morale evaluation, infrastructure decay, continuation costs, pause decay timers, economic aggregates, raid windows, and political term timers. |
| **Event Tick** | Scheduled | NPC raid execution, election cycles, mana storms, and world events. |

Entities that no one is actively querying use **lazy evaluation** (`last_evaluated_at`): on the next query or interaction, the server fast-forwards state to `now` retroactively — ensuring an offline player's completed contracts resolve accurately the instant they reconnect.

## Backend & Frontend Stack Plans

### Dual-Backend Architecture (Design Target)
The backend design specifies two parallel implementations sharing the same OpenAPI spec, PostgreSQL migrations, JSON game data, and language-agnostic integration tests:
- **PHP (ReactPHP)** — Event-loop-driven long-lived server (`react/http`, `react/socket`, `react/event-loop`, `firebase/php-jwt`, DiscordPHP integration). *This is where active foundation code currently lives in PR #1.*
- **Go** *(Planned)* — Standard-library `net/http` (Go 1.22+ `ServeMux`) + `pgx` implementation targeting API parity.

### Official Frontend (Design Target)
Planned as a lightweight **Bun + `webview-bun`** native desktop shell running vanilla TypeScript (or minimal reactive views like `lit-html`/Preact) with:
- OpenAPI-generated TypeScript types (`openapi-typescript`).
- Information-dense persistent HUD (top character/stamina/WU/raid bar, bottom active contract tracker, filterable WebSocket event feed).
- Strictly cosmetic client-side ETA projection — zero privileged endpoints or hidden game logic.
