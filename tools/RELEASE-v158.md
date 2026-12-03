# v158 release — 2026-12-03

The owner approved publishing v158 after reviewing the preview and refinements.

Production index.html was built with `python3 tools/build-preview.py --release --output /tmp/lakeside-v158-release.html` from preview commit f9ececd0da23222b4ad5f36a7fec83f52750c7b7 on preview/v158-ui. That branch retains the source builder and the 41 preview checks. Production flags restore sign-in and version checks, use the real wallet, and omit preview notices.

`supabase/market.sql` was applied to lakeside-tree. Its five database checks passed on a transaction-scoped test wallet; rollback was verified. The deployed RPC also rejected an unauthenticated request (28000). No existing player's wallet or save was changed by these checks.

`tools/check-release.mjs` passed nine checks on the production build: release flags, room controls, saved progression, photo output, lobby empty-state, phone layout, town controls, script errors, and normal-browser sign-in. Prior preview checks tested native share success/cancellation and lobby success/failure with simulated APIs. A physical phone share sheet and a real two-player session remain unverified.

GitHub Pages serves main at https://redangel46.github.io/lakeside-christmas-tree/ . Previous live commit: 5bf9a129f6eb89621c8f9e33285daa95581f8c9c. The new market RPC is additive and can remain if the frontend is rolled back.
