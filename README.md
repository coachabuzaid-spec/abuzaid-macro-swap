# abuzaid-macro-swap
Coach Abuzaid Open Source Labs — Stable Node.js API for the limited documented scope.

Nutrition equivalence calculations from caller-supplied food data

No bundled food database. Supply consistent per-100-gram edible-portion nutrition from a licensed, verified source and consistent raw/cooked states. A match on one nutrient does not guarantee equal calories, other nutrients, allergens, suitability or micronutrients. No meal prescription.

Run npm test (Node.js 20+). No runtime dependencies. Review integration requirements before production use.

## Release status

Single-nutrient arithmetic using caller-supplied consistent edible-portion values per 100 g. No food database, dietary recommendation, clinical approval, allergy check or equivalence across all nutrients. Source context: https://www.fao.org/4/y5432e/y5432e04.htm.

Scope: stable public functions for the narrow documented API, not a certification of a complete application or independent security or clinical validation. Source logic unchanged from qualified alpha.3. Tested on Windows, Linux and macOS with Node 20, 22 and 24; Node 20 is a legacy compatibility test, use a currently supported runtime. Browser smoke checks on Chrome and Edge only; no claim of native device support.

Qualification: https://github.com/coachabuzaid-spec/abuzaid-intelligent-training-system/actions/runs/47681002368

Local source screening, artifact integrity and targeted adversarial checks passed. Future changes will follow semantic versioning for the documented API. No production guarantees. Use bounded inputs; callers own security boundaries and integration testing.

Installation from this GitHub release: npm install https://github.com/coachabuzaid-spec/abuzaid-macro-swap/releases/download/v1.0.0/abuzaid-macro-swap-1.0.0.tgz
Registry publication is separate and not yet confirmed.


## License and attribution
Source code is licensed under Apache-2.0; see LICENSE and NOTICE. The Coach Abuzaid name and branding are not licensed for implying endorsement. Project website: https://coachabuzaid.uk.

## Alpha.3 changes
Extends single-nutrient equivalence and numerical edge-case tests. No new dietary recommendations.

## 1.1.0-beta.1: alternative ranking. Rank caller-supplied candidates after matching a selected nutrient; enforce maximum portion and report exclusions. Score is weighted relative nutrient difference, not a health or suitability rating. Food data and contraindications remain caller responsibility.
