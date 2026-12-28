# Zuga Ühendatud Tantsijate koduleht

Leht avaldatakse GitHub Pages'is harust `main`, kaustast `/ (root)`: https://moonatilder.github.io/zuga.ee/

- `lahtekood/apps/web/src/content/pages/` – tekstid ja etenduste kuupäevad (`et` ja `en`)
- `lahtekood/apps/web/public/` – pildid, videod ja kirjatüübid
- `lahtekood/apps/web/src/` – kujundus (Astro)
- `lahtekood/knowledge-base/venues/` – toimumiskohad
- kõik muu juurkaustas on valmis leht; neid faile käsitsi ei muudeta

Pärast muudatust ehita leht uuesti ja laadi muudatused GitHubi:

```bash
(cd lahtekood/apps/web && npm ci && npm test && npm run build)
python3 tools/port.py
```

Möödunud etendused kaovad „Tulemas“ alt ise, aga „Olnud“ alla jõuavad need järgmise ehitamisega.

Algne lähtekood: [mitselek/zuga.ee](https://github.com/mitselek/zuga.ee).
