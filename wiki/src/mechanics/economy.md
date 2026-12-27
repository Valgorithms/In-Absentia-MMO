# Work Units (WU) & Economy

<span class="ia-badge ia-badge--wip">Domain Calculator WIP</span> <span class="ia-badge ia-badge--designed">Market &amp; Tax Designed</span>

In Absentia's economy is backed directly by **labor-time**. Rather than spawning infinite gold from monster drops, currency enters circulation solely through real player work.

## What Is a Work Unit (WU)?

> **1 minute of active contract time = 1 Work Unit (WU).**

**WU is the only designed currency in the game.** If rare materials emerge as informal commodity money through player trading, that is emergent player behavior rather than a hardcoded secondary currency.

### Generation Rules
- Generated **only** while a contract is `ACTIVE` and the character is actively contributing.
- **Paused time** generates `0` WU.
- **Cancelled contracts** still retain all WU generated up to the moment of cancellation.
- Accrued **per contributor** based on each character's individual `active_seconds`.

### Distribution & Taxation
When a contract completes:

```text
wu_earned        = contributor.active_seconds / 60
character_share  = wu_earned × (1 - zone.tax_rate)
civic_treasury  += wu_earned × zone.tax_rate
```

Each contributor is taxed independently according to the zone's active tax rate set by elected governance.

## Why Labor-Backed Currency Matters

| Economic Property | Effect in In Absentia |
|---|---|
| **Inflation-Proof Supply** | Total WU generation is physically bounded by `active_players × active_minutes`. It cannot be duped, mined infinitely, or inflated by endgame gear. |
| **Universal Value Floor** | Every crafted item carries an implicit labor floor: the WU spent gathering, refining, and forging it. |
| **Natural Tax Base** | Civic treasuries collect taxes cleanly at contract resolution without invasive wealth seizures. |
| **Full Auditability** | Every WU minted, taxed, transferred, or spent is recorded in an append-only `wu_transactions` ledger traceable back to its originating contract. |

## The Skilled vs. Unskilled Dynamic

An intentional economic tension emerges from how Effort and WU interact:

- A **master** with high stats finishes a contract in **60 minutes** &rarr; generates **60 WU** and high-quality goods quickly.
- An **apprentice** with lower stats might take **90 minutes** on the same effort bucket &rarr; generates **90 WU** because they worked longer, but produces fewer items per hour at lower quality.

**Productivity (items and quality per hour) favors skill; raw currency minting favors time invested.** Masters therefore have strong incentives to buy raw inputs or research materials from apprentices and specialists, circulating WU throughout the civilization.

## Market & Trade

Market interactions follow the same contract-driven philosophy:
- **Listings** (`POST /api/v1/market/listings`) and **Purchases** (`POST /api/v1/market/buy`) are modeled as contracts priced in WU.
- **Direct transfers** (`POST /api/v1/transfers`) move WU directly between characters and are recorded in `wu_transactions`.
- **Market history &amp; economy stats** expose aggregate WU supply, velocity, and price trends openly via the API.
