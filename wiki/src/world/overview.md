# The Persistent World

**In Absentia** ("in one's absence") is a persistent, cooperative civilization-building RPG where time never pauses for any single player. Characters commit to long-running work, the world mutates only when those commitments resolve, and generations of mortal characters leave behind a stronger settlement, a deeper library of discoveries, and a more resilient civic treasury.

<div class="ia-callout ia-callout--lore">
  <div class="ia-callout-title">Why "In Absentia"?</div>
  <p>
    Because the civilization does not wait for you to stay logged in. Forges burn coal, walls rise stone
    by stone, mana saturates the land, and scheduled raids approach on real-world clocks. Your intent
    lives on through your active contracts — even in your absence.
  </p>
</div>

## Design Philosophy

### 1. Cooperative Civilization Building
Direct player-versus-player combat is **disabled**. Instead of raiding each other's bases with swords, players cooperate to maintain shared infrastructure, prepare for scheduled NPC raids, and express ideological or economic conflict through **political governance** — elections, tax policy, treasury allocation, and trade regulation.

### 2. Time-Gated Intent, Not Twitch Reflexes
There are almost no instant state mutations. Whether you are forging a folded iron blade, raising a smithy, deconstructing relics for research, or listing goods on the market, you declare an intent as a **Contract** and pour effort into it over time.

- **Commitment matters**: Characters have limited commitment slots (`PHYSICAL_LABOR`, `MENTAL_FOCUS`, `CIVIC_DUTY`, `PASSIVE`) and finite stamina.
- **Infrastructure matters**: A forge must stay functional and fueled while work is underway. If a raid damages the anvil, dependent contracts pause until the community repairs it.
- **Cooperation accelerates progress**: Contracts are bound to locations, not isolated to a single player. Multiple characters can pour effort into the same open contract simultaneously.

### 3. Character Impermanence, Account Permanence
Your characters are mortal. They will eventually die in a crisis or retire after a long career. Rather than treating character death as a reset button, In Absentia treats it as **the engine of progression**:

- Everything a character learns enters your permanent, append-only **Account Knowledge Library**.
- Invested **Skillpoints** are refunded upon death or retirement, augmented by prestige conversion.
- Each successor can begin life pre-loaded with harder-won knowledge, bypassing early research to push the frontier further.

### 4. The Server Is the Game (API-First)
In Absentia is designed from the ground up as an **API-first simulation**:

- The server is the single source of truth; no client is trusted.
- The official frontend (planned as a lightweight Bun + `webview-bun` desktop shell) uses the exact same JWT auth, REST endpoints (`/api/v1/...`), and WebSocket streams as any community tool.
- **Bots and custom UIs are explicitly allowed.** If a player can perform an action in the official client, a `curl` script or custom automation can perform it too — governed by per-account rate limits rather than obscurity.

## Related Reading

- [Core Gameplay Loop](core-loop.md) — Follow a character's journey from first contract to legacy retirement.
- [Lore, Species &amp; Reincarnation](lore-and-reincarnation.md) — Meet the Guild Mages, soul reconstruction, and playable species.
- [System Architecture &amp; API](../architecture/overview.md) — See how the server enforces persistence and bot-friendliness.
