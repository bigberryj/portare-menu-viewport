# Portare Menu Viewport

Small, dependency-free WordPress plugin for Blocksy desktop header menus. Moves overflowing flyouts upward without changing menu labels, links or Brizy content. Menus taller than the viewport receive a scrollable height cap; nested flyouts escape scrollable parents using fixed positioning. Blocksy retains hover, click, keyboard and left/right opening behavior. The mobile off-canvas drawer is excluded.

## Install / rollback

Copy this directory to `wp-content/plugins/portare-menu-viewport` and activate **Portare Menu Viewport**. No settings, migrations or external services. Roll back by deactivating this plugin; reload the page to restore native theme positioning. Do not uninstall the theme or restore site content.

## Verify

```sh
php -l portare-menu-viewport.php
node --check assets/menu-viewport.js
PMV_PLAYWRIGHT=/path/to/playwright-core node tests/menu-browser.cjs
```

The public-browser test targets Portare staging, makes no form submissions and requires Chromium (`/usr/sbin/chromium`, adapt locally). `PMV_PREVIEW=1` injects local JS without deployment; default mode requires the installed script. `PMV_EVIDENCE` selects the screenshot/result directory. Default dependency paths are this operator's discovered cache paths; set PMV_PLAYWRIGHT elsewhere. No npm runtime dependencies.

## Scope

Only `header.ct-header [data-device="desktop"] .sub-menu`. Changes browser positioning styles, not authored content. Theme updates that change this DOM contract require re-verification. Browser viewport emulation is not physical-device/screen-reader coverage.
