[English](README.md) | **Lietuvių**

# Septynios Dienos

Taupus savaitės valgiaraščio planuoklis Lietuvos prekybos tinklams (Maxima, Rimi, IKI, Lidl, Norfa)
su tikromis parduotuvių kainomis, tikrinamomis kasdien. Svetainė: https://7dienos.eimantask.com ir
https://septynios-dienos.eimantask.com (bei tie patys pavadinimai eimantask.lt domene).

[Planai](ROADMAP.lt.md) · [Kaip prisidėti](CONTRIBUTING.md) · Licencija: kodas [MIT](LICENSE), receptai ir tekstai [CC BY-NC 4.0](LICENSE-CONTENT.md)

## Kas kur

| Kelias | Kas tai |
|---|---|
| `site/` | Svetainė, kurią Cloudflare pateikia tokią, kokia yra (be surinkimo žingsnio) |
| `worker.js` | Cloudflare Worker prieš svetainę: nukreipia http:// ir antrąjį domeną į https://7dienos.eimantask.com, prideda saugumo antraštes ir podėlį (skriptai gauna `?v=<maiša>` ir laikomi metus); saugo bendrinamus pirkinių sąrašus (`/api/list`), pasiūlymų dėžutę su pranešimais (`/api/feedback`) ir lankomumo skaitiklius (`/api/hit`, `/api/stats`); jo laikmačiai GitHub'e paleidžia kainų rinkimą (reikia `GH_TOKEN` paslapties; `/api/timer` rodo paskutinius paleidimus) |
| `site/index.html` | Planuoklio puslapis: išdėstymas, stiliai ir DUK |
| `site/app-core.js`, `app-plan.js`, `app-pages.js`, `app.js` | Planuoklio kodas ir visi ekrano tekstai (anglų + lietuvių k.), keturi paprasti skriptai, įkeliami šia tvarka; `app.js` paleidžia programėlę |
| `site/features.js` | Papildomos planuoklio funkcijos (šaldiklis, pakaitalai, bendras sąrašas, skyriai, kasos sumos, savininko dėžutė ir statistika …), įkeliamos prieš programėlės failus |
| `site/planner-data.js` | Produktai (su paieškos parduotuvėse žodžiais ir alergenais), receptai, Kalėdų ir Naujųjų metų meniu |
| `site/recipe-texts.js` | Kiekvieno recepto žingsniai ir patarimas abiem kalbomis; įkeliami tik atidarius receptą. Abu failus keiskite per `tools/recipes.py` |
| `site/prices.js` | Šiandienos kainos, jas įrašo kainų rinktuvas – ranka neredaguoti |
| `site/icons.js`, `site/qr.js` | SVG piktogramų rinkinys ir QR kodo generatorius |
| `site/receptai/`, `site/en/recipes/`, `site/sitemap.xml` | Po puslapį kiekvienam receptui lietuviškai ir angliškai paieškos sistemoms, šventių puslapiai (`kucios`, `naujieji-metai` ir kt.) – juos sukuria `build_pages.py`, ranka neredaguoti |
| `site/apie.html`, `site/pigus-maistas.html`, `site/og-pigus.png` | Puslapis „Apie“ ir pigaus maisto puslapis su šios savaitės pigiausiu meniu bei jo paveikslėliu dalijimuisi – juos sukuria `build_pages.py` |
| `site/security.txt` | Kaip pranešti apie saugumo problemą; pasiekiamas adresu `/.well-known/security.txt` (kasmet atnaujinkite `Expires` datą) |
| `build_pages.py` | Sukuria receptų ir kitus statinius puslapius bei svetainės žemėlapį (paleiskite pakeitę receptus; kasdienis darbas jį paleidžia ir pats) |
| `scrape_prices.py` | Kainų rinktuvas (tik standartinė Python biblioteka): tvarko duomenų bazę, parenka planuoklio produktus |
| `shops.py` | Skaito viešus parduotuvių puslapius (visus sąrašus; IKI – po vieną produkto puslapį, paeiliui) |
| `offers.py` | Akcijos „keli už mažiau“ ir tai, kiek nuskaičiuos kasoje |
| `match_products.py` | Randa tą patį produktą skirtingose parduotuvėse (prekės ženklas + dydis + skonis; dydžiai tikrinami pagal parduotuvės €/kg) |
| `product_fixes.py`, `product-fixes.json` | Jūsų sprendimai dėl `/produktai` eilučių: tas pats / ne tas pats produktas, neteisingas dydis, nerodyti (kiekvienas saugomas su produktų kopija kaip testo atvejis) |
| `catalogue.py`, `site/katalogas/` | Visi produktai `/produktai` puslapiui |
| `test_prices.py` | Kainų taisyklių testai; paleidžiami prieš kiekvieną kainų rinkimą |
| `tools/check-site.mjs` | Tikrina svetainės failus (skriptai, puslapiai ir jų failai, tekstai, žemėlapis, security.txt); paleidžiamas po kiekvieno įkėlimo ir prieš kiekvieną Cloudflare diegimą |
| `tools/check-recipes.mjs` | Tikrina receptų duomenis (produktai yra, žingsniai abiem kalbomis, laukai teisingi); jį paleidžia ir `tools/check-site.mjs` |
| `tools/recipes.py`, `tools/recipe_review.py` | Receptų duomenų skaitymas ir rašymas; naujų receptų puslapis spausdinti kalbos redaktoriui |
| `tools/screenshots.mjs` | Programėlės paveikslėliai jos diegimo langui (`site/screenshots/`) |
| `tools/worker-test.mjs` | Worker'io testai (paprastas Node) |
| `tools/browser-check.mjs` | Testai tikroje naršyklėje: planas, žmonės, apsipirkimo režimas, bendras sąrašas, teksto dydis, telefono plotis, spausdinimas, statiniai puslapiai ir prieinamumas |
| `types/`, `jsconfig.json` | Duomenų tipai redaktoriams; failai, prasidedantys `// @ts-check`, tikrinami pagal tipus |
| `prices-report.md` | Visi kiekvienos parduotuvės atitikmenys, tie, kuriuos verta patikrinti, ir kaip atsakinėjo parduotuvių svetainės |
| `price_log.py`, `price-log.json` | Kainų rinkimo žurnalas: po įrašą kiekvienam kainų rinkimui (kada, kas paleido, kiek perskaityta iš kiekvienos parduotuvės, kuris žingsnis nepavyko), rodomas `/kainu-rinkimas` ir `/en/price-log` – jį rašo kainų rinktuvas ir kasdienis darbas |
| `.github/workflows/scrape.yml` | Kasryt paleidžia kainų rinktuvą (pirmadieniais ir ketvirtadieniais – dar trumpą IKI + Lidl rinkimą) ir paskelbia kainas |
| `.github/workflows/checks.yml` | Paleidžia visus testus po kiekvieno įkėlimo ir kas savaitę |
| `.github/workflows/uptime.yml` | Kas 3 valandas tikrina, ar svetainė veikia ir ar jos kainos šviežios |
| `corrections.json` | (nebūtina) Jūsų patvirtinti ar atmesti atitikmenys – atsisiunčiama iš programėlės adresu `?admin` |

