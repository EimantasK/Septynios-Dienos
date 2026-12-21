**Lietuvių** | [English](#english)

# Kaip prisidėti

Ačiū, kad norite padėti! Dažniausiai padeda šie dalykai:

- **Recepto idėja.** Planuotojo apačioje spauskite „Pasiūlyti receptą“ arba atidarykite [naują pranešimą](../../issues/new/choose) („Recepto idėja“). Parašykite produktus su kiekiais vienai porcijai ir trumpus žingsnius.
- **Neteisingai susieta prekė ar kaina.** Puslapyje [/produktai](https://7dienos.eimantask.com/produktai) prie eilutės spauskite **Klaida?** – pranešimas ateis tiesiai į svetainės dėžutę. Arba atidarykite pranešimą „Neteisinga kaina ar prekė“.
- **Vertimo ar teksto pataisymas.** Planuotojo apačioje – „Pasiūlyti vertimą“.
- **Kodas.** Siųskite pull request. Prieš tai paleiskite patikras (žr. žemiau). Viską rašykite paprastai: be naujų bibliotekų ir be surinkimo žingsnio, svetainė veikia tokia, kokia yra.
- **Pirmas kartas?** Pasirinkite pranešimą su žyma [good first issue](../../issues?q=is%3Aopen+label%3A%22good+first+issue%22).

## Receptas kode

Receptai yra dviejuose failuose: `site/planner-data.js` (produktai ir jų kiekiai 1 porcijai, laikas, sudėtingumas,
įranga, valgymai) ir `site/recipe-texts.js` (žingsniai ir patarimas lietuviškai ir angliškai, po tiek pat žingsnių).
Patogiausia juos keisti per `tools/recipes.py` (žr. failo pradžią). `node tools/check-recipes.mjs` patikrina, ar visi
produktai yra, ar žingsnių po lygiai, ar laukai teisingi. Po to `python build_pages.py` sukuria recepto puslapius.

Bendraujant laikomės [elgesio taisyklių](CODE_OF_CONDUCT.md).

Saugumo problemas praneškite ne viešai, o el. paštu support@eimantask.lt (žr. `/.well-known/security.txt`).

## Patikros prieš siunčiant

    python test_prices.py            # kainų taisyklės
    node tools/check-recipes.mjs     # receptų duomenys (taip pat paleidžia check-site.mjs)
    node tools/check-site.mjs        # svetainės failai
    node tools/worker-test.mjs       # Cloudflare worker
    node tools/browser-check.mjs     # tikroje naršyklėje (reikia Chrome arba Edge)

Tas pačias patikras GitHub paleidžia kiekvienam pakeitimui.

---

<a id="english"></a>
[Lietuvių](#kaip-prisidėti) | **English**

# Contributing

Thank you for helping! These help the most:

- **A recipe idea.** Use "Suggest a recipe" at the bottom of the planner, or open a [new issue](../../issues/new/choose) ("Recipe idea"). Give the ingredients with amounts for one portion and short steps.
- **A wrong product match or price.** On [/produktai](https://7dienos.eimantask.com/produktai), press **Klaida?** on the row: the report goes straight to the site's inbox. Or open a "Wrong price or product" issue.
- **A translation or wording fix.** "Suggest a translation" at the bottom of the planner.
- **Code.** Send a pull request, after running the checks above. Keep it plain: no new libraries and no build step, the site runs as it is.
- **First time?** Pick an issue labelled [good first issue](../../issues?q=is%3Aopen+label%3A%22good+first+issue%22).

## A recipe in the code

Recipes are in two files: `site/planner-data.js` (ingredients and amounts for one portion, time, difficulty, equipment,
meals) and `site/recipe-texts.js` (steps and tip in Lithuanian and English, the same number of steps in each).
`tools/recipes.py` reads and writes both (see the top of the file). `node tools/check-recipes.mjs` checks that every
ingredient exists, the steps match one to one and the fields are valid. Then `python build_pages.py` makes its pages.

Please follow the [code of conduct](CODE_OF_CONDUCT.md).

Report security problems privately to support@eimantask.lt, not in an issue (see `/.well-known/security.txt`).

By contributing you agree that your code is licensed under the MIT licence and your recipes and texts under CC BY-NC 4.0 (see [LICENSE-CONTENT.md](LICENSE-CONTENT.md)).
