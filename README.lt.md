[English](README.md) | **Lietuvių**

# Septynios Dienos

Taupus savaitės valgiaraščio planuoklis Lietuvos prekybos tinklams (Maxima, Rimi, IKI, Lidl, Norfa)
su tikromis parduotuvių kainomis, tikrinamomis kasdien. Svetainė: https://7dienos.eimantask.com ir
https://septynios-dienos.eimantask.com (bei tie patys pavadinimai eimantask.lt domene).

## Kas kur

| Kelias | Kas tai |
|---|---|
| `site/` | Svetainė, kurią Cloudflare pateikia tokią, kokia yra (be surinkimo žingsnio) |
| `worker.js` | Cloudflare Worker prieš svetainę: nukreipia http:// ir antrąjį domeną į https://7dienos.eimantask.com, prideda saugumo antraštes ir podėlį; saugo bendrinamus pirkinių sąrašus (`/api/list`) ir pasiūlymų dėžutę (`/api/feedback`); jo laikmačiai GitHub'e paleidžia kainų rinkimą ir veikimo patikrą (reikia `GH_TOKEN` paslapties; `/api/timer` rodo paskutinius paleidimus) |
| `site/index.html` | Visa programėlė: išdėstymas, kodas ir visi ekrano tekstai (anglų + lietuvių k.) |
| `site/planner-data.js` | Produktai (su paieškos parduotuvėse žodžiais), receptai, Kalėdų meniu |
| `site/prices.js` | Šiandienos kainos, jas įrašo kainų rinktuvas – ranka neredaguoti |
| `site/icons.js`, `site/qr.js` | SVG piktogramų rinkinys ir QR kodo generatorius |
| `site/receptai/`, `site/sitemap.xml` | Po puslapį kiekvienam receptui paieškos sistemoms – juos sukuria `build_pages.py`, ranka neredaguoti |
| `build_pages.py` | Sukuria receptų puslapius ir svetainės žemėlapį (paleiskite pakeitę receptus; kasdienis darbas jį paleidžia ir pats) |
| `scrape_prices.py` | Kainų rinktuvas (tik standartinė Python biblioteka): tvarko duomenų bazę, parenka planuoklio produktus |
| `shops.py` | Skaito viešus parduotuvių puslapius (visus sąrašus; IKI – po vieną produkto puslapį, paeiliui) |
| `offers.py` | Akcijos „keli už mažiau“ ir tai, kiek nuskaičiuos kasoje |
| `match_products.py` | Randa tą patį produktą skirtingose parduotuvėse (prekės ženklas + dydis + skonis; dydžiai tikrinami pagal parduotuvės €/kg) |
| `product_fixes.py`, `product-fixes.json` | Jūsų sprendimai dėl `/produktai` eilučių: tas pats / ne tas pats produktas, neteisingas dydis, nerodyti |
| `catalogue.py`, `site/katalogas/` | Visi produktai `/produktai` puslapiui |
| `test_prices.py` | Kainų taisyklių testai; paleidžiami prieš kiekvieną kainų rinkimą |
| `prices-report.md` | Visi kiekvienos parduotuvės atitikmenys ir tie, kuriuos verta patikrinti |
| `.github/workflows/scrape.yml` | Kasryt paleidžia kainų rinktuvą (pirmadieniais ir ketvirtadieniais – dar trumpą IKI + Lidl rinkimą) ir paskelbia kainas |
| `corrections.json` | (nebūtina) Jūsų patvirtinti ar atmesti atitikmenys – atsisiunčiama iš programėlės adresu `?admin` |

Kainų duomenų bazė su kiekvieno produkto istorija (`price-db.json`) laikoma `data` šakoje, ne `main`.

## Nustatymai `site/index.html` faile

- `SUPPORT_URL` – paramos nuoroda (Ko-fi ir pan.); tuščia paslepia mygtuką
- `FEEDBACK_EMAIL` / `FEEDBACK_GITHUB` – kur siunčiami vertimų ir receptų pasiūlymai