Kainų duomenų bazė su kiekvieno produkto naujausia istorija (`price-db.json`) laikoma atskiros privačios saugyklos
`data` šakoje (kintamasis `DATA_REPO`; žr. „Kainų duomenų privatumas“), o senesnė istorija – ten pat, aplanke
`price-archive/` (po failą kiekvienam mėnesiui). Be `DATA_REPO` privati saugykla ją laiko savo `data` šakoje.

## Nustatymai `site/app-core.js` failo pradžioje

- `SUPPORT_URL` – paramos nuoroda (Ko-fi ir pan.); tuščia paslepia mygtuką
- `FEEDBACK_EMAIL` / `FEEDBACK_GITHUB` – kur siunčiami vertimų ir receptų pasiūlymai
- `CF_ANALYTICS_TOKEN` – nebūtina Cloudflare Web Analytics, be pačios svetainės skaitiklių (žr. „Lankytojų statistika“)

## Paleidimas savo kompiuteryje

    git fetch https://github.com/EimantasK/Septynios-Dienos-PriceData.git data && git show FETCH_HEAD:price-db.json > price-db.json   # naujausia duomenų bazė (privati: reikia prieigos)
    python -m http.server 8765 -d site      # tada atidarykite http://localhost:8765
    python scrape_prices.py --offline       # iš naujo susieti produktus pakeitus paieškos žodžius (akimirksniu)
    python scrape_prices.py                 # pilnas kainų rinkimas (~60 min.; visi parduotuvių produktai)

## Patikros, kol niekas dar nepaskelbta

    python test_prices.py            # kainų taisyklės
    node tools/check-recipes.mjs     # receptų duomenys (jį paleidžia ir check-site.mjs)
    node tools/check-site.mjs        # svetainės failai
    node tools/worker-test.mjs       # worker'is
    node tools/browser-check.mjs     # Chrome ar Edge naršyklėje (npm install --no-save axe-core prideda pilną prieinamumo patikrą)

