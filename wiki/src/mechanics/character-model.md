# Characters, Stats & Stamina

<span class="ia-badge ia-badge--designed">Design Specification</span>

In Absentia separates character capability into **three distinct layers** — Base Stats, Knowledge, and Expertise — so that raw talent, theoretical understanding, and hands-on mastery each play a non-overlapping role.

## The Three-Layer Character Model

```text
Can I create this contract?     → Base Stats (minimums) + Knowledge (binary gate) + Infrastructure
Can I contribute to it?         → Base Stats (minimums) only
How hard / expensive is it?     → Base Stats (cost & drain scaling)
How good is the outcome?        → Expertise (quality tier + failure chance)
What do I gain by working?      → Expertise (continuous accrual) + Work Units (WU)
```

### Layer 1: Base Stats (Gatekeeping & Cost Scaling)

Every character has six base attributes:

| Stat | Primary Effects |
|---|---|
| **Strength (STR)** | Physical force, hauling, melee; reduces effort and stamina drain on physical contracts. |
| **Dexterity (DEX)** | Precision, speed of execution, fine crafting. |
| **Constitution (CON)** | Stamina pool size, stamina regeneration rate, resistance to injury. |
| **Intelligence (INT)** | Learning speed, research efficiency; reduces effort and drain on mental contracts. |
| **Wisdom (WIS)** | Perception and resistance to manipulation. |
| **Charisma (CHA)** | Political influence, negotiation, and governance buff strength. |

Base stats scale both the effort needed and the stamina drained:

```text
effort_required = recipe.base_effort / (relevant_stat / reference_value)
drain_rate      = recipe.base_drain  / (relevant_stat / reference_value)
```

Higher relevant stats mean **more Effort per stamina point**, faster completion, and less total stamina consumed. A strong blacksmith finds heavy forging genuinely easier — yet **base stats never affect output quality or failure chance**.

### Layer 2: Knowledge (Hard Prerequisite)

Knowledge is **binary per recipe variant** (for example, `iron_sword:cast` vs. `iron_sword:folded`). You either know how to initiate a variant or you do not.

- **Gates contract creation only.** You cannot start a contract for a variant you lack.
- **Does not gate contribution.** You can assist on any contract whose stat minimums you meet.
- **Does not affect speed, quality, or success chance.**
- **Acquired via:** Research (three paths), character creation skillpoints (from your Account Knowledge Library), starter species/background knowledge, or formal teaching *(planned)*.

### Layer 3: Expertise (Quality & Reliability)

Expertise is a **continuous numeric value per discipline** (smithing, alchemy, masonry, etc.) representing practiced craft.

- **Determines output quality tier**: `CRUDE` &rarr; `COMMON` &rarr; `FINE` &rarr; `SUPERIOR` &rarr; `EXCEPTIONAL` &rarr; `MASTERWORK` (capped by the chosen variant's quality ceiling).
- **Determines failure chance**: Attempting a high-difficulty recipe with low expertise risks consuming reserved materials for zero output.
- **Improves research drop rates**: Higher discipline expertise increases research material drops during deconstruction and passive crafting.
- **Gained continuously every active tick** while contributing, with boosted gain above your level and diminishing returns below your level.

<div class="ia-callout ia-callout--lore">
  <div class="ia-callout-title">Motions Without Theory</div>
  <p>
    Contributing to a contract for a recipe you do not know builds your <strong>Expertise</strong> in that
    discipline, but it does <strong>not</strong> grant you the <strong>Knowledge</strong>. You learn the
    hands-on motions — not the underlying theory required to lead the work yourself.
  </p>
</div>

## The Stamina System

Stamina is the fuel that converts real-time presence and recovery into Effort.

### Stamina Pool & Regeneration
- **Pool size** is driven primarily by **Constitution**, modified by species, food buffs, and housing.
- **Passive regeneration** occurs continuously in real time during fast ticks and is boosted by:
  - Higher **Constitution**.
  - Better **Housing tier**.
  - **Food quality** (timed consumable buffs).
  - **Rest contracts** (`PASSIVE` commitment category dedicated to accelerated recovery).

### Stamina Drain & Exhaustion
- Active contracts drain stamina at `contract.drain_rate` per tick.
- When a character hits `0` stamina, their contribution is marked `SPENT` and stops draining.
- A solo contract immediately pauses as `STAMINA_DEPLETED`; a multi-contributor contract keeps running as long as at least one contributor still has stamina.
- Characters **can start or join a contract at `0` stamina** — it starts paused and auto-resumes once stamina recovers past the resume threshold. The concurrent pause cap prevents abusing this to squat on workstations.
