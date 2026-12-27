# Core Gameplay Loop

In Absentia operates on two interlocking rhythms: the **tactical contract loop** that governs day-to-day work, and the **generational legacy loop** that governs long-term account evolution.

## The Tactical Loop: Contracts in Motion

Every meaningful action in the world moves through the same deterministic lifecycle:

<div class="ia-flow" aria-label="Contract lifecycle">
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

1. **Declare an Intent** — Choose a contract (craft a blade, build a workshop, deconstruct old gear, reinforce walls before a raid).
2. **Pass Preconditions &amp; Reserve Atomically** — The server verifies your base stats, binary Knowledge (for creation), functional infrastructure, and commitment slots, then atomically locks the required materials and workstation so nothing can be double-spent.
3. **Pour Stamina into Effort** — While `ACTIVE`, every contributor drains stamina each tick and converts it into **Effort** scaled by their relevant base stat. Active work also generates **Work Units (WU)** (1 WU per active minute) and continuous **Expertise** in the discipline.
4. **Adapt to World Conditions** — If stamina runs dry, fuel runs out, or a raid damages the workshop, the contract pauses automatically (preserving reserved materials and progress) until conditions recover — or until the pause decay timer expires.
5. **Resolve &amp; Mutate the World** — Once the effort bucket is full, the server evaluates output quality and success chance using the **weighted expertise** of all contributors, distributes WU (minus civic tax), rolls for passive research material drops, and mutates world state atomically.

## The Cooperative Loop: Shared Work &amp; Raids

No single character needs to know every recipe or supply all the labor:

- **Knowledge gates creation, not contribution.** A master smith who knows `iron_sword:folded` can open a contract, and apprentices who meet the stat minimums can contribute stamina and earn both WU and smithing Expertise.
- **Specialization creates trade.** Dedicated researchers run deconstruction and experimental trials to produce tradeable **Research Materials**, selling them to crafters who would rather focus on production.
- **Scheduled NPC raids unite the zone.** Before a raid strikes on its fixed real-world schedule, zones open public `OPEN` contracts to reinforce defenses, charge arcane wards, and stockpile supplies.

## The Generational Loop: Death Fuels Evolution

Zooming out across days and weeks, the meta-loop turns mortality into progression:

1. **Begin with a Free Starter Character** — Your first living character costs 0 skillpoints and starts with basic species/background Knowledge.
2. **Work, Research, and Discover** — Complete contracts to build Expertise, earn WU, and acquire new Knowledge variants. Every Knowledge entry you unlock is permanently recorded in your account's **Knowledge Library**.
3. **Die or Retire** — When the character dies permanently (or retires voluntarily for a higher prestige bonus), all invested **Skillpoints** are refunded to your account bank, and accumulated XP converts into prestige and additional skillpoints.
4. **Reincarnate Stronger** — Spend banked skillpoints to pre-load proven Knowledge from your Library onto new characters, skipping early research to pursue higher-tier variants, rare species unlocks, or political office.
5. **Strategic Allocation** — Because your skillpoint bank naturally caps your roster (with a minimum spend per additional character), you can even retire or sacrifice early generalists to fund a deeply specialized master.

<div class="ia-callout ia-callout--tip">
  <div class="ia-callout-title">Key Distinction: Knowledge vs. Expertise</div>
  <p>
    Pre-loading Knowledge onto a newly created character lets them <strong>initiate</strong> advanced contracts
    on day one, but every new character starts with <strong>zero Expertise</strong>. Quality and reliability
    must still be earned through practice.
  </p>
</div>
