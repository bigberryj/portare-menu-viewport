# Deployment and rollback

Installed 2026-11-26: Portare Menu Viewport 0.1.0, active, on `https://portare.up.railway.app`. Railway project `portare-staging`, service `liveedge-web`, platform environment named `production`; the verified WordPress environment is **staging**. No changes to the production business site.

Runtime-only ZIP transfer and archive SHA-256 verified before unpacking; deployed PHP/JS hashes match the feature-branch source. PHP syntax checked on both machines. Public installed-browser harness passed 46 checks. Private before/after hashes match for scoped authored/menu/template data and existing plugin settings. No database migrations or content editing.

New installation; prior plugin directory was absent. Rollback is `wp plugin deactivate portare-menu-viewport` on the verified staging target, then reload public pages. Do not restore the database or remove other plugins. Private receipts/package: `~/.local/share/portare-backups/20261126-menu-viewport/`. Archive contains only runtime PHP/JS, README and LICENSE. Temporary remote transfer/probe files were removed.

No CI pipeline is configured. Browser tests ran locally against the actual staging site. No mainline branch push or production deployment performed; this new repository currently has only its review branch `fix/viewport-flyouts`.
