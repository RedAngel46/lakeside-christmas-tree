# v175 — lobby choice and seasonal boat music

User approved “Put v175 live”. Release base and rollback point: v174, production commit 61d904ac80329d48c8300cfbbe4bd33f6c6937c2. The unmodified v174 source build was checked byte-for-byte against that production file before this patch.

The lobby picker remembers a successful lobby join or an explicit solo choice, including solo without a player-list row. A new invite still opens the picker. Failed joins preserve the prior choice. Returning to decorating closes the picker, and a pending town-entry timer cannot reopen it at home. Manual Visit & Share remains available.

The boat band uses the existing non-Christmas songs outside the game's Christmas season and its original carols during that season. It follows the existing seasonal calendar, starting Christmas music the day after Thanksgiving. Changing season while playing resets the current band song. The band scheduler supports the shared tunes' rests, minor chords and three-beat meter. The music switch now says Music throughout the year.

Validation: 31 focused desktop checks and 8 production-format desktop release checks passed (39 passed, 0 failed). Focused checks cover solo persistence/reload, invite precedence, join failure/success, town exit and delayed callbacks, six calendar fixtures, in-session season changes, finite notes, rests, waltz meter, minor chords and Web Audio scheduling. The initial focused-test fixture was corrected to build a real town before simulating lobby actions and use the town's Visit & Share button. No game errors remained in the final run. Evidence: ../v175-review/lobby-music.json and release-validation.json.

Build preview: python3 tools/build-preview.py
Build production candidate: python3 tools/build-preview.py --release --output v175-release.html
Focused check: PLAYWRIGHT_BROWSERS_PATH=/tmp/ml/pw/browsers node tools/check-lobby-music.mjs

No database changes. No phone checks or full real-two-player session in this task. Audio scheduling was exercised; sound quality was not assessed by listening. Earlier sender/family verification and other review findings are outside this patch and remain open. The exact approved production candidate is being released through GitHub Pages; no database changes are required.
