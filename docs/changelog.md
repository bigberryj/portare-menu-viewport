# Changelog

## 0.1.0 — 2026-11-26

- Add viewport-aware desktop flyouts and short-screen scroll fallback without editing menu content or Brizy templates.
- Local-asset browser preview: `PASS 46 menu checks; 10 known Brizy baseline exceptions; no new exceptions.` Five desktop sizes (1366×768, 1280×600, 1920×1080, 1100×700, 1280×480) and 390×844 mobile drawer. All six Products flyouts, link hit-testing/last-item hover, keyboard focus, post-resize reopening and product-page checks.
- Installed and active on isolated Portare staging; exact runtime SHA-256 hashes match source. Installed browser run: `PASS 46 menu checks; 10 known Brizy baseline exceptions; no new exceptions.`
- Private before/after snapshot: 215 scoped menu/template/product posts and 3,651 metadata rows unchanged; existing quote/gallery/unit settings unchanged. Only the new plugin activation was added. No production changes.