GitHub jas visas paleidžia po kiekvieno įkėlimo (`.github/workflows/checks.yml`). Cloudflare prieš kiekvieną diegimą
paleidžia `tools/check-site.mjs` (`build` faile `wrangler.jsonc`): jei patikra nepavyksta, diegimas sustoja, o svetainėje lieka paskutinė gera versija.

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
  Jei aplanke yra `price-db.json`, komanda dar išsaugo produktus kaip testo atvejį, kad vėlesnis susiejimo pakeitimas
  negalėtų nepastebimai panaikinti jūsų sprendimo (`test_prices.py` juos patikrina).
- Eilutės, kurių produktai tik panašūs (tas pats prekės ženklas ir dydis, bet pavadinimai skiriasi labiau nei dėl santrumpų),
  puslapyje pažymimos „Panaši prekė“.

## Pasiūlymų dėžutė

Lankytojų pasiūlymai ir pranešimai apie produktus skaitomi adresu `?inbox` su jūsų raktu. Raktas – tai `INBOX_KEY` paslaptis
Cloudflare (Workers → septynios-dienos → Settings → Variables and secrets, tipas Secret, ne mažiau kaip 16 simbolių).
Dėžutėje mygtukas **Pranešti apie naujus pasiūlymus** įjungia pranešimus tame telefone ar kompiuteryje (ne dažniau kaip kas
3 valandas; iPhone telefone pirma pridėkite svetainę prie pradžios ekrano). Pirmadieniais tie patys pranešimai atneša praėjusios
savaitės suvestinę: apsilankymai, planai (su skanėstais), sąrašai parduotuvėje, kasos atsakymai ir nauji pasiūlymai.

## Lankytojų statistika

Svetainė pati skaičiuoja apsilankymus be slapukų ir nesaugodama adresų: tik dienos sumas – puslapių peržiūras, iš kur ateina
lankytojai (paieška, socialiniai tinklai, kitos svetainės), telefonas ar kompiuteris, naršyklės kalba ir kelis programėlės
veiksmus (sudarytas planas, su skanėstais ar gaminant du kartus per savaitę, apsipirkimo režimas, pasidalinta, atspausdinta,
įvesta kasos suma). Atidarykite `?inbox` → **Statistika**. Pagrindinis rodiklis – kiek planų pasiekia parduotuvę (atidarytas
apsipirkimo režimas); **Kvitai pagal parduotuves** rodo, kurioje parduotuvėje sumokėta mažiau, maždaug tiek pat ar daugiau nei
planuota, taigi kurios kainas taisyti pirmiausia. Lankytojai, kurių naršyklė siunčia
„Do Not Track“ ar „Global Privacy Control“, programėlės veiksmuose neskaičiuojami. Nebūtina: Cloudflare Web Analytics su raktu `CF_ANALYTICS_TOKEN`.

## Kainų būklės patikros

- Svetainė rodo įspėjimą, kai kainos senesnės nei 3 dienos.
- `check_prices.py` paleidžiamas kasdienio darbo pabaigoje. Jei parduotuvėje rastų prekių skaičius, palyginti su
  praėjusia diena, sumažėja daugiau nei 30 %, paleidimas nepavyksta ir GitHub atsiunčia jums el. laišką. Rastos kainos vis tiek paskelbiamos.
- Veikimo patikra nepavyksta ir GitHub atsiunčia el. laišką, kai svetainės kainos senesnės nei 2 dienos, ir kai
  Cloudflare laikmatis negalėjo paleisti kainų rinkimo (`/api/timer`), pavyzdžiui, pasibaigus `GH_TOKEN` galiojimui.

## Kainų rinkimas ir jo raktai

Kainas palaiko du raktai. Abu – „fine-grained“ GitHub raktai (GitHub → Settings → Developer settings → Fine-grained
tokens) su galiojimo pabaiga: abi datas įsirašykite į kalendorių ir naują raktą susikurkite likus savaitei.

- **`GH_TOKEN`** (Cloudflare: Workers → septynios-dienos → Settings → Variables and secrets, tipas Secret): leidžia
  Cloudflare laikmačiui paleisti kainų rinkimą. Prieiga: tik ši saugykla; teisė **Actions: Read and write**.
  Pasibaigus galiojimui, GitHub atsarginis laikmatis vis tiek paleidžia kasdienį rinkimą, bet keliomis valandomis vėliau,
  o pirmadienio ir ketvirtadienio trumpieji rinkimai sustoja; apie tai praneša veikimo patikra.
- **`DATA_TOKEN`** (GitHub: ši saugykla → Settings → Secrets and variables → Actions): leidžia kainų rinkimui skaityti ir
  rašyti privačią kainų duomenų bazę. Prieiga: tik `DATA_REPO` saugykla; teisė **Contents: Read and write**.
  Pasibaigus galiojimui, kainų rinkimas sustoja su klaida (GitHub atsiunčia el. laišką).
