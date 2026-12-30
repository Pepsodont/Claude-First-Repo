# Konstrukt

Statický web bez sestavování. Stačí ho otevřít přes jakýkoli webový server.

| Soubor | Co v něm je |
|---|---|
| `texty.js` | Všechny texty, světy, jejich skupiny a barvy. Texty se mění jen tady. |
| `app.js` | Průběh návštěvy: úvod, otázky, výběr světa. |
| `scena.js`, `postava.js` | 3D scéna s postavou a dveřmi. |
| `svet.js`, `cary.js` | Vnitřek světů a jejich animace. |
| `zvuk.js` | Zvuky a tichý bílý šum v pozadí. |
| `img/` | Obrazy světů. `-l` je na šířku, `-p` na výšku, dvojka v názvu je podoba pro kvartály. |

Knihovna: three.js r160 (licence MIT).
