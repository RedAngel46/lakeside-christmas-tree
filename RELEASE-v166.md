# v166 preview — woodland recreation and Oswego-inspired shore

Adds a playable outdoor district to the pending v165 preview, using the existing game, seasonal materials, character rigs and input controls. Not published. The public game remains v164 until the user approves a release.

## Added and where to find it

Enter Tryon Creek Woods from the far corner of Birchwood Meadow, follow the trail south and use the “Shoreline & Recreation” sign or the M map. The woodland/shore district bounds expand from the v165 woods (12.09 ha) to 480 × 535 m (25.68 ha total footprint, including the swimming water). Existing Old Town, houses, lake road and transport remain available.

- West: Birchwood Stables, two rideable horses, open stalls with hay/feed troughs and a fenced paddock. Mount, steer, walk/trot, dismount where you are, or return to the stable.
- Beside the stable: a covered horse-drawn carriage with turning wheels, and two rideable bicycles with frames, handlebars, pedals and moving wheels. The wider shore loop is the intended carriage route; the woodland trails also suit riding and cycling.
- South: a curved shoreline, forested opposite slopes, terraced waterfront homes/docks as scenery, and two buoyed swimming coves. Swimming uses a human character. Entry asks whether to switch to swimwear or keep the current outfit; exit asks whether to restore the previous outfit or keep the current one when they differ. Cancel/Escape leaves the player and outfit unchanged. Choices apply per swim, including when leaving Old Town; existing wardrobe choices remain available.
- East: Pine & Water Café, walkable interior, four indoor tables, usable seats, coffee and pastries. Warm local lights serve the café and stable after dark. Two umbrella tables on the terrace are available June–September using the existing Lake Oswego seasonal clock. Separate picnic tables and lakeside benches remain available year round.
- Far east: Fern Falls, animated falling water, plunge pool, rock rim and mist. Two tributaries and three new footbridges supplement the original woodland creek and two bridges.
- Signs, a recreation guide and world-map labels identify the destinations. Escape closes the guide without opening the Old Town exit dialog. Walkers stay out of creeks except at bridges; buildings and new tree trunks have collision checks.

## Implementation

`tools/world-expansion.js` is injected by `tools/build-preview.py`; generated `index.html` remains the single-file game. `before.html` extends the map's camera bounds and clears the old forest buffer from the new recreation area. New scenery builds only on first woodland entry. Shared geometries, instanced trees and procedural/existing textures avoid new asset downloads.

Human rider placement uses the existing sitting clip with pelvis alignment and thigh clearance on horses/bikes. Swimming uses a horizontal human pose with arm movement; these are initial procedural riding/swimming animations, not full hand/foot IK. Roof cutaways preserve the third-person camera; first-person café seating retains its roof.

Existing position messages carry optional ride/swim state for compatible clients. Nearby peers can render a mount or swimming pose, and peer mounts are removed on disconnect. This does not add a shared passenger seat to the carriage. Existing shared boat/car invitations are preserved. No schema, account, wallet or backend changes. Café refreshments use existing consumables, on the house.

## References and assumptions

The new shoreline is an artistic district inspired by wooded Oswego Lake banks, docks, terraces and boathouses, not a surveyed reproduction of the complete lake. Reference photos were reviewed at:

- https://www.oldtownlakeoswego.org/post/out-on-the-lake-a-look-at-oswego-lake-s-architecture-history
- https://www.ci.oswego.or.us/sites/default/files/fileattachments/planning/cityprojects/12177/lu_11_0048_es.pdf

The initial “Game inspiration only” house-search selection was corrected by the user on December 3 to “Buy near Lake Oswego, no price cap.” The earlier references were architectural inspiration: Three separate architecture references were supplied in chat: Bend Hideaway (forest, lap pool, glass bridge; private project with no published price), 920 Fairway Road, Lake Oswego ($2,195,000 asking price shown on its listing), and 1810 Northshore Road, Lake Oswego ($9,000,000 historical sale, October 27, 2025). Access-road gradients were not verified. These particular homes were not built into the game.

## Verification and limits

Before the swim-choice revision, 105 checks passed: 35 desktop summer cases, 35 touch-enabled winter cases, 29 transport regression cases and 6 evening touch/UI cases. Browser fixtures exercise the new activities, human rider positions, swimwear, return paths, guide/map, seasonal terrace, consumables, peer bike appearance/cleanup and existing boat/car behavior. They block backend REST writes. See `tools/check-world166.mjs`, `tools/check-world165.mjs` and recorded validation JSON. Screenshots are in workspace/world166-review.

Desktop summer and a narrow touch-enabled winter browser are covered. Browser emulation is not a real-phone performance check. A live two-player backend session remains unverified. Ground on the activity loop is mostly level; opposite-bank slopes are scenic. Riding, cycling and swimming animations can receive further realism work.

## Prioritized review and ideas — not built

1. Check real-phone performance and a live two-player session before publication: the scene and new ride poses need hardware/network evidence.
2. Refine terrain transitions, horse/bike contact animation and swimming strokes to improve the sense of weight and natural movement.
3. Give destinations recurring purposes using existing progression: stable care, café tasks and trail challenges.

Additional ideas only: wildlife photography journal, fishing and kayaking, gardens/orchards, seasonal community rides, woodland soundscapes, and elevated forest homes with pools based on the selected architectural references.

## Swim outfit choice revision — 2026-12-03, preview only

Removed the forced swimwear/restoration assignments. Both entry and a changed-outfit exit now use a labelled, keyboard-accessible choice dialog, with keep-current first and Cancel/Escape making no change. The existing hxWear helper saves only explicit outfit changes and broadcasts them. Movement input is cleared while choosing. Leaving Old Town defers closing until the exit choice is resolved. No new saved preferences or backend changes.

Validation: `node --test tools/check-swim-outfit.test.mjs`: 14 passed, 0 failed, 0 skipped. These execute the actual entry, exit, dialog callback and town-close functions with lightweight DOM/game stubs; they cover both choices, cancel paths, repeated swims, existing swimwear and manual wardrobe changes. Preview build, JS syntax and diff whitespace checks pass. Browser test `tools/check-swim-outfit.mjs` is prepared, and existing world fixtures now select their outfit explicitly. Browser execution was blocked before any cases ran: bundled Chromium is missing and installed Chrome aborts on launch (SIGABRT/EPERM). Native dialog rendering, keyboard propagation and touch interaction still need a browser check; no new browser pass or physical-phone/live-multiplayer pass is claimed. Nothing published.

## Approved release — December 3

User explicitly requested “Publish v166”, including the swimwear choices. Production build uses BUILD=166 and UI_PREVIEW=false, preserving normal sign-in, real-wallet and version checks. Runtime assets match v164; no database or asset changes required. Previous production commit cea6d64 (v164) is the rollback point.

Browser verification resumed using PLAYWRIGHT_BROWSERS_PATH=/tmp/ml/pw/browsers. The earlier Chrome-launch restriction is resolved for the cached test browser. Desktop swim choices: 14/14; production touch-enabled 390px swim choices: 14/14; production release checks: 9/9; production world expansion: 35/35; production transport: 29/29. The touch test was corrected to explicitly select an adult female before checking bikini preservation (the randomized male selector correctly disallowed bikini). Native dialogue screenshots reviewed at 390px. Physical-phone performance and a live two-player backend session remain unverified.
