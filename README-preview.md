# v158 UI preview — approval required before any live release

Branch: preview/v158-ui. Based on the v157 test lighting and pulled-back camera; main remains v156.

The preview keeps existing HUD buttons and handlers inside native collapsible drawers, labels camera and needs controls, adds a contrast-backed walking hint, a dismissible three-step story and a progress count. First market treat earns one challenge star; cocoa unlocks the existing cocoa-mug ornament. New players now earn specials instead of having every special automatically granted at startup. Existing earned items are retained.

The preview runs without signing in and uses a separate browser-local $250 practice wallet. Economy RPCs are intercepted; buying a treat cannot debit the live wallet. This is a UI/gameplay prototype. Live server-backed purchases need a server RPC change before release. No server migration has been applied.

Build: python3 tools/build-preview.py
Serve this directory with a local HTTP server. The browser check tools/check-ui.mjs uses the locally installed Playwright and browser cache paths and a server on port 8772.

The original request was truncated after “Add a brief, dismissible 3-s…”. The first three onboarding steps are a provisional interpretation pending the missing text. No claim is made that the unseen requirements are complete.