- `prices-report.md` rodo, kaip atsakinėjo kiekvienos parduotuvės svetainė (užklausos, pakartojimai, neperskaityti puslapiai, atsakymo laikas).
- Kiekvienas rinkimas matyti [`/kainu-rinkimas`](https://7dienos.eimantask.com/kainu-rinkimas) (angliškai `/en/price-log`;
  duomenys – `price-log.json`): kada vyko, kas paleido (Cloudflare laikmatis, atsarginis GitHub laikmatis ar rankiniu būdu),
  kiek produktų perskaityta kiekvienoje parduotuvėje, nauji produktai, kainų pokyčiai, užklausos ir kuris žingsnis nepavyko.
  Rinkimai iki 2026 m. gruodžio 23 d. imtinai atkurti iš paskelbtų kainų failų ir GitHub rinkimų sąrašo, todėl kai kurių skaičių juose nėra.

## Kainų duomenų privatumas

Surinktos kainos ir jų istorija laikomos ne šioje viešoje saugykloje, o privačioje. Kaip tai nustatyti
(pvz., savo kopijoje):

1. Sukurkite privačią saugyklą, pvz., `septynios-dienos-data` (tuščią).
2. Sukurkite GitHub „fine-grained“ raktą su teise **Contents: Read and write** tik tai saugyklai.
3. Šioje saugykloje: Settings → Secrets and variables → Actions → pridėkite paslaptį `DATA_TOKEN` (raktą) ir
   kintamąjį `DATA_REPO` (pvz., `EimantasK/septynios-dienos-data`).
4. Kitas kainų rinkimas nukopijuos duomenis ten ir toliau jais naudosis. Patikrinkite, kad privačioje saugykloje atsirado `data` šaka,
   tada ištrinkite šios saugyklos `data` šaką: `git push origin --delete data`. (Arba nukopijuokite patys:
   `git push https://github.com/<DATA_REPO>.git origin/data:refs/heads/data`.)
5. Savo kompiuteryje duomenų bazę nuskaitykite taip: `git fetch https://github.com/<DATA_REPO>.git data && git show FETCH_HEAD:price-db.json > price-db.json`.

Kainų rinkimas sustoja su klaida, užuot ant išsaugotos duomenų bazės pradėjęs tuščią, kai `DATA_REPO` nustatytas, bet jo
nepavyksta nuskaityti (pvz., baigėsi rakto galiojimas), ir kai saugykla vieša, o `DATA_REPO` nenustatytas.

## Kai Cloudflare ar GitHub neveikia

- **Neveikia Cloudflare:** svetainė nepasiekiama, bet anksčiau ją atidarę lankytojai ja naudojasi be ryšio (paskutinės
  atsisiųstos kainos). Veikimo patikra veikia GitHub laikmačiu ir atsiunčia jums el. laišką.
- **Neveikia ar vėluoja GitHub:** lankytojams niekas nesikeičia, tiesiog neatnaujinamos kainos. Cloudflare laikmatis paleis
  kainų rinkimą, kai GitHub vėl atsakys; galite jį paleisti ir ranka (Actions → Daily prices → Run workflow).
- **Parduotuvė pakeičia svetainę:** `check_prices.py` sustabdo kasdienį darbą ir atsiunčia el. laišką; kitų parduotuvių kainos vis tiek paskelbiamos.

## Saugumas

- Apie problemas rašykite support@eimantask.lt (`/.well-known/security.txt`); kasmet atnaujinkite jo `Expires` datą (svetainės patikra įspėja prieš 45 dienas).
- Paslaptys laikomos tik Cloudflare (`GH_TOKEN`, `INBOX_KEY`) ir GitHub (`DATA_TOKEN`), niekada kode.
- Ką saugo worker'is (pasiūlymai, bendrinami sąrašai, lankomumo skaitikliai), laikoma ES: jo Durable Objects kuriami
  jurisdikcijoje `eu`. Anksčiau sukurtieji perkopijuoti pirmą kartą panaudojus ir ištuštinti (`adopt()` faile `worker.js`).
- Saugyklą padarius viešą: įjunkite **Secret scanning** ir **Push protection** (Settings → Code security), o Cloudflare
  patikrinkite, kad Workers Builds nediegtų „pull request'ų“ iš kopijų (forks) (Settings → Builds → Branch control).
- GitHub Actions prisegti prie konkrečių versijų; Dependabot kas mėnesį pasiūlo atnaujinimus.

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
