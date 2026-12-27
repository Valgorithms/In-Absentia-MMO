# Mortality, Legacy & Skillpoints

<span class="ia-badge ia-badge--designed">Design Specification</span>

In Absentia rejects the assumption that MMO characters should live forever. Characters are mortal vessels; **your account is the enduring lineage**.

## The Account Knowledge Library

Your **Knowledge Library** is an **append-only, account-level archive**.

- The moment *any* of your characters acquires a Knowledge entry (such as `iron_sword:folded` or `basic_smelting`), it is permanently recorded in your account's Knowledge Library.
- Character death or retirement **never** erases entries from the Library.
- Future characters can spend **Skillpoints** during creation to pre-load any Knowledge already present in the Library.

## Skillpoints & Character Creation

**Skillpoints** are the account-level currency governing how capable your new characters are — and how many characters you can field at once.

### Core Rules
1. **First character is free**: If you have `0` living characters, creating your first character costs `0` skillpoints (starting with basic species/background Knowledge only).
2. **Minimum spend for additional characters**: Every subsequent living character requires a minimum skillpoint investment (tunable, e.g., **5–10 skillpoints**).
3. **Full refund on death or retirement**: Whenever a character dies or retires, all skillpoints invested in them return to your account bank.
4. **Library-gated pre-loading**: You may only pre-load Knowledge that exists in your Account Knowledge Library.
5. **Tiered costs**: Simpler Tier 1 Knowledge may cost **1 skillpoint**, while advanced variants cost **8+ skillpoints**.
6. **Expertise always starts at zero**: Pre-loaded Knowledge lets a new character immediately *create* advanced contracts, but their output quality starts rough until they practice.

### Natural Roster Limits (No Artificial Alt Cap)

Instead of an arbitrary "max 3 characters" limit, your **banked skillpoint pool** naturally shapes your strategy:

```text
Example: 30 banked skillpoints (minimum 5 per additional character)
  → 6 light generalists (5 skillpoints each)
  → 2 focused specialists (15 skillpoints each)
  → 1 deep master (30 skillpoints) and no alts
```

## Death vs. Voluntary Retirement

Both outcomes preserve your Knowledge Library and refund your invested skillpoints, but **voluntary retirement is strictly more rewarding**:

| Outcome | Invested Skillpoints | XP &rarr; Prestige Conversion | Notes |
|---|---|---|---|
| **Permanent Death** | 100% refunded | ~10% XP converted to prestige &rarr; skillpoints | Unplanned loss; subject to civic magical reserve stability for soul reconstruction. |
| **Voluntary Retirement** | 100% refunded | **Higher** XP conversion + **prestige bonus** | Deliberately retiring an aging or redundant character is incentivized over letting them die. |

## The Generational Strategy Loop

1. **Launch your first character (free)** with starter Knowledge. Work contracts, research recipes, and accumulate Expertise.
2. **Expand the Knowledge Library** through deconstruction, experimentation, or passive drops.
3. **Retire or lose the character.** Skillpoints return to the bank, prestige adds new skillpoints, and every discovery stays in your Library.
4. **Raise stronger successors** pre-loaded with hard-won Knowledge, skipping early research to specialize in higher-tier variants, rare species unlocks, or political office.
5. **Intentional sacrifice**: Players can retire or sacrifice early starter characters to reclaim their skillpoints and fund a single high-tier specialist.
