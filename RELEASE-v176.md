# v176 — dimensional trees and consistent woodland surfaces

Prepared from approved v175 (preview base b2e91e4). User approved “Put v176 live”. Release base and rollback: c9ee6b7 / v175. No database changes.

Forest and Woodland & Shore tree crowns now use shared merged branch geometry in instanced meshes. Two irregular whorl variants give the trees depth and drooping sprays instead of crossed whole-tree cards. Shoreline trunks use matching instance transforms, including camp clearing. Garden firs use branch-following snow instances instead of cone shelves. Hammock trees use the detailed garden fir. Bark gets surface relief; spring maples use quieter greens. Café siding, paved trails, camp wood and the hillside use existing textures. Original distant lake silhouettes are retained to limit rendering cost.

Changed source: before.html, tools/world-expansion.js, tools/camp.js. Build with tools/build-preview.py; default is private preview index.html (176-preview), --release --output v176-release.html produces the production-format candidate. No production auth shortcuts added.

Validation evidence is ../v176-review. Initial checks exposed stale harness assumptions: a version fixture forced v175 reloads, a swim VM lacked clearTimeout/vMsg, the desktop harness closed the picker before its delayed opening, and Dec28 was incorrectly assumed to have snow. Fixtures were repaired; the snow integration fixture uses Dec22, which the existing seasonal model marks snowy. Concurrent browser performance was discarded and repeated with one browser. These were harness issues, not changes to game behavior.

The review spans room/UI/photos, Old Town, homes, marina/boats, drives, woods, stables, café, falls and camp. Automated coverage is targeted rather than exhaustive. Real-player multiplayer, sound quality by listening and phone checks remain unverified. Earlier sender/family payload trust and legacy unowned-player claiming remain unresolved backend work; no claim that this pass fixes them. High-detail forest performance varies by hardware.

User approved deploying this exact candidate through GitHub Pages. Do not update the old Kommit game artifact. Rollback is the current approved v175 release.

Final targeted validation: 233 passed, 0 failed, 0 skipped. Suite counts: saves and outfit unit tests 53, recreation 35, drives boats woodland 29, camp 33, lobby music 31, production desktop 8, trees seasons performance 27, exit 7, safety fixtures 10. Visual comparison review: ../v176-review/review.html.
