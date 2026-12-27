# Recipe Variants & Research

<span class="ia-badge ia-badge--wip">Research Services WIP</span> <span class="ia-badge ia-badge--designed">Full Spec Designed</span>

Crafting in In Absentia is not a single static recipe list. Each parent Knowledge entry can branch into **multiple valid recipe variants**, and acquiring the Knowledge to initiate them is powered by a **two-stage research economy** built around physical, tradeable **Research Materials**.

## Recipe Variants

A parent Knowledge concept (such as `iron_sword`) is abstract and not directly craftable. Instead, crafters learn and execute concrete **variants**, each with distinct materials, infrastructure, effort cost, research prerequisites, and **quality ceiling**.

### Example: Three Variants of `iron_sword`

| Variant | Technique &amp; Infrastructure | Base Effort | Quality Ceiling | Research Materials Needed |
|---|---|---|---|---|
| **Cast Iron Blade** (`iron_sword:cast`) | `cast_and_grind` &bull; Basic forge, grinding wheel | `80` | `FINE` | `iron_metallurgy ×3`, `casting ×2`, `hilting ×1` |
| **Tempered Iron Blade** (`iron_sword:tempered`) | `forge_and_temper` &bull; Basic forge, anvil, tempering oven | `120` | `EXCEPTIONAL` | `iron_metallurgy ×4`, `edge_geometry ×2`, `hilting ×1`, `tempering ×3` |
| **Folded Iron Blade** (`iron_sword:folded`) | `fold_and_quench` &bull; Advanced forge, anvil, quench tank | `160` | `MASTERWORK` | `iron_metallurgy ×5`, `fold_forging ×4`, `edge_geometry ×3`, `hilting ×1`, `quenching ×2` |

Not every technique applies to every variant — quenching is vital for a folded blade but irrelevant to a cast blade. Cheap, fast variants suit bulk equipping before a raid; expensive variants unlock `EXCEPTIONAL` and `MASTERWORK` ceilings.

### Variant Discovery
Hidden variants are not revealed upfront. Characters discover them by:
- **Encountering items** crafted via that variant (inspecting or deconstructing them).
- **Research clues** surfaced during experimental trials.
- **Expertise thresholds** in the relevant discipline.
- **Cross-pollination** from learning related variants in adjacent items.

## Research Materials: Tradeable Understanding

Research produces **physical items** stored in your inventory (for example, `material_research:iron_metallurgy` or `technique_research:hilting`).

- **Tradeable**: Buy, sell, and stockpile them on the market like any other resource.
- **Granular**: Dozens to hundreds of distinct material and technique types.
- **Cross-disciplinary**: `technique_research:hilting` can drop from deconstructing swords, axes, spears, or fishing rods.
- **Discoverable**: Players learn which activities yield which research materials by doing them and recording discoveries.

Because research materials are tradeable items, **dedicated Researcher** is a first-class career — selling accumulated understanding to crafters who prefer focusing on production.

## Two-Stage Knowledge Acquisition

```text
Stage 1: Research Activity (3 Paths)  →  Produces physical Research Materials
Stage 2: Knowledge Completion Contract →  Consumes Research Materials → Grants Knowledge
```

### Path 1: Deconstruction Research
*"I have 100 iron swords. Let me take them apart."*

- **Input**: Existing finished items (consumed per cycle).
- **Infrastructure**: Relevant workshop + analysis bench.
- **Mechanics**: Effort-bucket contract rolling for research material drops each cycle:

```text
effective_chance = base_chance × quality_multiplier × expertise_multiplier
```

Item quality scales drop rates from `CRUDE` (`0.5×`) up to `MASTERWORK` (`2.0×`).

### Path 2: Experimental Research
*"I have no examples, but I have raw materials and curiosity."*

- **Input**: Raw materials (consumed per trial).
- **Infrastructure**: Discipline-specific experimental apparatus.
- **Mechanics**: Trial-based. Players submit parameter sets (material combinations, techniques, temperatures, tools) via the API, and the server evaluates them against a hidden solution space:
  - **Close match**: High material drop chance + confirming observations.
  - **Partial match**: Moderate data + hints about which parameters were off.
  - **Miss**: Minimal data + vague observations (or immediate prerequisite clues if foundational Knowledge/Expertise is lacking).
- **Research Journal**: Every trial's parameters, drops, and observations are logged to a per-character journal so players can analyze patterns directly in-game. Supports collaborative multi-researcher contracts.

### Path 3: Passive Research Material Drops
*"I've forged thousands of blades. Understanding accumulates."*

Every completed crafting or production contract has a small chance to yield related research materials as bonus output:

```text
chance = base_passive_chance × expertise × relevance
```

Over hundreds or thousands of contracts, even an apprentice contributing to a master's forge steadily accumulates the research materials needed to formalize Knowledge of their own.

### Stage 2: Knowledge Completion Contract
Once a character holds every required research material for a variant and meets its stat minimums, they open a **Knowledge Completion** contract. It uses a standard effort bucket to synthesize understanding and is **guaranteed to succeed** upon completion — granting the Knowledge to both the character and the Account Knowledge Library.
