# Solus Tier List: setup

## 1. The Google Sheet
1. Make a new Google Sheet. Row 1 headers: `username, region, crystal, sword, uhc, spearmace, role, color, color2, icon, animated`
2. Add players. Tiers are written like `HT1` or `LT3`. `role`, `color`, `color2`, `icon`, `animated` are only for staff badges (for example Owner, #FF0000, #FFC857, ♛, TRUE).
3. Extensions > Apps Script. Paste in `google-sheet/Code.gs` and save.
4. Deploy > New deployment > type Web app. Execute as: Me. Who has access: Anyone. Deploy, then copy the Web app link.
5. Open that link in a browser. You should see your players as JSON.

## 2. The website
1. Put the contents of this folder (index.html, functions, google-sheet) at the top level of your GitHub site repo. The Pages project must use Connect to Git, because Direct Upload does not run `functions`.
2. In Cloudflare, open the Pages project > Settings > Variables and secrets. Add `SHEET_URL` with the Web app link from step 1.4. Redeploy.
3. Open `https://www.vantaclient.cfd/api/roles.json`. It should show the same JSON. The site and the mod both read this address, so the mod needs no update.
4. In `index.html`, edit `CONFIG` at the top of the script: add your Discord invite link. The GitHub releases link is already set to weyer51037-ui/ghjkg, so change it if you rename the repo.

## 3. Editing tiers
Edit the sheet. The website updates within about a minute, and the mod within 5 minutes or on `/role reload`. Control who can edit with the sheet's Share button, and keep everyone else on Viewer.

## Pages
Home (search, podium, stats), Rankings (Overall plus one board per mode), Player, Compare, Tier guide, Download. Press `/` to search.
