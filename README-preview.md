# v158 UI preview — approval required before a live release

Branch: preview/v158-ui. Based on v157 lighting and pulled-back camera; main remains v156. The gold E interaction pill is retained.

The preview keeps existing HUD buttons and handlers inside labeled native drawers. Town hints have contrast backdrops, needs and treat slots have labels/tooltips, and a compact toggleable badge shows stars and the next incomplete challenge. The dismissible welcome uses the requested steps: decorate, earn stars through challenges and Santa’s sleigh, visit Old Town. Dismissal and player name survive reload.

Visit & Share combines name editing, character/lobby entry points and an explanation of multiplayer. The loading screen has an indeterminate build bar, real asset-loading progress and a holiday tip. Photo Mode captures the scene without HUD in either scene, with None/Pine & Gold/Winter borders, native file sharing where supported and a separate PNG download.

First market treat earns one challenge star; cocoa unlocks the existing cocoa-mug ornament. New players earn specials instead of receiving all of them at startup. Existing saved unlocks are retained.

This test copy runs without signing in. Online lobbies require the live game. UI_PREVIEW=true uses a separate browser-local $250 practice wallet and intercepts economy RPCs, so purchases cannot debit live accounts. The production purchase wrapper calls market_buy; supabase/market.sql is prepared with server-owned prices and atomic balance/ledger updates. That migration has NOT been applied or tested against the live database. Before any approved release, apply and validate that RPC and remove the preview adapter/auth bypass. No live change is authorized yet.

Build: python3 tools/build-preview.py
Serve this directory over HTTP on port 8772 for tools/check-ui.mjs. The check uses the installed local Playwright and browser cache paths. Browser checks cover HUD, onboarding, persistence, the combined name panel, photo exports/download, sharing capability/cancellation, practice purchases and phone-width layout. Native iOS/Android share sheets still require a device check.
