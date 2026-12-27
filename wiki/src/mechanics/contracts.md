# The Contract System

<span class="ia-badge ia-badge--wip">Core Foundation WIP</span> <span class="ia-badge ia-badge--designed">Full Spec Designed</span>

Every meaningful player action in In Absentia is a **contract**. Crafting, building, researching, gathering, repairing, and trading all share this single mechanical abstraction. The world mutates only when contracts resolve.

## Contract Lifecycle

<div class="ia-flow" aria-label="Contract lifecycle stages">
  <span class="ia-flow-step">DECLARE</span>
  <span class="ia-flow-arrow">&rarr;</span>
  <span class="ia-flow-step">VALIDATE</span>
  <span class="ia-flow-arrow">&rarr;</span>
  <span class="ia-flow-step">RESERVE</span>
  <span class="ia-flow-arrow">&rarr;</span>
  <span class="ia-flow-step">ACTIVE</span>
  <span class="ia-flow-arrow">&rarr;</span>
  <span class="ia-flow-step ia-flow-step--paused">[PAUSED]</span>
  <span class="ia-flow-arrow">&rarr;</span>
  <span class="ia-flow-step">RESOLVE</span>
  <span class="ia-flow-arrow">&rarr;</span>
  <span class="ia-flow-step">APPLY</span>
</div>

1. **DECLARE** — A client submits an intent (e.g., craft a folded iron blade, construct a smithy, research mithril crystallography).
2. **VALIDATE** — The server checks all preconditions:
   - Base stat minimums met.
   - Required **Knowledge** held (required for *creation* only, not contribution).
   - Required materials present and unreserved.
   - Required building/workstation available and functional.
   - No conflicting commitment slots occupied.
   - Pause cap check (ensuring the character can hold another paused contract if it stalls).
3. **RESERVE** — On success, all inputs are **atomically reserved**:
   - Materials transition from available to reserved (invisible to other validations).
   - The workstation is locked as occupied.
   - The character enters the contract's commitment category.
4. **ACTIVE** — The contract ticks forward. Stamina drains from active contributors, converting into Effort via the efficiency formula while infrastructure requirements are checked continuously.
5. **PAUSED** — Progress freezes while materials remain reserved and a pause decay timer ticks.
6. **RESOLVE** — Once the effort bucket is full, the server rolls output quality and failure chance using **weighted expertise** across all contributors.
7. **APPLY** — Mutations occur atomically: reserved materials are consumed, outputs are created, Expertise and Work Units (WU) are distributed, and characters are released.

## The Effort Bucket

A contract does not track wall-clock time, regen buffs, or ETAs directly — it simply holds an **effort bucket** (`effort_invested` toward `effort_required`).

Per tick, per active contributor:

```text
stamina_to_drain = min(contract.drain_rate, character.current_stamina)
character.current_stamina -= stamina_to_drain
efficiency = relevant_base_stat / reference_value
effort_generated = stamina_to_drain × efficiency
contract.effort_invested += effort_generated
```

- **Non-refundable**: Stamina converted into Effort is spent permanently.
- **Non-transferable**: Effort belongs strictly to that contract.
- **Monotonically increasing**: Effort freezes when paused and never decays.
- **Client-side ETA**: The server never estimates completion time; clients may project a cosmetic ETA locally from current drain rate, efficiency, and remaining effort.

## Commitment Categories

Contracts belong to a commitment category that governs what a character can do concurrently:

| Category | Examples | Conflicts With |
|---|---|---|
| `PHYSICAL_LABOR` | Crafting, building, mining, hauling | Other `PHYSICAL_LABOR` |
| `MENTAL_FOCUS` | Studying, researching, ritual casting | Other `MENTAL_FOCUS` |
| `CIVIC_DUTY` | Governance, inspections, public works | Both `PHYSICAL_LABOR` and `MENTAL_FOCUS` |
| `PASSIVE` | Resting, eating, regeneration | Nothing (reduced benefit if combined) |

A character can normally hold **at most one `PHYSICAL_LABOR` and one `MENTAL_FOCUS` contract simultaneously**, unless a specific contract declares additional exclusions.

## Pausing, Decay & Cancellation

### Four Pause Reasons

| Pause Reason | Cause | Resume Behavior |
|---|---|---|
| `STAMINA_DEPLETED` | **All** contributors have run out of stamina. | Auto-resumes when any contributor recovers past the resume threshold. |
| `PLAYER_INITIATED` | The contract owner manually paused it. | Frees the commitment slot; must be resumed manually. |
| `INFRASTRUCTURE_UNAVAILABLE` | A required building, workstation, or mana pool fails its condition check. | Auto-resumes when the infrastructure is repaired or restored. |
| `RESOURCE_DEPLETED` | A periodic continuation cost (such as forge coal or mana) cannot be paid. | Auto-resumes when the resource becomes available again. |

### Pause Rules
- **Materials stay reserved** while paused (a half-built wall keeps its bricks).
- **Pause cap**: Characters can hold at most **2–3 concurrent paused contracts** (tunable) to prevent indefinite workstation or material squatting.
- **Pause decay timer**: **24–48 hours** (tunable). If unresumed when the timer expires, the contract auto-cancels.
- **Zero-stamina start**: A character may start a contract with 0 stamina; it immediately pauses as `STAMINA_DEPLETED` and waits for regeneration.

### Cancellation
Canceling an active contract incurs:
- **Partial material loss** scaled by progress (early cancel recovers most materials; late cancel loses most).
- **No output** produced and **no stamina or startup cost refund**.
- **Expertise and WU earned so far are kept** — the character learned from the attempt.
- A brief cooldown before re-entering a contract of the same type.

## Startup Costs, Continuation Costs & Infrastructure

- **Startup costs** are one-time, non-refundable expenditures consumed on `PENDING → ACTIVE` (heating a forge with coal, preparing a ritual circle, erecting scaffolding).
- **Continuation costs** are periodic expenditures checked during slow ticks (maintaining forge heat or sustaining a magical field).
- **Infrastructure dependencies** (buildings, workstations, regional mana minimums) are checked **continuously** during every active tick.

## Multi-Contributor Contracts

Contracts are bound to a **location**, not a single character. Any character meeting the base stat minimums can contribute effort — **Knowledge is not required to contribute**.

### Contribution Modes
- `OWNER_ONLY` — Solo contract.
- `OPEN` — Anyone meeting stat minimums in the zone may join.
- `APPROVAL_REQUIRED` — Prospective helpers request access; owner approves.
- `INVITE_ONLY` — Owner explicitly invites specific characters.

Workstations define `contributor_slots` (maximum simultaneous helpers) and optionally `min_contributors` (such as a ritual requiring 3 mages).

### Weighted Expertise & Output
- When one contributor runs out of stamina, they are marked `SPENT`, but the contract **stays active** as long as at least one other contributor is still working.
- On completion, output quality is rolled using **weighted expertise**:

```text
weighted_expertise = Σ (contributor.effort_invested / contract.effort_invested × contributor.avg_expertise)
```

- **The contract owner receives all produced items.** Contributors receive **Work Units (WU)** and **Expertise**; any payment agreements in WU or goods happen socially or via transfers outside the contract itself.
