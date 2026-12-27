<div class="ia-hero">
  <span class="ia-hero-eyebrow">Early Development &bull; Design &amp; Backend Foundation</span>
  <h1>In Absentia</h1>
  <p class="ia-hero-lead">
    A persistent, cooperative civilization-building RPG where the world advances in real time.
    Declare intents through <strong>contracts</strong>, pour effort into shared works, and let
    character mortality fuel long-term account evolution.
  </p>
  <div class="ia-hero-actions">
    <a class="ia-btn ia-btn--primary" href="world/overview.html">Explore the World</a>
    <a class="ia-btn ia-btn--ghost" href="mechanics/contracts.html">Read the Contract System</a>
    <a class="ia-btn ia-btn--ghost" href="architecture/development-status.html">Development Status</a>
  </div>
  <div class="ia-hero-meta">
    <div class="ia-hero-stat">
      <span class="ia-hero-stat-label">Genre</span>
      <span class="ia-hero-stat-value">Persistent Cooperative Civ RPG</span>
    </div>
    <div class="ia-hero-stat">
      <span class="ia-hero-stat-label">Core Engine</span>
      <span class="ia-hero-stat-value">API-First &bull; Real-Time Ticks</span>
    </div>
    <div class="ia-hero-stat">
      <span class="ia-hero-stat-label">Economy</span>
      <span class="ia-hero-stat-value">Work Units (Labor-Time Backed)</span>
    </div>
    <div class="ia-hero-stat">
      <span class="ia-hero-stat-label">Current Stage</span>
      <span class="ia-hero-stat-value">Design Complete &bull; Backend WIP</span>
    </div>
  </div>
</div>

<div class="ia-callout ia-callout--status">
  <div class="ia-callout-title">Early-Stage Project Notice</div>
  <p>
    <strong>In Absentia</strong> is currently in early active development and is <strong>not yet playable</strong>.
    This wiki documents the official game design specification (<code>Design Docs/</code>) alongside the
    current implementation state of the repository. See
    <a href="architecture/development-status.html">Development Status &amp; Roadmap</a> for an exact breakdown of
    what is designed versus implemented.
  </p>
</div>

## Explore the Wiki

<div class="ia-cards">
  <a class="ia-card" href="world/overview.html">
    <span class="ia-card-kicker">Part I &bull; World</span>
    <h3 class="ia-card-title">The Persistent World</h3>
    <p class="ia-card-desc">
      How time flows whether you are online or offline, why political governance replaces PvP,
      and what it means for the API to be the game.
    </p>
    <span class="ia-card-arrow">Read overview &rarr;</span>
  </a>

  <a class="ia-card" href="mechanics/contracts.html">
    <span class="ia-card-kicker">Part II &bull; Core System</span>
    <h3 class="ia-card-title">The Contract System</h3>
    <p class="ia-card-desc">
      Every action is a contract. Learn the lifecycle from declaration and atomic reservation to
      effort buckets, pausing, and multi-contributor resolution.
    </p>
    <span class="ia-card-arrow">Master contracts &rarr;</span>
  </a>

  <a class="ia-card" href="mechanics/legacy-and-skillpoints.html">
    <span class="ia-card-kicker">Part II &bull; Evolution</span>
    <h3 class="ia-card-title">Mortality, Legacy &amp; Skillpoints</h3>
    <p class="ia-card-desc">
      Characters are mortal, but their discoveries live on. Build your permanent Knowledge Library,
      refund skillpoints, and raise stronger successors.
    </p>
    <span class="ia-card-arrow">Explore legacy &rarr;</span>
  </a>

  <a class="ia-card" href="mechanics/crafting-and-research.html">
    <span class="ia-card-kicker">Part II &bull; Mastery</span>
    <h3 class="ia-card-title">Recipe Variants &amp; Research</h3>
    <p class="ia-card-desc">
      Discover multiple crafting variants, trade physical research materials, and acquire Knowledge
      through deconstruction, experimentation, or practice.
    </p>
    <span class="ia-card-arrow">Study research &rarr;</span>
  </a>

  <a class="ia-card" href="mechanics/economy.html">
    <span class="ia-card-kicker">Part II &bull; Society</span>
    <h3 class="ia-card-title">Work Units, Governance &amp; Magic</h3>
    <p class="ia-card-desc">
      An inflation-proof currency backed by labor-time, elected offices with transparent treasuries,
      scheduled NPC raids, and regional mana pools.
    </p>
    <span class="ia-card-arrow">Inspect society &rarr;</span>
  </a>

  <a class="ia-card ia-card--teal" href="architecture/overview.html">
    <span class="ia-card-kicker">Part III &bull; Engineering</span>
    <h3 class="ia-card-title">Architecture, API &amp; Roadmap</h3>
    <p class="ia-card-desc">
      REST + WebSocket contract surface, PostgreSQL reservation atomicity, dual Go &amp; ReactPHP
      backend plans, Bun webview client, and contribution guide.
    </p>
    <span class="ia-card-arrow">View architecture &rarr;</span>
  </a>
</div>

## Five Pillars of In Absentia

| Pillar | What It Means in Practice |
|---|---|
| **Real-Time Persistence** | The world advances continuously. Contracts tick forward while you are offline, and lazy evaluation resolves state retroactively when you return. |
| **Contracts Drive Everything** | Crafting, building, gathering, repairing, trading, and researching all share one mechanical abstraction with atomic resource reservation. |
| **Death Fuels Evolution** | Characters die permanently or retire voluntarily, refunding skillpoints and enriching your permanent account-level Knowledge Library. |
| **Labor-Time Economy** | 1 minute of active contract work generates 1 **Work Unit (WU)** — auditable, inflation-proof, and naturally taxable by elected civic offices. |
| **API-First &amp; Bot-Friendly** | The server is the single source of truth. The official webview client, custom UIs, and player-built bots all consume the exact same `/api/v1/` contract. |
