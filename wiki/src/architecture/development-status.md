# Development Status & Roadmap

<div class="ia-callout ia-callout--status">
  <div class="ia-callout-title">Honest Snapshot: Pre-Alpha / Foundation Stage</div>
  <p>
    In Absentia is in <strong>early active development</strong>. There is no live public server or
    playable client yet. Design documentation is comprehensive, and the initial PHP/ReactPHP backend
    foundation is under review in open Pull Request #1.
  </p>
</div>

## What Exists Today

### On `master` (Default Branch)
- **Complete Design Documentation** (`Design Docs/`):
  - `01-game-design.md` — Contracts, 3-layer character model, stamina, recipe variants, 3-path research, WU economy, mortality/skillpoints, species, governance, raids, magic, and reincarnation.
  - `02-backend-architecture.md` — Full `/api/v1/` contract, PostgreSQL schema, tick engine pseudocode, Go &amp; ReactPHP backend plans, and 6-phase roadmap.
  - `03-frontend-architecture.md` — Bun + `webview-bun` desktop client architecture, reactive store, UI wireframes, and bot-friendliness verification.
- **PHP Project Tooling**: `composer.json` (PHP `^8.3`, ReactPHP / DiscordPHP / Monolog / `firebase/php-jwt` / Pest 4 / PHP-CS-Fixer / Laravel Pint), `phpunit.xml`, `.phplint.yml`, `CONTRIBUTING.md`, and `LICENSE.md` (MIT).
- **Player &amp; Lore Wiki** (`wiki/`): This mdBook site.

### In Open PR #1 (`first-agent-pass` — Pending Review & Merge)
PR #1 (*"Add PHP backend foundation with offline regression coverage"*) introduces the first executable PHP 8.3 backend foundation:

| Area | Current State in PR #1 | Status |
|---|---|---|
| **HTTP &amp; Routing Foundation** | ReactPHP HTTP wrapper (`Server/Http.php`), `RequestHandlerAdapter`, WebSocket scaffold, and pinned `Valgorithms/sharkk-router` mirror | <span class="ia-badge ia-badge--wip">In PR #1</span> |
| **Auth &amp; JWT Middleware** | `TokenService`, signed-token `Middleware` failing closed at the auth boundary (production login/register routes still unregistered and explicitly return unsupported) | <span class="ia-badge ia-badge--wip">In PR #1</span> |
| **Domain Calculators** | `EffortCalculator`, `ExpertiseCalculator`, `WorkUnit` domain logic | <span class="ia-badge ia-badge--wip">In PR #1</span> |
| **Contracts, Reservations &amp; Parts** | `Contract` / `Character` Parts, repositories, `Reservation/Service`, `Contract/Resolver`, `World/Ticker`, and SQL migration runner (`001_init.sql`) | <span class="ia-badge ia-badge--wip">In PR #1</span> |
| **Research &amp; API Descriptors** | `Research` service/trial scaffolds and typed `Api/Repositories/*` descriptors (Accounts, Auth, Characters, Contracts, Governance, Knowledge, Market, World) | <span class="ia-badge ia-badge--wip">In PR #1</span> |
| **Automated Test Suite &amp; CI** | PHP 8.3 GitHub Actions workflow (`.github/workflows/cs.yml`), non-mutating style check, and **39 offline Pest tests / 213 assertions** | <span class="ia-badge ia-badge--implemented">Passing in PR #1</span> |

### Not Yet Built
- Live PostgreSQL-backed production server &amp; live route registration for full auth/contract gameplay.
- Go parallel backend (`backend-go/`) and shared `openapi.yaml` contract validation suite.
- Bun + `webview-bun` desktop frontend (`frontend/`).
- Playable world data (`shared/gamedata/*.json`), live raid scheduler, governance elections, market execution, and mana/artificing simulation.

## Planned Implementation Roadmap

From `Design Docs/02-backend-architecture.md`, development is organized into **six sequential phases**:

| Phase | Target Scope | Status |
|---|---|---|
| **Phase 1: Foundation** | Core Postgres schema, auth endpoints, character CRUD, `CRAFT` contracts, effort bucket + stamina drain, fast tick loop, basic WebSocket events, and parity integration tests. | <span class="ia-badge ia-badge--wip">In Progress (PHP Foundation)</span> |
| **Phase 2: World &amp; Commitment** | Zones, buildings, workstations, continuous infrastructure checks, stamina regen/food/housing, commitment conflicts, all 4 pause reasons, multi-contributor contracts, startup/continuation costs, cancellation, and lazy evaluation. | <span class="ia-badge ia-badge--designed">Planned</span> |
| **Phase 3: Skills &amp; Research** | Full 3-layer character model, recipe variants, expertise quality/failure rolls, physical research materials, deconstruction/experimental/passive research, Knowledge Completion, Research Journal API, and variant discovery. | <span class="ia-badge ia-badge--designed">Planned</span> |
| **Phase 4: Economy** | WU generation &amp; distribution, zone taxation, market contracts, direct WU transfers, `wu_transactions` audit ledger, economy stats, skillpoints, character creation pre-loading, and Account Knowledge Library. | <span class="ia-badge ia-badge--designed">Planned</span> |
| **Phase 5: Threats &amp; Governance** | Raid scheduler/scaling/damage, permanent death &amp; skillpoint refund, voluntary retirement, elections, office-holder powers, tax rate controls, civic treasury, and policy proposals. | <span class="ia-badge ia-badge--designed">Planned</span> |
| **Phase 6: Magic &amp; Polish** | Regional mana pools, mana infusion &amp; over-infusion failure, artificing &amp; runes, unlockable species, load testing, race-condition audit, WebSocket reconnection, rate limiting, and bot-friendliness audit. | <span class="ia-badge ia-badge--designed">Planned</span> |

## Open Design Questions

The design document (`Design Docs/01-game-design.md`) explicitly tracks several open questions still to be settled during implementation:

1. **Single shard vs. multi-world**: One centralized world history or parallel experimental shards?
2. **Time acceleration**: Strict 1:1 real time (`1 real second = 1 game second`) or a configurable multiplier?
3. **Game data storage**: JSON config files loaded at startup vs. database-driven definitions?
4. **Concurrent multi-character play**: Can one account run active contracts on multiple characters simultaneously?
5. **Fair-play rate limits**: Since bots are explicitly allowed, what exact per-account rate limits keep play fair?
6. **Audit logging depth**: Should every state mutation record full before/after event snapshots?
7. **Formal teaching mechanic**: How should one character formally teach Knowledge to another?
8. **Knowledge Completion failure**: Currently guaranteed to succeed once materials are gathered — should it ever carry failure risk?
