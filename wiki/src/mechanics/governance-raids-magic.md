# Governance, Raids & Magic

<span class="ia-badge ia-badge--designed">Design Specification</span>

Without direct PvP combat, tension in In Absentia comes from two forces: **internal political governance** over shared civic resources, and **external scheduled NPC raids** that test whether a zone's infrastructure and arcane reserves can hold.

## Political Governance

### Elections & Eligibility
- **Candidacy** is restricted to sufficiently prestiged accounts (rewarding generational investment).
- **Offices are term-limited** and cycle on scheduled election windows.
- **Voting** is restricted to characters who meet civic contribution thresholds in the zone.

### Office Holder Powers
Elected officials grant passive sector buffs (scaled by Charisma) and can:
- Adjust the zone's **WU tax rate** within bounded limits (e.g., `0–25%`).
- Set **public building priority** for civic infrastructure.
- Fund **defensive upgrades** from the civic treasury.
- Regulate specific trade sectors.
- Designate or redesignate public buildings.

### Transparent Civic Treasury
Every zone maintains a **Civic Treasury** funded by WU taxation. Its balance and complete transaction history are publicly queryable via `/api/v1/world/zones/{id}/treasury`. Political campaigns revolve around tax policy, infrastructure priorities, and spending transparency.

## Scheduled NPC Raids

Coordinated NPC raids strike zones at **fixed real-world times**, creating predictable but unavoidable cooperative pressure.

### Raid Scaling Factors
Raid intensity scales dynamically with:
- Total **zone prosperity**.
- **Infrastructure density** (buildings and workstations).
- **Average active player level**.
- **Stored magical reserves** in the zone.

### Preparation as Collective Effort
Preparing for a raid — reinforcing walls, charging arcane wards, stockpiling emergency supplies — is driven by public **`OPEN` contracts**. Any character in the zone can pour effort in before the deadline without needing formal guilds or raid groups.

### Outcomes

| Outcome | Consequences |
|---|---|
| **Victory (Defense Holds)** | Account prestige gain, rare crafting materials, and territory stabilization. |
| **Failure (Defense Breached)** | Structural damage to buildings/workstations (automatically pausing dependent contracts as `INFRASTRUCTURE_UNAVAILABLE`), loss of stored materials, temporary production lockouts, and reduced civic morale debuffs. |

## The Magic System

Magic is grounded in measurable environmental resources and physical engineering constraints.

### 1. Regional Mana Pools
Mana accumulates in each zone from:
- Ambient environmental saturation.
- Active arcane artifacts and practitioners.
- Destroyed or catastrophically failed mana-infused objects releasing their charge.

Regional mana levels directly affect **spell potency**, **arcane crafting success**, and **Guild Mage resurrection stability**. Contracts requiring a minimum zone mana level pause automatically if the pool drops too low.

### 2. Mana Infusion
Physical objects can be infused with mana to boost durability or unlock magical properties. Every object has a **maximum mana capacity** — **over-infusion causes structural failure**, destroying the item and venting its mana back into the nearest zone pool.

### 3. Artificing
Artificing converts mundane items into structured magical items through **rune application**:
- Each rune defines a specific function and consumes part of the item's mana capacity.
- Runes must be balanced against the item's **structural integrity**.
- Improper rune balance causes instability and accelerated degradation.
