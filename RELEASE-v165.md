# v165 preview: transport, scenery and Tryon Creek Woods

Based on the live v164 Lakeside Christmas tree game. Not deployed; user approval is required before publication.

## Findings and changes

- Riverboat: the nameplates sat below the hull, partly in the water. They now sit on both straight hull sides, remain attached to the boat and are excluded from static baking.
- Carousel: replaced the old primitive horse bodies with lofted bodies, shaped necks/heads, articulated legs, hooves, ears, manes, tails and tack. These remain carved carousel figures in the existing art style.
- Mt. Hood: retained the painted mountain, reduced its excessive angular size and added a cooler, hazier appearance. This is a procedural scenic rendering, not a photograph or surveyed model.
- Boats: player throttle, reverse and steering already existed. Added skipper invitations, a guest “Hop in” prompt and seat assignment through the existing crew protocol. The Lakeside Belle remains the scheduled riverboat tour; personal boats are player-driven.
- Car: lobby invitations already existed and were preserved. Added a pre-departure direction switch, opposite-direction road movement and lane selection, passenger direction synchronization and route-aware overlook stopping. This follows the lake road in either direction, rather than allowing unrestricted off-road travel.
- Woods: added a separate woodland area accessed through the far corner of Birchwood Meadow. A short fade transfers the player to the woods. Bounds are 390 × 310 m (12.09 hectares), with a roughly 1 km loop, creek, two footbridges, three rest stops, viewing deck, firs, seasonal deciduous trees, ferns, mossy logs and lanterns. Uses the existing season at world creation. Rest-stop actions currently show atmospheric text rather than a seated character animation.
- Fixed initial meadow-action registration, upward trail faces, bridge walking height and tree-instance capacity during validation. Trees are instanced and the woods build only on first entry.

## Validation

29 browser checks passed with zero runtime errors. `tools/check-world165.mjs` uses an empty starter roster, blocks backend REST mutations and captures multiplayer messages in memory. It checks woods entry/return, both creek crossings, boundaries, deck heights, trail orientation, rest stops, boat controls/invites/seat reservation, car invites/reverse route/direction packets and hull lettering above the waterline. These are local fixture checks, not a real two-player backend session.

Visual checks cover the hull lettering, carousel horses, distant mountain, road tour, woods entry and multiple loop positions. Review images are in workspace/world165-review. A headless desktop sample was approximately 60 fps; this is not evidence of physical-phone performance. `git diff --check` passes.

## Roadmap

1. Review this preview and approve a release when satisfied.
2. Verify two-player boat/car rides and physical-phone performance before adding more moving characters.
3. Expand shoreline destinations: swimming, cafés with indoor/seasonal outdoor seating, picnic areas, additional creeks and a waterfall.
4. Add bicycles and trails, followed by stables, riding horses and a carriage, with suitable riding animations and collision checks.
5. Improve walkers and add small activities linking the destinations.

Remaining limits: real-phone and live two-player checks have not run. Forest terrain is currently level; the viewing deck overlooks the creek, not a sculpted ravine. Future shoreline/horses/bikes/cafés/waterfall work has not been built in this preview.