## Paleidimas savo kompiuteryje

    git fetch origin data && git show origin/data:price-db.json > price-db.json   # naujausia duomenų bazė
    python -m http.server 8765 -d site      # tada atidarykite http://localhost:8765
    python scrape_prices.py --offline       # iš naujo susieti produktus pakeitus paieškos žodžius (akimirksniu)
    python scrape_prices.py                 # pilnas kainų rinkimas (~80 min.; visi parduotuvių produktai)

## Neteisingo kainos atitikmens taisymas

1. Atidarykite svetainę su `?admin` (arba savo kompiuteryje) ir prie neteisingo atitikmens spauskite „Ne, rasti kitą“.
2. Pirkinių sąraše atsisiųskite `corrections.json` ir įkelkite jį (commit) į saugyklos šakninį aplanką.
3. Kitas kasdienis paleidimas jį panaudos. Arba patikslinkite produkto `search` žodžius faile `site/planner-data.js`.

## Visų produktų puslapio (`/produktai`) taisymas

- Lankytojai eilutėje spaudžia **Klaida?**. Pranešimas patenka į pasiūlymų dėžutę: atidarykite svetainę su `?inbox`,
  spauskite „Atsisiųsti viską“ ir paleiskite `python product_fixes.py reports pasiulymai-….json` – gausite paruoštas komandas.
- `prices-report.md` faile išvardyti abejotini atvejai (tas pats produktas ar ne?) ir pakuočių dydžiai, kuriems
  prieštarauja pačios parduotuvės kaina už kg, kiekvienas su komanda jūsų sprendimui įrašyti.
- Pirmiausia patikrinkite parduotuvės puslapį, paleiskite komandą ir įkelkite (commit) `product-fixes.json`. Kitas kainų rinkimas tai pritaikys.

## Pasiūlymų dėžutė

Lankytojų pasiūlymai ir pranešimai apie produktus skaitomi adresu `?inbox` su jūsų raktu. Raktas – tai `INBOX_KEY` paslaptis
Cloudflare (Workers → septynios-dienos → Settings → Variables and secrets, tipas Secret, ne mažiau kaip 16 simbolių).

## Lankytojų statistika

Cloudflare Web Analytics (nemokama, be slapukų): Cloudflare valdymo skydelyje atidarykite **Analytics & Logs → Web Analytics**
ir pridėkite svetainę. Jei vietoj automatinio įjungimo gausite JS fragmentą, nukopijuokite jo raktą (token) į
`CF_ANALYTICS_TOKEN` netoli `site/index.html` failo pradžios.

## Kainų būklės patikros

- Svetainė rodo įspėjimą, kai kainos senesnės nei 3 dienos.
- `check_prices.py` paleidžiamas kasdienio darbo pabaigoje. Jei parduotuvėje rastų prekių skaičius, palyginti su
  praėjusia diena, sumažėja daugiau nei 30 %, paleidimas nepavyksta ir GitHub atsiunčia jums el. laišką. Rastos kainos vis tiek paskelbiamos.

## Lankytojų patiekalų nuotraukos

Lankytojai siunčia pagamintų patiekalų nuotraukas adresu support@eimantask.lt (mygtukas „Siųsti nuotrauką“ kiekviename
recepte). Kad nuotrauka atsirastų svetainėje:

1. Išsaugokite pridėtą nuotrauką, pvz., į „Downloads“ aplanką.
2. Paleiskite `py add_photo.py <receptas> <nuotraukos failas> --name "Vardas"` (`--name` praleiskite, jei siuntėjas vardo nenurodė;
   receptas gali būti jo id, pvz., `kugelis`, arba lietuviškas pavadinimas). Skriptas pasuka nuotrauką tiesiai,
   ją sumažina, pašalina paslėptus duomenis (telefono modelį, GPS vietą) ir iš naujo sukuria receptų puslapius.
3. Paskelbkite: `git add -A`, `git commit -m "Dish photo"`, `git push`.

Tada nuotrauka atsiranda skiltyje „Taip pagamino lankytojai“ recepto puslapyje ir programėlėje.
`py add_photo.py --list` jas išvardija; `py add_photo.py --remove kugelis-a1b2c3` (pavadinimas, kurį rodo `--list`) nuotrauką pašalina (darykite tai,
kai kas nors paprašo). Vieną kartą reikia įdiegti Pillow: `py -m pip install pillow`.
