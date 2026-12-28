# zuga.ee staatiline leht

Zuga Ühendatud Tantsijate koduleht (eesti ja inglise keeles) valmis HTML-failidena, avaldamiseks GitHub Pages'is harust `main`, kaustast `/ (root)`.

Lähtekood ja sisu on repos [mitselek/zuga.ee](https://github.com/mitselek/zuga.ee) (Astro). Siinsed HTML-failid on ehitusväljund, seega tee sisumuudatused seal ja uuenda siis see repo:

```bash
git clone https://github.com/mitselek/zuga.ee ../zuga-lahtekood
sh tools/fix-slugs.sh ../zuga-lahtekood
(cd ../zuga-lahtekood/apps/web && npm ci && npm run build)
python3 tools/port.py ../zuga-lahtekood/apps/web/dist
```

Kalendri jaotus „Tulemas“ ja „Olnud“ arvutatakse ehitamise päeval, nii et pärast etendusi tuleb leht uuesti ehitada.
