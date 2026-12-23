// Septynios Dienos planner, part 1 of 4 (app-core.js): site settings, the interface texts in English and Lithuanian,
// the data, prices, costing, nutrition, seasons and the plan generator.
// index.html loads, in this order: features.js, app-core.js, app-plan.js, app-pages.js, app.js. They are plain scripts
// sharing one global scope (no build step); app.js starts the app at its end, once everything is declared.
// Fallbacks if a data file failed to load (replaces the old inline onerror handlers, so the page can run without inline scripts):
if(typeof window.PLANNER_DATA==='undefined') window.PLANNER_DATA=null;
if(typeof window.SCRAPED_PRICES==='undefined') window.SCRAPED_PRICES=null;
if(typeof window.PHOTOS==='undefined') window.PHOTOS={};
if(typeof window.ICONS==='undefined'){ window.ICONS={}; window.MEAL_TONE={}; }
if(!window.PLANNER_DATA){document.body.innerHTML='<p style="padding:40px;font:16px system-ui">planner-data.js is missing. Keep it in the same folder as this page. / Trūksta failo planner-data.js – laikykite jį tame pačiame aplanke.</p>';throw new Error('no data');}
function $(s){return document.querySelector(s);}

/* ================= site settings: edit these before publishing ================= */
// Donation link (Ko-fi, Buy Me a Coffee, PayPal.me…). Leave empty to hide the button.
const SUPPORT_URL = 'https://ko-fi.com/D7W62C51I3';            // e.g. 'https://ko-fi.com/yourname'
// Where "Suggest a better translation" and "Suggest a recipe" go. Set one or both;
// with neither set, visitors get the text to copy.
const FEEDBACK_GITHUB = 'EimantasK/Septynios-Dienos';   // owner/repository – opens a new GitHub issue; '' hides it
const FEEDBACK_EMAIL = 'support@eimantask.lt';
// Cloudflare Web Analytics token (cookie-free). Not needed if you switch analytics on in the Cloudflare
// dashboard for the domain – then leave it empty.
const CF_ANALYTICS_TOKEN = '';       // token from Cloudflare → Web Analytics → Add site (JS snippet)

/* ================= language ================= */
// Modes: 'en', 'lt', 'en-lt' (English first, Lithuanian second), 'lt-en'.
let LANG = localStorage.getItem('sd_lang') || ((navigator.languages||[navigator.language||'']).some(l=>/^lt\b/i.test(l))?'lt':'en');
{ const q=new URLSearchParams(location.search).get('lang'); if(q==='lt'||q==='en'){ LANG=q; localStorage.setItem('sd_lang',q); } }   // links from the English pages: ?lang=en
// Text size for easier reading: normal, larger, largest (the whole page scales, like the browser's zoom)
let TSIZE=Math.min(2,Math.max(0,Math.round(+localStorage.getItem('sd_text')||0)));
function applyTextSize(){ document.documentElement.classList.remove('ts1','ts2'); if(TSIZE) document.documentElement.classList.add('ts'+TSIZE); }
applyTextSize();
const PI = ()=>LANG.startsWith('lt')?1:0;            // index of the primary language
const MIXED = ()=>LANG.includes('-');
const TXT = {
 tagline:['Budget meal planner for Lithuanian grocery stores','Biudžetinis mitybos planuotojas Lietuvos parduotuvėms'],
 langMixed:['Mixed','Mišri'], langFlipTitle:['Swap which language comes first','Sukeisti, kuri kalba rodoma pirmoji'],
 primary:['first: {0}','pirmoji: {0}'],
 tabPlan:['Meal plan','Mitybos planas'], tabRecipes:['Recipes','Receptai'], tabPrices:['Prices','Kainos'],
 secShops:['Shops','Parduotuvės'], storesLbl:['Stores you can shop at','Parduotuvės, kuriose galite apsipirkti'],
 modeLbl:['Shopping mode','Apsipirkimo būdas'], modeMulti:['Cheapest item across selected stores','Pigiausia prekė iš pasirinktų parduotuvių'],
 modeSingle:['One store only (picks the cheapest)','Tik viena parduotuvė (parenkama pigiausia)'],
 cardsLbl:['Loyalty cards you have (uses card prices)','Turimos lojalumo kortelės (naudojamos kortelės kainos)'],
 secPlan:['Plan','Planas'], budgetLbl:['Budget (€)','Biudžetas (€)'], daysLbl:['Days','Dienos'], adultsLbl:['Adults','Suaugusieji'], kidsLbl:['Kids','Vaikai'],
 kidsHint:['Kids get about 60% of an adult portion.','Vaikams skaičiuojama apie 60 % suaugusiojo porcijos.'], mealsLbl:['Meals','Valgymai'], treatHint:['Treat: a dessert, sweets or crisps.','Skanėstas – desertas, saldumynai ar traškučiai.'],
 secStyle:['Cooking style','Gaminimo būdas'], maxTimeLbl:['Max cooking time','Ilgiausias gaminimo laikas'], diffLbl:['Difficulty','Sudėtingumas'],
 any:['Any','Bet koks'], hour1:['1 hour','1 valanda'], easyMed:['Easy & medium','Lengvi ir vidutiniai'], easyOnly:['Easy only','Tik lengvi'],
 weightLbl:['Main meals can be','Pagrindiniai patiekalai gali būti'],
 secDiet:['Diet & allergies','Mityba ir alergijos'], restrictLbl:['Food restrictions','Mitybos apribojimai'],
 allergyLbl:['Allergies (recipes with these are left out)','Alergijos (receptai su šiais produktais nenaudojami)'],
 secEq:['Kitchen equipment','Virtuvės įranga'], eqHint:["Recipes that need something you don't have are left out.",'Receptai, kuriems reikia neturimos įrangos, nenaudojami.'],
 secDislike:['Dislikes','Nemėgstami produktai'], dislikeHint:["Tap ingredients you don't eat. Recipes with them are left out.",'Pažymėkite produktus, kurių nevalgote. Receptai su jais nenaudojami.'],
 filterIng:['Filter ingredients…','Ieškoti produktų…'],
 secHave:['Already in my kitchen','Jau turiu namuose'],
 haveHint:["Tap what you already have enough of. It costs €0 and isn't added to the shopping list (salt, pepper, oil, sugar and spices are always assumed).",'Pažymėkite, ko jau turite pakankamai. Tai kainuoja 0 € ir neįtraukiama į pirkinių sąrašą (druska, pipirai, aliejus, cukrus ir prieskoniai visada laikomi turimais).'],
 generate:['Generate meal plan','Sudaryti mitybos planą'],
 startHint:['Pick your stores, set a budget and press <b>Generate meal plan</b>.','Pasirinkite parduotuves, nustatykite biudžetą ir spauskite <b>Sudaryti mitybos planą</b>.'],
 none:['none','nėra'], anyStyle:['any','bet koks'], ofN:['{0} of {1}','{0} iš {1}'], nItems:['{0:item|items}','{0:produktas|produktai|produktų}'],
 easy:['easy','lengvi'], easyMedS:['easy–medium','lengvi–vidutiniai'], noX:['no {0}','be: {0}'],
 fitPools:['Recipes that fit: {0}','Tinkami receptai: {0}'], pickMeal:['Pick at least one meal.','Pasirinkite bent vieną valgymą.'],
 errStore:['Select at least one store.','Pasirinkite bent vieną parduotuvę.'],
 errSlot:['Pick at least one meal: breakfast, lunch, dinner or snack.','Pasirinkite bent vieną valgymą: pusryčius, pietus, vakarienę ar užkandį.'],
 errPeople:['Add at least one adult or kid.','Pridėkite bent vieną suaugusįjį ar vaiką.'],
 errEmpty:["No {0} recipes fit your settings.<br>Try allowing more kitchen equipment, a longer cooking time, or fewer restrictions.",'Pagal jūsų nustatymus netinka nė vienas receptas: {0}.<br>Leiskite daugiau virtuvės įrangos, ilgesnį gaminimo laiką arba sumažinkite apribojimų.'],
 or:[' or ',' ar '],
 stTotal:['Paid at the till','Mokėsite kasoje'], stTillSub:['for whole packs, with offers','už visas pakuotes, su akcijomis'], stUsed:['Used in the recipes','Sunaudosite receptams'], stUsedSub:['{0} stays in opened packs','{0} liks pakuotėse kitiems kartams'], stUsedBar:['{0} of the till total is eaten this week','{0} kasos sumos suvalgoma šią savaitę'], stPerDaySub:['based on the till total','pagal kasos sumą'], costUsed:['Cost of the food this meal uses (a share of the packs, per adult portion)','Šiam patiekalui sunaudotų produktų kaina (dalis pakuočių, suaugusiojo porcijai)'], stOver:['Over budget','Viršytas biudžetas'], stLeft:['Left in budget','Liko biudžeto'],
 stPerDay:['Per person / day','Asmeniui per dieną'], stSave:['Offers save you','Akcijos sutaupo'],
 overMsg:['<b>No plan fits {0}.</b> This is the cheapest plan found. Raise the budget, plan fewer days or meals, mark what you already have, or loosen the filters.','<b>Neradome plano už {0}.</b> Tai pigiausias rastas planas. Padidinkite biudžetą, planuokite mažiau dienų ar valgymų, pažymėkite, ką jau turite, arba sušvelninkite filtrus.'],
 singleMsg:['Cheapest single store for this plan: <b>{0}</b>.','Pigiausia viena parduotuvė šiam planui: <b>{0}</b>.'],
 planFor:['Meal plan · {0}','Mitybos planas · {0}'], newPlan:['↻ New plan','↻ Naujas planas'], print:['Print','Spausdinti'],
 planHint:['Click a meal for the recipe, or to swap it. The price beside a meal is the food it uses (per adult portion); at the till you pay for whole packs.','Spustelėkite patiekalą – pamatysite receptą arba galėsite jį pakeisti. Kaina prie patiekalo – jam sunaudotų produktų dalis (suaugusiojo porcijai); kasoje mokate už visas pakuotes.'],
 dayN:['Day {0}','{0} diena'],
 shopList:['Shopping list','Pirkinių sąrašas'], fromKitchen:['From your kitchen','Iš jūsų virtuvės'],
 checkHave:['Check you have at least {0}','Patikrinkite, ar turite bent {0}'],
 shopNote:['Amounts are rounded up to whole packs. Salt, pepper, oil, sugar and spices are assumed to be at home.','Kiekiai suapvalinti iki pilnų pakuočių. Laikoma, kad druskos, pipirų, aliejaus, cukraus ir prieskonių turite namuose.'],
 corrBar:["You've checked <b>{0}</b> product match(es). So the scraper learns from them, {1}, save it next to <code>scrape_prices.py</code> and run <code>python scrape_prices.py --offline</code>.",'Patikrinote <b>{0}</b> prekių atitikmenis. Kad skreperis iš jų pasimokytų, {1}, išsaugokite jį šalia <code>scrape_prices.py</code> ir paleiskite <code>python scrape_prices.py --offline</code>.'],
 dlCorr:['download corrections.json','atsisiųskite corrections.json'],
 leftOver:['~{0} left over','~{0} liks'], offerTag:['−{0}% offer','−{0} % akcija'], cardPrice:['{0} price','{0} kaina'],
 withCard:['{0} with {1}','{0} su {1}'], cardTip:['Turn on this card under Shops to use it','Įjunkite šią kortelę skiltyje „Parduotuvės“'],
 confirmed:['✓ You confirmed:','✓ Patvirtinote:'], pleaseCheck:['⚠ <b>Please check</b> ({0}):','⚠ <b>Patikrinkite</b> ({0}):'], found:['Found:','Rasta:'],
 isThis:['is this <b>{0}</b>?','ar tai <b>{0}</b>?'], yes:['Yes','Taip'], noOther:['No, choose another','Ne, pasirinkti kitą'],
 pickTitle:['{0} at {1}','{0} – {1}'], pickSub:['Products the price check found, most likely match first. Pick the one you would buy.','Kainų tikrinimo rasti produktai, labiausiai tikėtinas pirmas. Pasirinkite tą, kurį pirktumėte.'],
 pickUse:['Use this','Rinktis'], pickChoose:['Choose a product','Pasirinkti produktą'], pickOther:['other product','kitas produktas'],
 pickShop:['Shop:','Parduotuvė:'], pickNoneHere:['The price check found nothing for this at {0}.','Kainų tikrinimas parduotuvėje {0} šiam produktui nieko nerado.'],
 pinnedAt:['📌 You buy this at {0}.','📌 Šį produktą perkate parduotuvėje {0}.'], unpin:['Let the planner pick the cheapest shop','Leisti planuotojui rinktis pigiausią parduotuvę'],
 pinTag:['📌 your shop','📌 jūsų parduotuvė'], pinOff:['{0} is not among your shops, so the planner picks the cheapest.','Parduotuvės {0} nėra tarp jūsų pasirinktų, todėl planuotojas renkasi pigiausią.'], pickUsing:['In use','Naudojamas'], pickNone:['None of these: use an estimate','Nė vienas: naudoti apytikslę kainą'],
 pickRejected:['you said no','atmetėte'], pickYours:['your choice','jūsų pasirinkimas'], pickSure:['good match','geras atitikmuo'], pickCheck:['check','patikrinkite'],
 pickLoose:['priced by weight','kaina pagal svorį'], pickPerKg:['{0}/kg','{0}/kg'], pickPerL:['{0}/l','{0}/l'], pickPerPc:['{0}/pcs','{0}/vnt.'],
 pickMissing:['Not in the list? Prices for this ingredient come only from what the daily check found.','Nėra sąraše? Šio produkto kainos imamos tik iš to, ką rado kasdienis tikrinimas.'], uncertain:['uncertain match','neaiškus atitikmuo'],
 estAt:['Estimated price — not found at {0} online.','Apytikslė kaina – {0} internete nerasta.'], ownPrice:['Your own price.','Jūsų įvesta kaina.'],
 recipe:['Recipe','Receptas'], swap:['Swap meal','Pakeisti patiekalą'], hideRecipe:['Hide this recipe','Slėpti šį receptą'],
 hideTitle:['Never use this recipe again and swap in the cheapest other one','Daugiau nenaudoti šio recepto ir pakeisti pigiausiu kitu'],
 close:['Close','Uždaryti'], perPortion:['~{0} per adult portion (food used)','~{0} suaugusiojo porcijai (sunaudoti produktai)'], vegetarian:['vegetarian','vegetariškas'],
 swapHint:['Recipes that fit your settings. Change in the total if you pick one:','Jūsų nustatymus atitinkantys receptai. Kiek pasikeistų suma, jei pasirinktumėte:'],
 current:['current','dabartinis'],
 ingFor:['Ingredients for {0}','Produktai: {0}'], youHave:['(you have it)','(turite)'], saltPepper:['Salt, pepper, oil to taste','Druska, pipirai, aliejus pagal skonį'],
 equipment:['Equipment:','Įranga:'], noCooking:['No cooking needed','Gaminti nereikia'], contains:['Contains:','Sudėtyje yra:'], method:['Method','Gaminimas'],
 noTrans:['(no {0} translation)','(nėra vertimo: {0})'], langNameEn:['English','anglų k.'], langNameLt:['Lithuanian','lietuvių k.'],
 allRecipes:['All recipes','Visi receptai'], exportMine:['Export my recipes','Eksportuoti mano receptus'], importBtn:['Import','Importuoti'], addRecipe:['+ Add your own recipe','+ Pridėti savo receptą'],
 searchRec:['Search recipes or ingredients…','Ieškoti receptų ar produktų…'],
 showAll:['All recipes','Visi receptai'], showFit:['Only ones that fit my settings','Tik atitinkantys mano nustatymus'], showHidden:['Only hidden recipes','Tik paslėpti receptai'], showMine:['Only my own recipes','Tik mano receptai'],
 sortName:['Sort: name','Rikiuoti: pavadinimas'], sortTime:['Sort: quickest','Rikiuoti: greičiausi'], sortCost:['Sort: cheapest','Rikiuoti: pigiausi'],
 recHint:["Hidden recipes are never put in a meal plan. Recipes greyed out don't fit your current settings (the reason is shown).",'Paslėpti receptai niekada neįtraukiami į planą. Pilki receptai neatitinka dabartinių nustatymų (nurodyta priežastis).'],
 nHidden:['{0} hidden','paslėpta: {0}'], nYours:['{0} yours','jūsų: {0}'], yourRecipe:['your recipe','jūsų receptas'],
 hiddenNever:['Hidden: never used in plans','Paslėptas: nenaudojamas planuose'], doesntFit:["Doesn't fit: {0}",'Netinka: {0}'],
 hide:['Hide','Slėpti'], showAgain:['Show again','Rodyti vėl'], edit:['Edit','Redaguoti'], noMatch:['No recipes match.','Receptų nerasta.'],
 notUsed:['Not used in plans with your settings: {0}','Su jūsų nustatymais planuose nenaudojamas: {0}'],
 showInPlans:['Show in plans again','Vėl rodyti planuose'], copyEdit:['Copy & edit','Kopijuoti ir redaguoti'], copyTitle:['Make your own editable version','Sukurti savo redaguojamą versiją'],
 edTitleEdit:['Edit your recipe','Redaguoti savo receptą'], edTitleNew:['Add your own recipe','Pridėti savo receptą'],
 edSub:['Amounts are for <b>one adult portion</b>; the planner scales them for your household and buys whole packs. Fill in one language or both.','Kiekiai nurodomi <b>vienai suaugusiojo porcijai</b>; planuotojas juos perskaičiuoja jūsų šeimai ir perka pilnas pakuotes. Užpildykite vieną kalbą arba abi.'],
 edNameLt:['Name in Lithuanian','Pavadinimas lietuviškai'], edNameEn:['Name in English','Pavadinimas angliškai'],
 edGoodFor:['Good for','Tinka'], edTime:['Time (minutes)','Laikas (minutėmis)'], edType:['Meal type','Patiekalo tipas'],
 edEq:['Can be cooked with (any one of these; tick none for no cooking)','Galima gaminti su (bet kuriuo iš šių; nežymėkite nieko, jei gaminti nereikia)'],
 edIng:["Ingredients (salt, pepper, oil and spices don't need listing)",'Produktai (druskos, pipirų, aliejaus ir prieskonių nurodyti nereikia)'],
 chooseIng:['Choose ingredient…','Pasirinkite produktą…'], amount:['amount','kiekis'], remove:['Remove','Pašalinti'], anotherIng:['+ Another ingredient','+ Dar vienas produktas'],
 edStepsLt:['Method in Lithuanian: one step per line','Gaminimas lietuviškai: vienas žingsnis eilutėje'], edStepsEn:['Method in English: one step per line','Gaminimas angliškai: vienas žingsnis eilutėje'],
 edKeeps:['Keeps well for the next day (can be cooked twice)','Gerai išsilaiko iki kitos dienos (galima gaminti dviem dienoms)'],
 edTipLt:['Tip in Lithuanian (optional)','Patarimas lietuviškai (nebūtina)'], edTipEn:['Tip in English (optional)','Patarimas angliškai (nebūtina)'],
 delRecipe:['Delete recipe','Ištrinti receptą'], cancel:['Cancel','Atšaukti'], saveRecipe:['Save recipe','Išsaugoti receptą'],
 delConfirm:['Delete this recipe? This cannot be undone.','Ištrinti šį receptą? To atšaukti nebus galima.'],
 planUsedDeleted:['Your meal plan used the deleted recipe. Press <b>Generate meal plan</b> again.','Jūsų plane buvo ištrintas receptas. Dar kartą spauskite <b>Sudaryti mitybos planą</b>.'],
 errName:['Give the recipe a name.','Įveskite recepto pavadinimą.'], errSlots:['Choose at least one meal it is good for.','Pasirinkite bent vieną valgymą, kuriam jis tinka.'],
 errIng:['Add at least one ingredient with an amount.','Pridėkite bent vieną produktą su kiekiu.'],
 noMine:['You have no recipes of your own yet.','Dar neturite savo receptų.'], imported:['Imported {0} recipe(s).','Importuota receptų: {0}.'],
 importErr:['That file could not be read as a recipe export.','Šio failo nepavyko nuskaityti kaip receptų eksporto.'],
 mySuffixLt:[' (mano)',' (mano)'], mySuffixEn:[' (my version)',' (my version)'],
 pricesTitle:['Package prices (€)','Pakuočių kainos (€)'], resetEdits:['Reset my edits','Atstatyti mano pakeitimus'],
 resetConfirm:['Remove all prices you typed in yourself?','Pašalinti visas jūsų įvestas kainas?'],
 lgScraped:['Automatic – found on the shop’s website (↗ opens it)','Automatiškai – rasta parduotuvės svetainėje (↗ atidaro prekę)'],
 lgCheck:['Automatic, but check it is the right product','Automatiškai, bet patikrinkite, ar tai ta prekė'], lgEst:['Guess – not found online','Spėjimas – internete nerasta'], lgOwn:['Your own price (entered by you)','Jūsų įrašyta kaina'],
 item:['Item','Produktas'], pack:['Pack','Pakuotė'], tipOwn:['Your price','Jūsų kaina'], tipEst:['Estimate (not found online)','Apytikslė kaina (internete nerasta)'],
 tipShelf:['{0} — €{1} on the shelf','{0} – lentynoje {1} €'], tipCheck:[' — please check: {0}',' – patikrinkite: {0}'], cardP:['card price','kortelės kaina'], cardX:['card {0}','kortelė {0}'],
 srcNone:['Prices: estimates only. Run <code>python scrape_prices.py</code> in this folder for real prices.','Kainos: tik apytikslės. Tikroms kainoms šiame aplanke paleiskite <code>python scrape_prices.py</code>.'],
 introNone:['No scraped prices found, so all prices are rough estimates. Run <code>python scrape_prices.py</code> in this folder, then reload. You can also type the price you see in your store.','Surinktų kainų nėra, todėl visos kainos apytikslės. Šiame aplanke paleiskite <code>python scrape_prices.py</code> ir perkraukite puslapį. Taip pat galite įvesti kainą, kurią matote parduotuvėje.'],
 srcSome:['Real prices from {0}: {1}.','Tikros kainos nuo {0}: {1}.'], srcLog:['When and how much was collected →','Kada ir kiek surinkta →'], estimates:['estimates','apytikslės'],
 introSome:['Pack prices scraped on <b>{0}</b>: the cheapest matching product, scaled to the pack size shown. Norfa has no online prices and Lidl only lists products on offer, so those mostly use estimates. Physical shops, even of the same chain, may charge differently: type your shop\'s price to override it (saved in this browser).','Pakuočių kainos surinktos <b>{0}</b>: pigiausia tinkama prekė, perskaičiuota rodomam pakuotės dydžiui. Norfa kainų internete neskelbia, o Lidl rodo tik akcijines prekes, todėl joms dažniausiai naudojamos apytikslės kainos. Fizinėse parduotuvėse, net to paties tinklo, kainos gali skirtis: įveskite savo parduotuvės kainą, kad ją pakeistumėte (išsaugoma šioje naršyklėje).'],
 support:['Support this app','Paremkite projektą'],
 tabXmas:['Christmas','Kalėdos'],
 editPrices:['Edit prices','Taisyti kainas'], editDone:['Done editing','Baigti taisyti'],
 editHint:['Type your own price into any cell; the planner will use it. Your prices are kept on this device only.','Įrašykite savo kainą bet kuriame langelyje – planuotojas ją naudos. Jūsų kainos saugomos tik šiame įrenginyje.'],
 pricesReset:['Your own prices were removed','Jūsų įrašytos kainos pašalintos'],
 haveDone:['Marked as already at home: {0}','Pažymėta, kad jau turite: {0}'], unhaveDone:['Back on the shopping list: {0}','Vėl pirkinių sąraše: {0}'],
 hiddenDone:['Recipe hidden: {0}','Receptas paslėptas: {0}'], shownDone:['Recipe shown again: {0}','Receptas vėl rodomas: {0}'],
 undoKey:['Ctrl+Z','Ctrl+Z'],
 sendList:['Send list','Siųsti sąrašą'], listCopied:['Shopping list copied – paste it into any message','Pirkinių sąrašas nukopijuotas – įklijuokite į bet kurią žinutę'],
 calBtn:['Add to calendar','Į kalendorių'], calDone:['Calendar file downloaded – open it to add the meals','Kalendoriaus failas atsisiųstas – atidarykite jį, kad pridėtumėte patiekalus'],
 reportPrice:['Report a wrong price','Pranešti apie klaidingą kainą'], reportSubj:['Wrong price: {0}','Klaidinga kaina: {0}'],
 reportBody:['What looks wrong (product, price, shop)?','Kas atrodo neteisinga (prekė, kaina, parduotuvė)?'],
 installTitle:['Install Septynios Dienos','Įsidiekite Septynios Dienos'], installText:['Opens like an app and works offline in the shop.','Atsidaro kaip programėlė ir veikia parduotuvėje be interneto.'],
 installBtn:['Install','Įdiegti'],
 dLegal:['Prices are collected from the shops\' public websites once a day. In physical shops they can differ, even between shops of the same chain. Check the price on the shelf.','Kainos kartą per dieną surenkamos iš viešų parduotuvių svetainių. Fizinėse parduotuvėse jos gali skirtis, net tarp to paties tinklo parduotuvių. Tikrinkite kainą lentynoje.'],
 xPageLink:['All Kūčios dishes with prices on one page →','Visi Kūčių patiekalai su kainomis viename puslapyje →'],
 tabPlanS:['Plan','Planas'], tabRecipesS:['Recipes','Receptai'], tabPricesS:['Prices','Kainos'], tabDealsS:['Deals','Akcijos'], tabXmasS:['Christmas','Kalėdos'],
 histHow:['How are prices compared?','Kaip lyginamos kainos?'],
 histHover:['Hover over the chart to see which product each price is.','Užveskite pelę ant grafiko – matysite, kuri prekė už kiekvienos kainos.'],
 histTap:['Tap the chart to see which product each price is.','Palieskite grafiką – matysite, kuri prekė už kiekvienos kainos.'],
 undoMsg:['Plan changed','Planas pakeistas'], undoBtn:['Undo','Atšaukti'], undone:['Previous plan restored','Grąžintas ankstesnis planas'],
 smAwake:['The screen stays on while this list is open','Kol sąrašas atidarytas, ekranas neužges'],
 dAdd:['Add to list','Į sąrašą'], dAdded:['On your list','Sąraše'], addedList:['Added to your shopping list','Pridėta į pirkinių sąrašą'],
 addedNoPlan:['Added – it will appear on the shopping list of your next plan','Pridėta – atsiras kito plano pirkinių sąraše'],
 fromDeals:['added from Deals','pridėta iš akcijų'], removeX:['Remove','Pašalinti'],
 oneShopMore:['All in one shop ({0}) would cost {1} more','Viskas vienoje parduotuvėje ({0}) kainuotų {1} daugiau'],
 oneShopSame:['One shop ({0}) costs the same','Vienoje parduotuvėje ({0}) kainuotų tiek pat'],
 minorProt:['≈{0} g protein','≈{0} g baltymų'], nutDayP:['≈{0} kcal · {1} g protein','≈{0} kcal · {1} g baltymų'],
 xBudget:['Budget (€)','Biudžetas (€)'], xBudgetNone:['no limit','be ribos'], xLeft:['Left','Liko'], xOver:['Over budget','Viršyta'],
 xOverMsg:['Over your {0} budget: untick a dish or two, or switch to a cheaper one.','Viršija {0} biudžetą: atžymėkite vieną kitą patiekalą arba pasirinkite pigesnį.'],
 privacy:['No cookies or accounts. Plans and settings stay on this device; shared lists and suggestions are kept on the site’s server; visits are counted only as daily totals.','Jokių slapukų ir paskyrų. Planai ir nustatymai lieka šiame įrenginyje; bendrinami sąrašai ir pasiūlymai saugomi svetainės serveryje; apsilankymai skaičiuojami tik dienos sumomis.'],
  aboutLink:['About','Apie'], privacyLink:['Privacy','Privatumas'],
 chTitle:['Biggest price changes (30 days)','Didžiausi kainų pokyčiai (30 d.)'], chUp:['Got dearer','Pabrango'], chDown:['Got cheaper','Atpigo'],
 chNone:['Price changes will show here once a few days of prices are collected (tracking started {0}).','Pokyčiai atsiras, kai bus surinkta kelių dienų kainų (stebima nuo {0}).'],
 chFlat:['No price changes in the last 30 days.','Per 30 d. kainos nesikeitė.'],
 kuciosLink:['Kūčios dishes and prices →','Kūčių patiekalai ir kainos →'],
 cheapLink:['Cheapest week and recipes →','Pigiausia savaitė ir receptai →'],
 xKick:['Merry Christmas · Linksmų Kalėdų','Linksmų šv. Kalėdų'], xHeroTitle:['A festive table that fits your budget','Šventinis stalas pagal jūsų biudžetą'],
 xDaysTo:['{0} {1} to Christmas Eve (Kūčios)','Iki Kūčių liko {0} {1}'], xToday:['Today is Christmas Eve – Kūčios!','Šiandien Kūčios! Jaukaus vakaro'],
 xTomorrow:['Christmas Eve is tomorrow – time to shop!','Kūčios jau rytoj – metas apsipirkti!'], xXmasDay:['Merry Christmas!','Linksmų šv. Kalėdų!'],
 tabDeals:['Deals','Akcijos'],
 heroTitle:['A week of meals that fits your budget','Savaitės meniu pagal jūsų biudžetą'],
 adjust:['All settings','Visi nustatymai'], moreActions:['More actions','Daugiau veiksmų'], recShowLbl:['Which recipes to show','Kuriuos receptus rodyti'], recSortLbl:['Sort recipes','Rikiuoti receptus'],
 budgetBad:['Enter a budget of at least €1. Kept {0}.','Įveskite bent 1 € biudžetą. Palikome {0}.'],
 oneShop:['All in one shop','Viskas vienoje parduotuvėje'],
 sameBreakfastLbl:['Same breakfast every day (fewer things to buy)','Tie patys pusryčiai kasdien (mažiau skirtingų pirkinių)'],
 estStoresHint:["Norfa doesn't publish prices online and Lidl only lists its offers, so their prices are mostly estimates (≈). A real price always beats an estimate, so those shops are picked mainly for items on offer.",'Norfa kainų internete neskelbia, o Lidl rodo tik akcijas, todėl jų kainos dažniausiai apytikslės (≈). Tikra kaina visada laimi prieš apytikslę, todėl šios parduotuvės renkamos daugiausia akcijinėms prekėms.'],
 estTag:['estimate','apytikslė'], estWhyNorfa:["Norfa doesn't publish prices online, so this is an estimate.",'Norfa kainų internete neskelbia, todėl kaina apytikslė.'],
 estWhyLidl:['Lidl only lists products on offer online, so this is an estimate.','Lidl internete rodo tik akcijines prekes, todėl kaina apytikslė.'],
 estWhyOther:["Not found on the shop’s website, so this is an estimate.",'Parduotuvės svetainėje neradome, todėl kaina apytikslė.'],
 iHave:['I have this','Turiu'], iHaveTitle:["I already have this at home: don't buy it",'Jau turiu namuose – nepirkti'], buyAfterAll:['Buy it after all','Vis dėlto pirkti'],
 qrBtn:['QR code','QR kodas'], qrTitle:['Open this plan on your phone','Atidarykite planą telefone'], qrHint:["Point your phone's camera at the code. The plan opens with the same meals and shopping list.",'Nukreipkite telefono kamerą į kodą. Planas atsidarys su tais pačiais patiekalais ir pirkinių sąrašu.'],
 qrCopy:['Copy link','Kopijuoti nuorodą'], qrTooLong:['This plan is too big for a QR code. Use Share instead.','Planas per didelis QR kodui. Naudokite „Dalintis“.'],
 freshShops:['{0:shop|shops}','{0:parduotuvė|parduotuvės|parduotuvių}'], faqTitle:['Frequently asked questions','Dažni klausimai'], allRecipesLink:['All recipes →','Visi receptai →'],
 faq1q:["What is Septynios Dienos?","Kas yra Septynios Dienos?"], faq1a:["A free weekly meal planner. Enter your budget and get a 7-day menu with recipes and a shopping list based on real Maxima, Rimi, IKI and Lidl prices.","Nemokamas savaitės mitybos planuotojas. Įveskite biudžetą ir gausite 7 dienų meniu su receptais bei pirkinių sąrašu pagal tikras Maximos, Rimi, IKI ir Lidl kainas."],
 faq2q:["Where do the prices come from?","Iš kur kainos?"], faq2a:["Every day, usually early in the morning, they are collected automatically from the shops' websites (Barbora for Maxima, Rimi, IKI via LastMile, Lidl offers). Norfa doesn't publish prices online and Lidl only lists its offers, so those prices are estimates, marked with ≈. Totals are worked out as at the till: whole packs, multi-buy offers such as 2 for 1 or 3 for €1.99, and the cards you ticked.","Kasdien, paprastai anksti ryte, jos automatiškai surenkamos iš parduotuvių svetainių (Maximos – Barbora, Rimi, IKI – per LastMile, Lidl akcijos). Norfa kainų internete neskelbia, o Lidl rodo tik akcijas, todėl šios kainos yra apytikslės ir pažymėtos ≈. Suma skaičiuojama taip, kaip kasoje: už visas pakuotes, su akcijomis „2 už 1 kainą“ ar „3 už 1,99 €“ ir su jūsų pažymėtomis kortelėmis."],
 faq3q:["Do I need to sign up?","Ar reikia registruotis?"], faq3a:["No. Everything stays in your browser. You can save plans, share them with a link or move them to your phone with a QR code.","Ne. Viskas saugoma tik jūsų naršyklėje. Planus galite išsaugoti, pasidalinti nuoroda arba perkelti į telefoną QR kodu."],
 faq4q:["Is it suitable for vegetarians and people with allergies?","Ar tinka vegetarams ir alergiškiems?"], faq4a:["Yes. In the settings choose food restrictions, allergens, ingredients you don't eat and the kitchen equipment you have.","Taip. Nustatymuose pasirinkite mitybos apribojimus, alergenus, nemėgstamus produktus ir turimą virtuvės įrangą."],
 faq5q:["Does it work without internet?","Ar veikia be interneto?"], faq5a:["Yes. After the first visit it works offline, for example in the shop, and you can install it on your phone like an app.","Taip. Po pirmo apsilankymo jis veikia ir be ryšio, pavyzdžiui, parduotuvėje, o telefone jį galima įsidiegti kaip programėlę."],
 faq6q:["Can I share the shopping list?", "Ar galima dalintis pirkinių sąrašu?"], faq6a:["Yes. Tap “Shared list” in the shopping list and send the link: everyone sees the same list, ticks show up for all at once, and helpers can add items. The list is deleted 45 days after the last change, or straight away when you stop sharing.", "Taip. Pirkinių sąraše spustelėkite „Bendras sąrašas“ ir nusiųskite nuorodą: visi mato tą patį sąrašą, pažymėti pirkiniai iškart matomi visiems, o padėjėjai gali pridėti prekių. Sąrašas ištrinamas praėjus 45 dienoms nuo paskutinio pakeitimo arba iškart, kai nustojate bendrinti."],
 faq8q:["Why is the price different in the shop?", "Kodėl parduotuvėje kaina kitokia?"], faq8a:["We take prices from the online shops (Barbora, Rimi and IKI online). Physical shops can charge differently, and even shops of the same chain differ from each other: the same product can cost more in a small Rimi in the city centre than in a large Rimi in a shopping centre. Treat totals as a guide and check the shelf price; you can type your own shop's price and it will be used instead.", "Kainas imame iš e. parduotuvių (Barbora, Rimi ir IKI internetu). Fizinėse parduotuvėse jos gali būti kitokios ir net to paties tinklo parduotuvės tarpusavyje kainuoja nevienodai: pavyzdžiui, ta pati prekė mažoje Rimi miesto centre gali būti brangesnė nei didelėje Rimi prekybos centre. Laikykite sumas orientacinėmis ir tikrinkite kainą lentynoje, o savo parduotuvės kainą galite įrašyti ranka – ji bus naudojama vietoj surinktos."],
 faq7q:["Can I cook ahead or freeze meals?", "Ar galima gaminti iš anksto ar šaldyti?"], faq7a:["Yes. “Cook ahead” makes a plan for one cooking session for several days. In a meal you can choose to cook a double portion for the freezer: the frozen meal is put into a later plan and you do not pay for it again.", "Taip. „Gaminti iš anksto“ sudaro vieno gaminimo planą kelioms dienoms. Patiekale galite pasirinkti pagaminti dvigubą porciją šaldikliui: sušaldytas patiekalas įtraukiamas į vėlesnį planą ir už jį nemokate dar kartą."],
 yourPlan:['Your plan (tap to change):','Jūsų planas (spustelėkite, kad pakeistumėte):'],
 freshToday:['Real shop prices · updated today {0} · {1:shop|shops}','Tikros parduotuvių kainos · atnaujintos šiandien {0} · {1:parduotuvė|parduotuvės|parduotuvių}'],
 freshYday:['Real shop prices · updated yesterday {0} · {1:shop|shops}','Tikros parduotuvių kainos · atnaujintos vakar {0} · {1:parduotuvė|parduotuvės|parduotuvių}'],
 freshDate:['Real shop prices · updated {0} · {1:shop|shops}','Tikros parduotuvių kainos · atnaujintos {0} · {1:parduotuvė|parduotuvės|parduotuvių}'],
 freshNone:['Estimated prices','Apytikslės kainos'],
 minorSave:['Offers save {0}','Akcijos sutaupo {0}'], minorWaste:['Food left over worth {0}','Liks maisto už {0}'], minorKcal:['≈{0} kcal per adult a day (reference ~2,000)','≈{0} kcal suaugusiajam per dieną (rekomenduojama ~2 000)'],
  balancedLbl:['Balanced week: enough protein every day, the same side dish not too often','Subalansuota savaitė: kasdien pakankamai baltymų, tas pats garnyras ne per dažnai'],
  lowDay:['light day','lengva diena'], lowDayTip:['Clearly less energy or protein than usual for these meals. Add a snack or a slice of bread.','Gerokai mažiau energijos ar baltymų nei įprasta šiems valgymams. Pridėkite užkandį ar riekę duonos.'],
  lightPlan:['A light week: the meals give less than 70 % of their usual energy. Bread, snacks and drinks are not counted.','Lengva savaitė: patiekalai duoda mažiau nei 70 % įprastos energijos. Duona, užkandžiai ir gėrimai neįskaičiuoti.'],
  addSnack:['Add a snack every day','Pridėti užkandį kasdien'],
  seasonNow:['In season in {0}, usually cheapest: {1}.','{0} sezoninės, dažniausiai pigiausios: {1}.'], seasonTag:['in season','sezoninė'],
 ofBudget:['of your {0} budget','iš {0} biudžeto'], overBy:['over your {0} budget','viršija {0} biudžetą'],
 swapQuick:['Swap for another cheap option','Pakeisti kitu pigiu patiekalu'], swapNone:['No other recipe fits here.','Kitų tinkamų receptų nėra.'],
 usedInN:['used in {0:meal|meals}','naudojama: {0:patiekalas|patiekalai|patiekalų}'],
 langLabel:['Language','Kalba'], langEnLt:['English + Lietuvių','English + Lietuvių'], langLtEn:['Lietuvių + English','Lietuvių + English'],
 introTitle:['Here is a first plan for your budget','Štai pirmasis planas pagal jūsų biudžetą'],
 introText:['It uses real prices from the shops. Change people, shops or diet with the chips above, tap ↻ to swap a meal, or open the shopping list below.','Jame naudojamos tikros parduotuvių kainos. Žmones, parduotuves ar mitybą keiskite viršuje esančiais mygtukais, spauskite ↻, kad pakeistumėte patiekalą, arba atsiverskite pirkinių sąrašą žemiau.'],
 dismiss:['Dismiss','Uždaryti'],
 hcAnyTime:['any cooking time','bet koks gaminimo laikas'], hcNoDiet:['no diet limits','be mitybos apribojimų'], hcKitchen:['in my kitchen: {0}','turiu namuose: {0}'], hcKitchenNone:['what I already have','ką jau turiu namuose'],
 hcMeals:['{0:meal|meals} a day','{0:valgymas|valgymai|valgymų} per dieną'], settingsTitle:['Settings','Nustatymai'], generateClose:['Make the plan','Sudaryti planą'],
 listBar:['Shopping list · {0}','Pirkinių sąrašas · {0}'], shopMode:['Shop mode','Apsipirkimo režimas'],
 smBack:['← Plan','← Planas'], smDone:['Everything is in the basket. Enjoy cooking!','Viskas krepšelyje. Gero gaminimo!'],
 smBought:['in the basket','krepšelyje'], smAll:['All','Visi'],
 staleMsg:['Prices were last updated {0} days ago, so some may be out of date.','Kainos paskutinį kartą atnaujintos prieš {0} d., todėl kai kurios gali būti pasenusios.'],
 preferDealsLbl:['Prefer recipes with ingredients on offer','Rinktis receptus su akcijinėmis prekėmis'],
 useFavsLbl:['Pick my ★ favourite recipes more often','Dažniau parinkti mano ★ mėgstamus receptus'],
 fav:['Favourite','Mėgstamas'], favAdd:['Add to favourites','Pridėti prie mėgstamų'], favRemove:['Remove from favourites','Pašalinti iš mėgstamų'], showFavs:['My favourites','Mano mėgstami'],
 sharePlan:['Share','Dalintis'], shareCopied:['Link copied – send it to anyone: it opens this plan.','Nuoroda nukopijuota – nusiųskite ją bet kam: ji atidarys šį planą.'],
 shareText:['My meal plan for {0:day|days}','Mano mitybos planas (dienų: {0})'],
 sharedOpen:['Open the shared meal plan? It replaces your current plan and the plan settings (people, days, shops).','Atidaryti bendrinamą mitybos planą? Jis pakeis jūsų dabartinį planą ir plano nustatymus (žmones, dienas, parduotuves).'],
 sharedBad:['This shared plan link is broken or uses recipes that no longer exist.','Ši bendrinamo plano nuoroda sugadinta arba naudoja receptus, kurių nebėra.'],
 savePlan:['Save','Išsaugoti'], myPlans:['My plans','Mano planai'], plansTitle:['Saved plans','Išsaugoti planai'],
 planName:['Name','Pavadinimas'], planDefault:['Plan from {0}','Planas nuo {0}'], plansNone:['No saved plans yet.','Išsaugotų planų dar nėra.'],
 planSaved:['Saved.','Išsaugota.'], open:['Open','Atidaryti'], del:['Delete','Ištrinti'],
 planMeta:['{0} days · {1} · saved {2}','{0} d. · {1} · išsaugota {2}'],
 plansHint:['Plans are saved in this browser only.','Planai saugomi tik šioje naršyklėje.'],
 kcal:['kcal','kcal'], prot:['g protein','g baltymų'], nutPortion:['≈{0} kcal · {1} g protein per adult portion','≈{0} kcal · {1} g baltymų suaugusiojo porcijai'],
 nutDay:['≈{0} kcal','≈{0} kcal'], stKcal:['Per adult / day','Suaugusiajam per dieną'], stKcalV:['≈{0} kcal','≈{0} kcal'],
 nutNote:['Rough estimate from the ingredients, without cooking oil. A typical adult needs about 2,000–2,500 kcal a day.','Apytikslis įvertis pagal produktus, be kepimo aliejaus. Suaugusiam žmogui paprastai reikia apie 2 000–2 500 kcal per dieną.'],
 haveAmount:['amount','kiekis'], havePlenty:['empty = plenty','tuščia = pakankamai'],
 haveHintQty:['Add an amount if you only have some (e.g. 400 g rice) – the planner buys the rest.','Įrašykite kiekį, jei turite tik dalį (pvz., 400 g ryžių) – planuotojas nupirks likusią dalį.'],
 fromKitchenQty:['uses {0} of yours','panaudojama {0} jūsų'], buyRest:['you have {0}','turite {0}'],
 finishPlan:['Done with this plan: update my kitchen','Planas baigtas: atnaujinti mano virtuvę'],
 finishConfirm:['Add the leftovers from this plan to "Already in my kitchen" (and take off what the plan used from your amounts)?','Pridėti šio plano likučius prie „Jau turiu virtuvėje“ (ir atimti tai, ką planas panaudojo iš jūsų kiekių)?'],
 finishDone:['Your kitchen is updated: {0:item|items}. Next plan will use them first.','Virtuvė atnaujinta: {0:produktas|produktai|produktų}. Kitas planas juos panaudos pirmiausia.'],
 dealsTitle:['Deals on ingredients this app uses','Akcijos produktams, kuriuos naudoja ši programėlė'],
 dealsIntro:['Offers and loyalty-card prices found today, biggest saving first. Prices are for the pack as sold.','Šiandien rastos akcijos ir lojalumo kortelių kainos, didžiausia nuolaida pirmiausia. Kainos – už parduodamą pakuotę.'],
 dealsMine:['Only my shops','Tik mano parduotuvės'], dealsNone:['No offers found today for the selected shops.','Pasirinktose parduotuvėse šiandien akcijų nerasta.'],
 dealsPlan:['Make a plan using these deals','Sudaryti planą su šiomis akcijomis'],
 dItem:['Ingredient','Produktas'], dShop:['Shop','Parduotuvė'], dPrice:['Price','Kaina'], dSave:['Saving','Nuolaida'], dEnds:['Valid until','Galioja iki'], dUsed:['Recipes','Receptai'],
 dCard:['with {0}','su {0}'], dLow:['lowest in 30 days','žemiausia per 30 d.'],
 footMade:['Septynios Dienos · online prices are checked daily; each physical shop may charge differently.','Septynios Dienos · e. parduotuvių kainos tikrinamos kasdien, kiekvienoje fizinėje parduotuvėje jos gali skirtis.'],
 suggestTrans:['Suggest a better translation','Pasiūlyti geresnį vertimą'], suggestRecipe:['Suggest a recipe','Pasiūlyti receptą'],
 xTitle:['Christmas table','Šventinis stalas'],
 xKucios:['Christmas Eve (Kūčios)','Kūčios'], xKaledos:['Christmas Day','Kalėdos'],
 xKuciosIntro:['On 24 December Lithuanians share Kūčios: traditionally 12 meatless dishes – no meat, milk or eggs – one for each month or apostle. Pick yours; 12 are chosen to start with.','Gruodžio 24-ąją švenčiamos Kūčios: tradiciškai 12 pasninko patiekalų – be mėsos, pieno ir kiaušinių – po vieną kiekvienam mėnesiui ar apaštalui. Išsirinkite savo; pradžiai pažymėta 12.'],
 xKaledosIntro:['Christmas Day is the feast after the fast: roast meat, salads and something sweet.','Kalėdos – šventė po pasninko: kepta mėsa, mišrainės ir kas nors saldaus.'],
 xGuests:['Guests','Svečiai'], xDishes:['Dishes','Patiekalai'],
 xCount:['{0} dishes chosen','Pasirinkta patiekalų: {0}'], xCount12:['{0} dishes – just like tradition says','{0} patiekalų – kaip ir priklauso pagal tradiciją'],
 xShopsNote:['Uses the shops and loyalty cards from Meal plan → Shops.','Naudojamos parduotuvės ir lojalumo kortelės iš skilties Mitybos planas → Parduotuvės.'],
 xTotal:['Shopping total','Pirkinių suma'], xPerGuest:['Per guest','Vienam svečiui'], xNone:['Choose at least one dish.','Pasirinkite bent vieną patiekalą.'],
 xAhead:['Cooking plan','Gaminimo planas'], xAheadIntro:['Start with the dishes that take longest or need to set overnight.','Pradėkite nuo ilgiausiai gaminamų ar per naktį stingstančių patiekalų.'],
 xDayBefore:['The day before','Išvakarėse'], xOnTheDay:['On the day','Šventės dieną'],
 xPortion:['Amounts are per guest as part of a full festive table.','Kiekiai – vienam svečiui, kai ant stalo daug patiekalų.'],
 xNotForYou:['check: {0}','patikrinkite: {0}'], xGuestsText:['{0} guests','Svečių: {0}'],
 histBtn:['Price history','Kainų istorija'], histTitle2:['{0}: price history by shop','{0}: kainų istorija pagal parduotuvę'],
 histSub:["Each shop's cheapest matching pack ({0}). Prices are recorded each time the scraper runs.","Pigiausia tinkama kiekvienos parduotuvės pakuotė ({0}). Kainos įrašomos kiekvieną kartą paleidus kainų rinkiklį."],
 histSame:['All prices are scaled to the same {0} pack, so different pack sizes compare fairly (the table also shows the price per {1}).','Visos kainos perskaičiuotos tai pačiai {0} pakuotei, todėl skirtingo dydžio pakuotės palyginamos teisingai (lentelėje matysite ir kainą už {1}).'],
 hProduct:['Cheapest product now','Pigiausia prekė dabar'], hShelf:['{0} on the shelf','{0} lentynoje'], hProducts:['the cheapest product changed: {0:product|different products}','pigiausia prekė keitėsi: {0:skirtinga prekė|skirtingos prekės|skirtingų prekių}'],
 hPerUnit:['Per {0}','Už {0}'],
 dCompare:['Cheapest elsewhere','Pigiausia kitur'], dBest:['Cheapest of all shops','Pigiausia iš visų parduotuvių'], dBestMine:['Cheapest of your shops','Pigiausia iš jūsų parduotuvių'],
 dNoOther:['No price found in the other shops','Kitose parduotuvėse kainos neradome'],
 dShowAll:['Also show offers that are still dearer than another shop','Rodyti ir akcijas, kurios vis tiek brangesnės nei kitur'],
 psPlan:['In my plan ({0})','Mano plane ({0})'], psAll:['All recipe ingredients ({0})','Visų receptų produktai ({0})'], psShops:['All shop products','Visi parduotuvių produktai'],
 weighed:['(by weight)','(sveriama)'], seenOn:['price of {0}','{0} kaina'],
 mbOn:['{0} – included','{0} – pritaikyta'], mbCard:['{0} {1}','{0} {1}'], mbHint:['{0}: {1} more for {2}','{0}: dar {1} vnt. už {2}'],
 dHidden:['{0:offer|offers} hidden: even with the discount, another shop sells the same amount for less.','Paslėpta akcijų: {0} – net su nuolaida kitoje parduotuvėje tas pats kiekis pigesnis.'],
 dCompareNote:['Compared by price per kg / litre / piece, so different pack sizes compare fairly.','Lyginama pagal kainą už kg / litrą / vienetą, todėl skirtingo dydžio pakuotės palyginamos teisingai.'],
 dDearer:['still dearer than {0}','vis tiek brangiau nei {0}'],
 histOneDay:['History starts on {0}. The lines fill in as prices are checked on more days.','Istorija pradėta {0}. Linijos pildysis, kai kainos bus tikrinamos daugiau dienų.'],
 histNoData:['No shop prices recorded for this item yet.','Šiai prekei dar nėra užfiksuotų parduotuvių kainų.'],
 hShop:['Shop','Parduotuvė'], hNow:['Now','Dabar'], hLow:['Lowest','Žemiausia'], hHigh:['Highest','Aukščiausia'], hSince:['Tracked since','Stebima nuo'], hChanges:['Changes','Pokyčiai'],
 tsTitle:['Suggest a better translation','Pasiūlykite geresnį vertimą'],
 tsSub:['Spotted a mistake or something that sounds odd? Write the better version – it goes to the person who runs this site.','Pastebėjote klaidą ar keistai skambantį tekstą? Parašykite geresnį variantą – jis bus nusiųstas šios svetainės kūrėjui.'],
 tsWhat:['Which text?','Kuris tekstas?'], tsName:['Recipe name','Recepto pavadinimas'], tsStep:['Step {0}','{0} žingsnis'], tsTip:['Tip','Patarimas'],
 tsApp:['Something else in the app','Kitas programėlės tekstas'], tsWhere:['Where in the app, and what does it say now?','Kur programėlėje ir kas dabar parašyta?'],
 tsNowEn:['Now (English)','Dabar (anglų k.)'], tsNowLt:['Now (Lithuanian)','Dabar (lietuvių k.)'],
 tsBetterEn:['Better English','Geresnis anglų k. tekstas'], tsBetterLt:['Better Lithuanian','Geresnis lietuvių k. tekstas'], tsComment:['Comment (optional)','Komentaras (nebūtina)'],
 tsErr:['Write at least one better version.','Parašykite bent vieną geresnį variantą.'], tsLink:['Suggest a better translation','Pasiūlyti geresnį vertimą'],
 sendTitle:['Send your suggestion','Išsiųskite pasiūlymą'],
 sendGithub:['Open as a GitHub issue','Atidaryti kaip „GitHub“ pranešimą'], sendEmail:['Open in my email app','Atidaryti el. pašto programoje'], sendCopy:['Copy text','Kopijuoti tekstą'],
 sendCopied:['Copied!','Nukopijuota!'], sendNoTarget:["The site owner hasn't set up where suggestions go yet – copy the text and send it to them.","Svetainės kūrėjas dar nenurodė, kur siųsti pasiūlymus – nukopijuokite tekstą ir nusiųskite jam."],
 sendLong:['The text is long, so it was copied: paste it into the email.','Tekstas ilgas, todėl nukopijuotas – įklijuokite jį į laišką.'],
 srTitle:['Suggest a recipe','Pasiūlykite receptą'], srSub:['Share a recipe you love. If it fits, it may be added for everyone.','Pasidalykite mėgstamu receptu. Jei tiks, jis gali būti įtrauktas visiems.'],
 srSend:['Send suggestion','Siųsti pasiūlymą'], srAlsoMine:['Also add it to my recipes','Taip pat įtraukti į mano receptus'], srShare:['Suggest for everyone','Pasiūlyti visiems'],
 recChipXmas:['🎄 Christmas','🎄 Kalėdos'],
 maxStoresLbl:['Shops to visit','Kiek parduotuvių aplankyti'],
 buyModeLbl:['Compare prices by','Kainas lyginti pagal'],
 buyAmount:['Cheapest for the amount I need','Pigiausia mano reikiamam kiekiui'],
 buyUnit:['Cheapest per kg / litre','Pigiausia už kg / litrą'],
 buyAmountHint:['Spends the least now: a small pack can win over a bigger one that is cheaper per kg but mostly left over.','Mažiausios išlaidos dabar: maža pakuotė gali laimėti prieš didesnę, kuri pigesnė už kg, bet daug liktų.'],
 buyUnitHint:['Best value per kg: may buy bigger packs and leave more for later, so the bill now can be higher.','Geriausia kaina už kg: gali pirkti didesnes pakuotes ir palikti daugiau vėlesniam laikui, todėl dabar sumokėsite daugiau.'],
 maxStoresHint:['The planner picks the cheapest combination of your selected shops.','Planuotojas parenka pigiausią pasirinktų parduotuvių derinį.'],
 storesAny:['Any number (cheapest for each item)','Kiek reikia (kiekviena prekė pigiausiai)'], stores1:['1 shop','1 parduotuvė'], storesN:['Up to {0} shops','Iki {0} parduotuvių'],
 shopsFor:['Shops for this plan: <b>{0}</b>.','Parduotuvės šiam planui: <b>{0}</b>.'],
 cookTwiceLbl:["Cook dinner for two days (tomorrow's lunch is leftovers)",'Vakarienę gaminti dviem dienoms (rytojaus pietūs – likučiai)'],
 leftoversLbl:['Use up leftover packs (less food wasted)','Sunaudoti pakuočių likučius (mažiau švaistoma)'],
 weekdays:['Weekdays (Mon–Fri)','Darbo dienomis (pr–pn)'], weekends:['Weekends','Savaitgaliais'],
 loLunch:['♻ Leftovers from yesterday','♻ Vakarykštės vakarienės likučiai'], loNote:['This lunch is the leftovers of day {0} dinner: no cooking needed. Changing that dinner changes this lunch too.','Šie pietūs – {0} dienos vakarienės likučiai: gaminti nereikia. Pakeitus tą vakarienę, pasikeis ir pietūs.'],
 cookDouble:['Cook a double batch: half is tomorrow\'s lunch.','Gaminkite dvigubą porciją: pusė – rytojaus pietums.'],
 stWaste:['Food left over','Liks maisto'], stWasteSub:['value of unused pack leftovers','nesunaudotų pakuočių likučių vertė'],
 usedIn:['Used in: {0}','Naudojama: {0}'], dayShort:['D{0}','{0} d.'],
 usesBought:['♻ uses what you buy anyway','♻ panaudoja tai, ką vis tiek perkate'],
 emptyDay:['No {0} recipes fit your settings on {1}.','{1} netinka nė vienas receptas: {0}.'],
 onWeekdays:['weekdays','darbo dienomis'], onWeekends:['weekends','savaitgaliais'],
 low30:['lowest in 30 days','žemiausia per 30 d.'], untilX:['offer until {0}','akcija iki {0}'], cardUntilX:['card price until {0}','kortelės kaina iki {0}'],
 endsToday:['ends today','baigiasi šiandien'], endsTomorrow:['ends tomorrow','baigiasi rytoj'],
 trackedSince:['price tracked since {0}','kaina stebima nuo {0}'], histTitle:['Price history (pack price): {0}','Kainų istorija (pakuotės kaina): {0}'],
 hiddenByYou:['hidden by you','paslėpėte jūs'], needs:['needs {0}','reikia {0}'], tooSlow:['too slow','per ilgai gaminti'], tooHard:['too hard','per sudėtinga'],
 containsX:['contains {0}','yra {0}'], notX:['not {0}','ne {0}'],
};
function t(k,...a){ const v=TXT[k]||FTXT[k]; let s=v?v[PI()]:k;
  s=s.replace(/\{(\d):([^}]+)\}/g,(m,i,f)=>{ const n=+String(a[+i]).replace(/<[^>]+>/g,''), w=f.split('|'); return a[+i]+' '+(PI()?plural(n,['','',w[0],w[1],w[2]]):(n===1?w[0]:w[1])); });
  return s.replace(/\{(\d)\}/g,(m,i)=>a[+i]); }
const L=pair=>pair[PI()];                                    // [en, lt] label → primary
// Two-language content (recipe names, ingredient names, steps): primary text, secondary under it in mixed mode.
function bi(en,lt,opts={}){
  const p=PI()?(lt||en):(en||lt), s=PI()?en:lt;
  if(!MIXED()) return esc(p);
  const missing=!(PI()?en:lt)||!(PI()?lt:en);
  const second=missing?`<span class="sec2 miss">${t('noTrans',t(PI()?'langNameEn':'langNameLt'))}</span>`:(s===p?'':(opts.inline?` <span class="sec2i">· ${esc(s)}</span>`:`<span class="sec2">${esc(s)}</span>`));
  return esc(p)+second;
}
const pName=(en,lt)=>PI()?(lt||en):(en||lt);              // plain primary text
function plural(n,forms){ // forms: [en1, enMany, lt1, ltFew, ltMany]
  if(!PI()) return n===1?forms[0]:forms[1];
  const a=n%10,b=n%100;
  return (a===1&&b!==11)?forms[2]:(a>=2&&(b<10||b>=20))?forms[3]:forms[4];
}
const REASONS={"the name doesn't start with the ingredient's usual word":'pavadinimas neprasideda įprastu produkto žodžiu',
  "the size in the name and the shop's price per kg don't agree":'pavadinime nurodytas kiekis nesutampa su parduotuvės kilogramo kaina','the price fell sharply without an offer':'kaina smarkiai krito be akcijos',
  'much cheaper than at the other stores':'gerokai pigiau nei kitose parduotuvėse','much dearer than at the other stores':'gerokai brangiau nei kitose parduotuvėse'};
const reason=s=>PI()&&REASONS[s]?REASONS[s]:s;

/* ================= data ================= */
const ITEMS = PLANNER_DATA.items, I = Object.fromEntries(ITEMS.map(i=>[i.id,i]));
let CUSTOM = (()=>{try{return JSON.parse(localStorage.getItem('sd_custom'))||[];}catch(e){return [];}})();
let RECIPES = [], R = {};
function rebuildRecipes(){ RECIPES=[...PLANNER_DATA.recipes,...CUSTOM]; R=Object.fromEntries(RECIPES.map(r=>[r.id,r])); }
function saveCustom(){ localStorage.setItem('sd_custom',JSON.stringify(CUSTOM)); rebuildRecipes(); applySwaps(); }
rebuildRecipes();
// Steps and tips are in recipe-texts.js, loaded the first time a recipe is opened, or quietly once a plan is shown on a
// later visit or in the installed app, so its recipes also open offline: a first visit doesn't download them up front. index.html names the file in a
// <script type="text/plain"> tag, which the browser doesn't load but the worker stamps with ?v=<hash>.
let textsP=null, textsSkip=false;
function needTexts(){ if(window.RECIPE_TEXTS_DONE) return Promise.resolve(true); if(textsP) return textsP;
  textsP=new Promise(res=>{ const tag=document.querySelector('script[data-lazy="texts"]'), sc=document.createElement('script');
    sc.src=(tag&&tag.getAttribute('src'))||'recipe-texts.js'; sc.onload=()=>res(true); sc.onerror=()=>res(false); document.head.appendChild(sc); })
    .then(ok=>{ const X=window.RECIPE_TEXTS; if(ok&&X){ for(const r of PLANNER_DATA.recipes) if(X[r.id]) Object.assign(r,X[r.id]); window.RECIPE_TEXTS_DONE=true; } else textsP=null; return !!window.RECIPE_TEXTS_DONE; });
  return textsP; }
// at the start of anything that shows steps: true when they are here; otherwise loads them and runs `again`
// (offline and never loaded: `again` still runs, and the recipe says its steps need the internet once)
function textsIn(again){ if(window.RECIPE_TEXTS_DONE||textsSkip) return true;
  needTexts().then(()=>{ textsSkip=true; try{ again(); } finally{ textsSkip=false; } }); return false; }
function idleTexts(){ const c=/** @type {any} */(navigator).connection; if(window.RECIPE_TEXTS_DONE||textsP||!navigator.onLine||(c&&c.saveData)) return;
  if((+localStorage.getItem('sd_visits')||0)<2&&!matchMedia('(display-mode: standalone)').matches) return;
  (window.requestIdleCallback||(f=>setTimeout(f,2500)))(()=>needTexts()); }
const SCRAPED = (window.SCRAPED_PRICES && SCRAPED_PRICES.items) || {};
const SMETA = (window.SCRAPED_PRICES && SCRAPED_PRICES.meta) || null;
const STORES = [
  {id:'maxima',name:'Maxima',color:'#f47230',mult:1.00,card:['AČIŪ card','AČIŪ kortelė']},
  {id:'rimi',  name:'Rimi',  color:'#ee7fac',mult:1.04,card:['Mano Rimi card','Mano Rimi kortelė']},
  {id:'iki',   name:'IKI',   color:'#00b894',mult:1.02,card:['IKI card','IKI kortelė']},
  {id:'lidl',  name:'Lidl',  color:'#257de0',mult:0.93,card:['Lidl Plus','Lidl Plus']},
  {id:'norfa', name:'Norfa', color:'#f2a600',mult:0.92,card:null},
];
const S = Object.fromEntries(STORES.map(s=>[s.id,s]));
const SLOTS = {b:['Breakfast','Pusryčiai'],l:['Lunch','Pietūs'],d:['Dinner','Vakarienė'],s:['Snack','Užkandis'],t:['Treat','Skanėstas']};
// snacks and treats are not main meals: the "main meals can be light / medium / hearty" setting does not apply to them
const sideDish=r=>r.slots.includes('s')||r.slots.includes('t');
// EU allergens (Regulation 1169/2011, annex II) that the ingredients can have; crustaceans, molluscs and lupin are in none of them.
// An ingredient's "al" are always there; "may" depend on the brand (sausages, sweets, bread…): those are never left out, the
// shopping list asks to check the label instead.
const ALLERGENS = {gluten:['Gluten','Glitimas'],milk:['Milk / lactose','Pienas / laktozė'],egg:['Eggs','Kiaušiniai'],fish:['Fish','Žuvis'],nuts:['Nuts','Riešutai'],peanuts:['Peanuts','Žemės riešutai'],soy:['Soy','Soja'],sesame:['Sesame','Sezamas'],celery:['Celery','Salierai'],mustard:['Mustard','Garstyčios'],sulphites:['Sulphites','Sulfitai']};
const RESTRICT = {vegetarian:['Vegetarian','Vegetariška'],vegan:['Vegan','Veganiška'],pescatarian:['Pescatarian','Peskatariška'],nopork:['No pork','Be kiaulienos'],nobeef:['No beef','Be jautienos']};
const RESTRICT_KINDS = {vegetarian:['pork','beef','poultry','fish'], vegan:['pork','beef','poultry','fish','dairy','egg','honey'],
  pescatarian:['pork','beef','poultry'], nopork:['pork'], nobeef:['beef']};
const EQUIP = {stove:['Stove / hob','Viryklė'],oven:['Oven','Orkaitė'],microwave:['Microwave','Mikrobangų krosnelė'],airfryer:['Air fryer','Karšto oro gruzdintuvė'],blender:['Blender','Trintuvas']};
// Lithuanian genitive for "reikia …" (needs …)
const EQUIP_GEN = {stove:'viryklės',oven:'orkaitės',microwave:'mikrobangų krosnelės',airfryer:'karšto oro gruzdintuvės',blender:'trintuvo'};
const WEIGHTS = {light:['Light','Lengvas'],medium:['Medium','Vidutinis'],heavy:['Hearty / heavy','Sotus']};
const DIFF = {1:['Easy','Lengva'],2:['Medium','Vidutinė'],3:['Harder','Sudėtingesnė']};
const CATS = {'Bakery':'Duona ir kepiniai','Dairy & eggs':'Pieno produktai ir kiaušiniai','Frozen':'Šaldyti produktai','Grains & pasta':'Kruopos ir makaronai',
  'Meat & fish':'Mėsa ir žuvis','Pantry':'Konservai ir kiti','Snacks & nuts':'Užkandžiai ir riešutai','Vegetables & fruit':'Daržovės ir vaisiai'};
const cat=c=>PI()?(CATS[c]||c):c;
const iName=it=>pName(it.name,it.lt);
// Search ignores case and Lithuanian letters (ą, č, ė, š, ž…: many people type without them on a phone), and each word
// may be anywhere: "zemaiciu blyn" finds "Žemaičių blynai".
const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const searchWords=q=>fold(q).split(/[\s,]+/).filter(Boolean);
const matchesAll=(words,hay)=>{ const h=fold(hay); return words.every(w=>h.includes(w)); };
const KID = 0.6;
// Owner tools (corrections.json download) show only when run locally or opened with ?admin
const OWNER=['localhost','127.0.0.1'].includes(location.hostname)||new URLSearchParams(location.search).has('admin');
// Usage counts without cookies (see /api/hit in worker.js): only the event's name goes to the site, nothing about the visitor.
// Not sent by the owner's own tools, or when the browser asks sites not to track (Global Privacy Control, Do Not Track).
function hit(e,k){ try{ if(OWNER||navigator.globalPrivacyControl||navigator.doNotTrack==='1'||!navigator.sendBeacon) return; navigator.sendBeacon('/api/hit',JSON.stringify(k?{e,k}:{e})); }catch(err){ /* counting never gets in the way */ } }

/* ================= storage ================= */
const LS = (k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}};
let overrides = LS('sd_prices',{});
let corr = LS('sd_corrections',{reject:{},confirm:{}});
const state = Object.assign({
  stores:['lidl','maxima','rimi','iki'], maxStores:0, cards:[], budget:60, days:7, adults:1, kids:0,
  slots:['b','l','d'], timeWk:0, timeWe:0, maxDiff:3, weights:['light','medium','heavy'], cookTwice:false, useLeftovers:true,
  restrict:[], allergies:[], equip:['stove','oven','microwave'], dislikes:[], have:[], hidden:[],
  haveQty:{}, extras:{}, favs:[], preferDeals:false, useFavs:true, buyMode:'amount', pins:{}, sameBreakfast:false,
  members:[], freezer:[], swaps:{}, watch:[], monthBudget:0, balanced:true, aisles:{}, treatDays:'all', batchCook:false
}, LS('sd_settings',{}));
if(state.mode){ if(state.mode==='single'&&!state.maxStores) state.maxStores=1; delete state.mode; }   // older settings
if(state.maxTime!=null){ if(!state.timeWk&&!state.timeWe){state.timeWk=state.maxTime;state.timeWe=state.maxTime;} delete state.maxTime; }
// first visit and one person: tonight's dinner is also tomorrow's lunch (less cooking, fewer packs left over)
if(localStorage.getItem('sd_settings')===null&&state.adults===1&&!state.kids) state.cookTwice=true;
state.plan=null; state.checked=new Set();
applySwaps();
// the current plan and shopping-list ticks survive reloads (and work offline in the shop)
(()=>{ const P=LS('sd_plan',null); if(P&&Array.isArray(P.grid)&&P.grid.length&&P.grid.every(row=>Object.values(row).every(id=>R[id]))){ state.plan=P; state.checked=new Set(LS('sd_checked',[])); } })();
function persistPlan(){ if(!state.plan) return; const {ev,...P}=state.plan; localStorage.setItem('sd_plan',JSON.stringify(P)); localStorage.setItem('sd_checked',JSON.stringify([...state.checked])); }
function save(){const {plan,checked,...rest}=state;localStorage.setItem('sd_settings',JSON.stringify(rest));}
function saveCorr(){localStorage.setItem('sd_corrections',JSON.stringify(corr));}

/* ================= prices ================= */
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function estPrice(iid,st){const j=((hash(st+'|'+iid)%1000)/1000-0.5)*0.16;return Math.max(0.29,Math.round(I[iid].est*S[st].mult*(1+j)*100)/100);}
function scrapedRec(iid,st){
  const b=(SCRAPED[iid]||{})[st]; if(!b) return null;
  const rej=new Set(corr.reject[iid]||[]), ok=new Set(corr.confirm[iid]||[]);
  const list=[b,...(b.alts||[]),...(b.more||[])].filter(x=>!rej.has(x.url));
  return list.find(x=>ok.has(x.url)) || list[0] || null;
}
// What q packs cost at the till: bundles first ("2 už 4,99 €"), the rest at the single or card price. Same rules as till() in offers.py.
const r2=v=>Math.round(v*100+1e-7)/100;
/** @param {number} q packs @param {number} price @param {number|undefined} loyalty card price @param {PriceRec['offer']} offer @param {boolean} card @returns {number} what the till asks */
function tillCost(q,price,loyalty,offer,card){
  const one=card&&loyalty?Math.min(price,loyalty):price;
  if(!offer||(offer.c&&!card)||q<offer.n) return r2(q*one);
  if(offer.e!=null) return r2(q*Math.min(one,offer.e));
  const k=Math.floor(q/offer.n); return r2(Math.min(q*one,k*offer.t+(q-k*offer.n)*one));
}
// Products worth weighing up in a shop: your own choice alone, else the cheapest one plus the best card, multi-buy and small-pack ones
function priceOptions(iid,st){
  if(overrides[st+'|'+iid]!=null) return [priceInfo(iid,st)];
  const b=(SCRAPED[iid]||{})[st], rec=scrapedRec(iid,st); if(!rec) return [priceInfo(iid,st)];
  const mine=(corr.confirm[iid]||[]).includes(rec.url), rej=new Set(corr.reject[iid]||[]);
  return (mine||rec!==b?[rec]:[b,...(b.more||[]).filter(x=>!rej.has(x.url))]).map(x=>recInfo(x,st));
}
function recInfo(rec,st){ const useCard=state.cards.includes(st)&&rec.loyalty&&rec.loyalty<rec.price; return {p:useCard?rec.loyalty:rec.price,src:'scraped',rec,card:!!useCard,st}; }
// Buying `need` of an item as product x: real packs, real till price. One more pack is taken when the offer makes the bill smaller.
function buy(k,x,need){
  const it=I[k], rec=x.rec;
  if(rec&&rec.kg){ const size=Math.max(100,Math.ceil(need/100-1e-9)*100), cost=r2(x.p*size/it.pack); return {size,packs:1,f:size/it.pack,unit:cost,cost,left:size-need}; }   // weighed: to the next 100 g
  const size=realSize(k,x), f=sizeFactor(k,x,size); let packs=Math.max(1,Math.ceil(need/size-1e-9)), cost=packCost(k,x,packs);
  if(rec&&rec.offer){ const q=Math.ceil(packs/rec.offer.n)*rec.offer.n, c=packCost(k,x,q); if(c<cost-0.004){ packs=q; cost=c; } }
  return {size,packs,f,unit:cost/packs,cost,left:packs*size-need};
}
function packCost(k,x,q){ const rec=x.rec;
  if(rec&&rec.shelf&&rec.size) return tillCost(q,rec.shelf,rec.cardShelf,rec.offer,state.cards.includes(x.s||x.st));
  return q*x.p*sizeFactor(k,x,realSize(k,x)); }
const lineCost=(l,q)=>l.info.rec&&l.info.rec.kg?r2(l.info.p*l.size/I[l.k].pack)*q:packCost(l.k,l.info,q);
function priceInfo(iid,st){
  const o=overrides[st+'|'+iid]; if(o!=null) return {p:o,src:'edited'};
  if(scrapedRec(iid,st)) return priceOptions(iid,st).reduce((a,b)=>b.p<a.p-1e-9?b:a);
  return {p:estPrice(iid,st),src:'estimate'};
}
function bestStore(iid,stores){ // a real price beats an estimate; a doubtful one counts as none
  const infos=stores.map(s=>{ const x=priceInfo(iid,s); return doubtful(iid,x)?{s,p:estPrice(iid,s),src:'estimate'}:{s,...x}; });
  const real=infos.filter(x=>x.src!=='estimate');
  return (real.length?real:infos).reduce((a,b)=>b.p<a.p?b:a);
}
// Size of the pack you actually buy, in the item's unit. Loose produce (no size, or "1 kg") is sold by weight.
// The size comes from the product name and must agree with shelf price ÷ pack price (guards against per-kg prices).
const SIZE_RE=/(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l)(?![a-ząčęėįšųūž])/i;
function realSize(k,inf){
  const it=I[k], rec=inf.rec;
  if(inf.src!=='scraped'||!rec||!rec.shelf||!rec.price||rec.kg) return it.pack;
  if(rec.size) return rec.size;
  if(it.unit==='pcs') return it.pack;
  const m=(rec.product||'').match(SIZE_RE); if(!m) return it.pack;
  let v=parseFloat(m[1].replace(',','.')); if(/^(kg|l)$/i.test(m[2])) v*=1000;
  if(it.cat==='Vegetables & fruit'&&Math.abs(v-1000)<1e-6) return it.pack;   // "…, 1 kg" produce is sold by weight
  return v>0&&Math.abs(v/(rec.shelf/rec.price*it.pack)-1)<0.1?v:it.pack;
}
// price multiplier from the planner pack to the real pack (exact shelf ratio, so €0.89 stays €0.89)
const sizeFactor=(k,inf,size)=>size!==I[k].pack&&inf.rec?inf.rec.shelf/inf.rec.price:1;
// card name after "su" (Lithuanian instrumental: kortelė → kortele)
const cardWith=c=>PI()?L(c).replace(/kortelė$/,'kortele'):L(c);
const isConfirmed=(iid,url)=>(corr.confirm[iid]||[]).includes(url);
// The daily check flags a product far cheaper than at the other shops: often a wrong match (a smaller pack, another
// product). Until someone confirms it (✓ in the list, or the owner for everyone), totals use the other shops' prices,
// so the sum at the till never looks better than it probably is. Offers and dearer flags don't count here.
function doubtful(iid,x){ return !!(x&&x.rec&&x.rec.conf==='check'&&/^much cheaper/.test(x.rec.reason||'')&&!(corr.confirm[iid]||[]).includes(x.rec.url)&&overrides[(x.s||x.st)+'|'+iid]==null); }
// a shop whose doubtful price is lower than the line's: offered as a link to check it
function doubtfulCheaper(l){ let best=null;
  for(const s of state.stores){ const rec=scrapedRec(l.k,s); if(!rec||s===l.store) continue; const x={rec,s,p:rec.price};
    if(doubtful(l.k,x)&&rec.price<l.info.p-0.005&&(!best||rec.price<best.p)) best={s,p:rec.price}; }
  return best; }

/* ================= recipe filters ================= */
function tomorrowISO(){const d=new Date();d.setDate(d.getDate()+1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function dayDate(i){const d=new Date(((state.plan&&state.plan.start)||tomorrowISO())+'T12:00:00');d.setDate(d.getDate()+i);return d;}
const isWeekend=i=>[0,6].includes(dayDate(i).getDay());
// a treat on every day, or only on some (a daily one adds about 1,900 kcal a week): weekdays as Date.getDay(), 0 = Sunday
const TREAT_DAYS={all:null,three:[3,5,0],weekend:[6,0],one:[0]};
const treatDay=i=>{ const w=TREAT_DAYS[state.treatDays]; return !w||w.includes(dayDate(i).getDay()); };
// the meals a plan has, in the order of a day (a treat may be on some days only)
const planSlots=P=>Object.keys(SLOTS).filter(s=>P.grid.some(row=>s in row));
// cooking-time limit for a day (0 = no limit); with no day given, the looser of the two
function timeLimit(day){ if(day!=null) return isWeekend(day)?state.timeWe:state.timeWk; return (!state.timeWk||!state.timeWe)?0:Math.max(state.timeWk,state.timeWe); }
function recipeProblems(r,skipHidden,day){
  const out=[];
  if(!skipHidden&&state.hidden.includes(r.id)) out.push(t('hiddenByYou'));
  for(const g of r.eq) if(!g.some(e=>state.equip.includes(e))) out.push(t('needs',g.map(e=>PI()?(EQUIP_GEN[e]||L(EQUIP[e]).toLowerCase()):L(EQUIP[e]).toLowerCase()).join(t('or'))));
  const lim=timeLimit(day); if(lim && r.time>lim) out.push(t('tooSlow'));
  if(r.diff>state.maxDiff) out.push(t('tooHard'));
  if(!sideDish(r) && !state.weights.includes(r.weight)) out.push(L(WEIGHTS[r.weight]).toLowerCase());
  for(const k in r.ing){const it=I[k];
    if(state.dislikes.includes(k)) out.push(t('containsX',iName(it).toLowerCase()));
    for(const a of it.al) if(allAllergies().includes(a)) out.push(L(ALLERGENS[a]).toLowerCase());
    for(const rs of allRestrict()) if(it.kind.some(x=>RESTRICT_KINDS[rs].includes(x))) out.push(t('notX',L(RESTRICT[rs]).toLowerCase()));
  }
  return [...new Set(out)];
}
const allowed=(r,day)=>recipeProblems(r,false,day).length===0;
// recipes for a meal; with a day, that day's time limit applies; keeps=true only recipes that reheat well
const pool=(slot,day,keeps)=>RECIPES.filter(r=>r.slots.includes(slot)&&allowed(r,day)&&(!keeps||r.keeps!==false)).map(r=>r.id);
// "Cook twice a week": the days split into blocks of 4 and 3; on a block's first day two dishes that keep are cooked,
// and the block's lunches and dinners take turns with them. It replaces "dinner for two days".
const batchOn=()=>!!state.batchCook&&(state.slots.includes('l')||state.slots.includes('d'));
const cookTwiceOn=()=>state.cookTwice&&state.slots.includes('l')&&state.slots.includes('d')&&!batchOn();
function batchBlocks(n){ const out=[]; for(let d=0,i=0;d<n;i++){ const len=Math.min(i%2?3:4,n-d); out.push([d,len]); d+=len; } return out; }
// the cell [day, meal] where meal s of day d was cooked (null: cooked that day); LD = the plan's lunch and dinner meals
function batchHeadOf(n,LD,d,s){ const si=LD.indexOf(s); if(si<0) return null;
  const bl=batchBlocks(n).find(([b,l])=>d>=b&&d<b+l); if(!bl) return null;
  const [b0,len]=bl, j=d-b0, k=LD.length===2?(j+si)%2:j%2, h=LD.length===2?[b0,LD[k]]:[b0+k,LD[0]];
  return h[0]>=b0+len||(h[0]===d&&h[1]===s)?null:h; }
const batchLD=P=>['l','d'].filter(x=>P.grid.some(r=>x in r));
const fzAt=(P,c)=>!!(P.meta&&P.meta.fz&&P.meta.fz[c]);
// where a meal not cooked that day comes from: yesterday's dinner ("dinner for two days") or a batch session
function loSource(P,d,s){
  if(P.cookTwice&&s==='l'&&d>0&&!fzAt(P,d+'|l')) return [d-1,'d'];
  return P.batch?batchHeadOf(P.grid.length,batchLD(P),d,s):null; }
const isLeftoverLunch=(P,d,s)=>!!loSource(P,d,s);
// portions cooked in one go: the meal itself and the later meals made from it
function portionsOf(P,d,s){ let n=1; P.grid.forEach((row,dd)=>{ for(const ss in row){ const h=loSource(P,dd,ss); if(h&&h[0]===d&&h[1]===s) n++; } }); return n; }
const feedsLunch=(P,d,s)=>portionsOf(P,d,s)>1;
function syncLeftovers(P){ if(!P.cookTwice&&!P.batch) return;
  P.grid.forEach((row,d)=>{ for(const s in row){ const h=loSource(P,d,s); if(h&&P.grid[h[0]]&&P.grid[h[0]][h[1]]) row[s]=P.grid[h[0]][h[1]]; } }); }
const WD_ACC=['sekmadienį','pirmadienį','antradienį','trečiadienį','ketvirtadienį','penktadienį','šeštadienį'];
const weekdayAcc=d=>PI()?WD_ACC[dayDate(d).getDay()]:dayDate(d).toLocaleDateString('en-GB',{weekday:'long'});
// the label of a meal that isn't cooked that day
function loLabel(P,d,s){ const h=loSource(P,d,s); return !h?'':P.batch?t('batchFrom',weekdayAcc(h[0])):t('loLunch'); }
const isVeg=r=>!Object.keys(r.ing).some(k=>I[k].kind.some(x=>['pork','beef','poultry','fish'].includes(x)));
const servings=()=>membersOn()?memberServings():state.adults+state.kids*KID;

/* ================= costing ================= */
/** @param {Plan['grid']} grid @returns {Record<string,number>} ingredient id → amount to buy (before what you have) */
function needs(grid){
  const n={},sv=servings(),M=curMeta();
  grid.forEach((row,d)=>{ for(const s in row){ const c=d+'|'+s; if(M.fz[c]) continue; const r=R[row[s]], f=sv*(1+(M.extra[c]||0)); for(const k in r.ing) n[k]=(n[k]||0)+r.ing[k]*f; } });
  for(const k in state.extras||{}) if(I[k]) n[k]=(n[k]||0)+state.extras[k];   // bought from Deals, on top of the meals
  return n;
}
/** @param {Record<string,number>} n amounts @param {string[]} stores @returns {{total:number,save:number,waste:number,lines:ShopLine[],have:any[]}} */
function costFor(n,stores){
  let total=0,save=0,waste=0; const lines=[],have=[];
  for(const k in n){
    let need=n[k];
    if(state.have.includes(k)){
      const q=state.haveQty[k];
      if(!(q>0)){have.push({k,need});continue;}                 // "plenty"
      const used=Math.min(q,need); have.push({k,need:used,partial:true,q});
      need-=used; if(need<=1e-9) continue;
    }
    // cheapest shop for the amount needed, buying whole packs of the size each shop actually sells; a doubtful "much cheaper"
    // product (not confirmed yet) is left out, and if a shop has nothing else, its estimate stands in
    const pin=(state.pins||{})[k], it=I[k], st=stores.includes(pin)?[pin]:stores;
    const opts=st.flatMap(s=>{ const o=priceOptions(k,s), ok=o.filter(x=>!doubtful(k,x)); return (ok.length?ok:[{p:estPrice(k,s),src:'estimate'}]).map(x=>({s,...x})); }), real=opts.filter(x=>x.src!=='estimate');
    let c=null;
    for(const x of (real.length?real:opts)){
      const b=buy(k,x,need), {size,packs,f,unit,cost,left}=b, per=cost/(packs*size);
      const better=state.buyMode==='unit'
        ? (!c||per<c.per-1e-9||(Math.abs(per-c.per)<1e-9&&cost<c.cost))        // lowest price per kg / litre
        : (!c||cost<c.cost-1e-9||(Math.abs(cost-c.cost)<1e-9&&left<c.left));  // lowest bill for the amount needed
      if(better) c={b:x,size,f,packs,unit,cost,left,per};
    }
    const b=c.b; total+=c.cost;
    if(b.rec) save+=Math.max(0,(b.rec.regular||b.rec.price)*c.f*c.packs-c.cost);
    waste+=c.left/it.pack*b.p;
    lines.push({k,store:b.s,need,packs:c.packs,size:c.size,f:c.f,unit:c.unit,cost:c.cost,info:b,left:c.left,fromHave:n[k]-need});
  }
  return {total,save,waste,lines,have};
}
function combos(arr,k){ if(k===0) return [[]]; if(arr.length<k) return []; const [h,...rest]=arr; return [...combos(rest,k-1).map(c=>[h,...c]),...combos(rest,k)]; }
function storeSets(){ const k=state.maxStores, st=state.stores; return (!k||k>=st.length)?[st]:combos(st,k); }
/** The cheapest shop set for a plan. @param {Plan['grid']} grid @param {string[][]} [sets] */
function evaluate(grid,sets){
  const n=needs(grid); let best=null;
  for(const set of sets||storeSets()){ const c=costFor(n,set); if(!best||c.total<best.total) best={...c,set}; }
  best.limited=!!state.maxStores&&state.maxStores<state.stores.length;
  return best;
}
function servingCost(r){
  let c=0; for(const k in r.ing){ if(state.have.includes(k)&&!(state.haveQty[k]===0)) continue; c+=r.ing[k]*bestStore(k,state.stores).p/I[k].pack; } return c;
}

/* ================= nutrition ================= */
/** @param {Recipe} r @param {number} [f] portions @returns {{kc:number,pr:number}} kcal and protein (g) */
function nutrition(r,f=1){ let kc=0,pr=0; for(const k in r.ing){ const it=I[k], m=it.unit==='pcs'?1:0.01; kc+=(it.kcal||0)*r.ing[k]*m*f; pr+=(it.prot||0)*r.ing[k]*m*f; } return {kc,pr}; }
const fmtInt=n=>Math.round(n).toLocaleString(PI()?'lt-LT':'en-GB');
function dayNutrition(row){ let kc=0,pr=0; for(const s in row){ const n=nutrition(R[row[s]]); kc+=n.kc; pr+=n.pr; } return {kc,pr}; }
// EU reference intake for an average adult (Regulation 1169/2011): 2,000 kcal and 50 g protein a day; each meal's usual share of it
const RI={kcal:2000,prot:50}, SHARE={b:0.25,l:0.35,d:0.3,s:0.1,t:0.1};
const mealShare=slots=>slots.reduce((a,s)=>a+(SHARE[s]||0),0);
// a "light" day: its meals give clearly less energy or protein than their usual share
function lowDay(n,slots){ const sh=mealShare(slots); return sh>0&&(n.kc<RI.kcal*sh*0.6||n.pr<RI.prot*sh*0.65); }
// the main starch of a lunch or dinner (the one with the most grams), so a week is not all pasta
const STAPLES=new Set(['pasta','rice','potatoes','buckwheat','barley','dumplings','bread','tortillas','semolina','oats']);
function staple(r){ let best=null,g=0; for(const k in r.ing){ if(!STAPLES.has(k)||!I[k]) continue; const w=r.ing[k]*(I[k].unit==='pcs'?60:1); if(w>g){ g=w; best=k; } } return best; }
const stapleCap=days=>Math.max(2,Math.ceil(days*2/5));
function stapleCounts(grid,twice){ const c={}; grid.forEach((row,d)=>{ for(const s of ['l','d']){ if(!row[s]||(s==='l'&&twice&&d>0)) continue; const st=staple(R[row[s]]); if(st) c[st]=(c[st]||0)+1; } }); return c; }
const stapleOver=(grid,twice)=>Object.values(stapleCounts(grid,twice)).some(n=>n>stapleCap(grid.length));
// how far a plan is from a balanced week, counted in "recipes of variety": days short of energy or protein, one starch too often
function imbalance(grid,nut,twice){
  if(state.balanced===false||!grid.length) return 0;
  let pen=0;
  for(const row of grid){ const sh=mealShare(Object.keys(row)); if(!sh) continue; let kc=0,pr=0; for(const s in row){ const n=nut[row[s]]; kc+=n.kc; pr+=n.pr; }
    pen+=Math.max(0,RI.kcal*sh*0.75-kc)/150+Math.max(0,RI.prot*sh*0.9-pr)/6; }
  const cap=stapleCap(grid.length), c=stapleCounts(grid,twice); for(const k in c) pen+=Math.max(0,c[k]-cap)*1.5;
  return pen;
}
/* ================= season ================= */
// Months (1–12) when Lithuanian produce is in season, stored crops included: usually cheapest and tastiest then.
const SEASON={potatoes:[7,8,9,10,11,12,1,2,3],carrots:[7,8,9,10,11,12,1,2,3,4],onions:[8,9,10,11,12,1,2,3,4],garlic:[8,9,10,11,12,1,2,3],cabbage:[7,8,9,10,11,12,1,2,3,4],
  beets:[7,8,9,10,11,12,1,2,3,4],cucumbers:[6,7,8,9],tomatoes:[7,8,9],zucchini:[7,8,9],pepper:[8,9],dill:[6,7,8,9],apples:[8,9,10,11,12,1,2,3],cranberries:[9,10,11,12],oranges:[12,1,2,3]};
const inSeason=k=>(SEASON[k]||[]).includes(new Date().getMonth()+1);
const MONTH_IN=['Sausį','Vasarį','Kovą','Balandį','Gegužę','Birželį','Liepą','Rugpjūtį','Rugsėjį','Spalį','Lapkritį','Gruodį'];
function seasonHtml(){ const ks=Object.keys(SEASON).filter(k=>I[k]&&inSeason(k)); if(!ks.length) return '';
  const m=PI()?MONTH_IN[new Date().getMonth()]:new Date().toLocaleDateString('en-GB',{month:'long'});
  return `<p class="hint season">${ico('leaf')} ${t('seasonNow',m,ks.map(k=>esc(iName(I[k]).toLowerCase())).join(', '))}</p>`; }
/* ================= deals ================= */
function dealInfo(iid,st){ const rec=scrapedRec(iid,st); if(!rec) return null;
  const has=state.cards.includes(st), card=has&&rec.loyalty, o=rec.offer&&(has||!rec.offer.c)&&rec.size?rec.offer:null;
  let now=card?rec.loyalty:rec.price, multi=null;
  if(o){ const each=(o.e!=null?o.e:o.t/o.n)*rec.price/rec.shelf; if(each<now-0.004){ now=each; multi=o; } }
  const was=rec.regular||(card||multi?rec.price:null);
  if(!was||was<=now) return null; return {rec,now,was,pct:Math.round((1-now/was)*100),card:multi?!!multi.c:!!card,multi}; }
function dealItems(stores){ const out=new Set(); for(const k in I){ const b=bestStore(k,stores); if(b.src==='scraped'&&dealInfo(k,b.s)) out.add(k); } return out; }

/* ================= generator ================= */
function pick(w){let tt=0;for(const x of w)tt+=x[1];let r=Math.random()*tt;for(const x of w){r-=x[1];if(r<=0)return x[0];}return w[w.length-1][0];}
/** A new plan for the current settings. @param {{cheap?:boolean}} [opt] @returns {Plan} */
function generate(opt={}){
  const slots=Object.keys(SLOTS).filter(s=>state.slots.includes(s)), days=state.days, twice=cookTwiceOn(), lo=state.useLeftovers;   // always in the order of a day
  const batch=batchOn(), LD=batch?['l','d'].filter(s=>slots.includes(s)):[], inBatch=s=>LD.includes(s);
  // batch dishes must keep; they are cooked on a session day, so the looser of the two time limits applies
  const pools=[...Array(days)].map((_,d)=>Object.fromEntries(slots.map(s=>[s,pool(s,inBatch(s)?null:d,(twice&&s==='d'&&d<days-1)||inBatch(s))])));
  const sameB=sameBreakfastOn()&&slots.includes('b');
  if(sameB){ const bp=breakfastPool(); for(const p of pools) p.b=bp; }
  const fz=batch?{}:placeFreezer(slots,days,twice), cheap=!!opt.cheap, cap=Math.max(2,Math.ceil(days/3)); genMeta={fz,extra:{}};
  const sc=Object.fromEntries(RECIPES.map(r=>[r.id,Math.max(0.02,servingCost(r))]));
  const sets=storeSets(), ovW=lo?0.9:0.35;
  const deals=state.preferDeals?dealItems(state.stores):new Set(), favs=new Set(state.useFavs?state.favs:[]);
  const bonus=Object.fromEntries(RECIPES.map(r=>[r.id,(favs.has(r.id)?2.5:1)*(1+0.6*Object.keys(r.ing).filter(k=>deals.has(k)).length)*(1+0.12*Object.keys(r.ing).filter(inSeason).length)]));
  const nut=Object.fromEntries(RECIPES.map(r=>[r.id,nutrition(r)]));
  // score: more different recipes is better; with "use up leftovers", each € of food left over costs one recipe of variety;
  // with "balanced week", so does each day short of protein or energy and each extra meal on the same starch
  const score=c=>c.variety-(lo?c.ev.waste:0)-c.bal;
  let bestFit=null,cheapest=null; const tops=[];
  for(let a=0;a<1200;a++){
    const alpha=Math.random()*3.5, used=new Set(), counts={}, grid=[];
    for(let d=0;d<days;d++){
      const row={};
      for(const s of slots){
        if(s==='t'&&!treatDay(d)) continue;                          // no treat that day
        if(fz[d+'|'+s]){ row[s]=fz[d+'|'+s]; continue; }            // a meal from the freezer
        if(twice&&s==='l'&&d>0){ row.l=grid[d-1].d; continue; }      // leftovers: no new recipe
        const bh=inBatch(s)&&batchHeadOf(days,LD,d,s); if(bh){ row[s]=bh[0]===d?row[bh[1]]:grid[bh[0]][bh[1]]; continue; }   // from a batch session
        if(sameB&&s==='b'&&d>0){ row.b=grid[0].b; continue; }        // same breakfast every day
        const p=pools[d][s], maxRep=Math.ceil(days/p.length)+(a%3===0?1:0);
        let cand=p.filter(id=>(counts[id]||0)<maxRep&&(d===0||grid[d-1][s]!==id)&&!(inBatch(s)&&Object.values(row).includes(id)));
        if(!cand.length) cand=p;
        const id=pick(cand.map(id=>{const ov=Object.keys(R[id].ing).filter(k=>used.has(k)).length;return [id,Math.pow(1/sc[id],alpha)*(1+ovW*ov)*bonus[id]];}));
        row[s]=id; counts[id]=(counts[id]||0)+1; Object.keys(R[id].ing).forEach(k=>used.add(k));
      }
      grid.push(row);
    }
    const ev=evaluate(grid,sets), variety=Object.keys(counts).length, c={grid,ev,variety,bal:imbalance(grid,nut,twice)};
    if(!cheapest||ev.total<cheapest.ev.total) cheapest=c;
    if(tops.length<8||ev.total<tops[tops.length-1].ev.total){ tops.push(c); tops.sort((x,y)=>x.ev.total-y.ev.total); if(tops.length>8) tops.pop(); }
    if(!cheap&&ev.total<=state.budget&&(!bestFit||score(c)>score(bestFit)+1e-9||(Math.abs(score(c)-score(bestFit))<1e-9&&ev.total<bestFit.ev.total))) bestFit=c;
  }
  if(!bestFit){                                         // nothing fits: polish the cheapest plan meal by meal
    for(const c of tops){ const g=cheapestSearch(c.grid,pools,sets,twice,sameB,fz,cheap?cap:0,LD), ev=evaluate(g,sets);
      if(ev.total<cheapest.ev.total-1e-6) cheapest={grid:g,ev,variety:new Set(g.flatMap(r=>Object.values(r))).size,bal:imbalance(g,nut,twice)}; }
    // remember the cheapest plan found for these settings, so "the cheapest plan" never gets dearer on another try
    const {plan:_p,checked:_c,budget:_b,...rest}=state, key=JSON.stringify([rest,overrides,cheap]), memo=cheapMemo.get(key);
    if(memo){ const mev=evaluate(memo,sets); if(mev.total<cheapest.ev.total-1e-6) cheapest={grid:memo.map(r=>({...r})),ev:mev,variety:new Set(memo.flatMap(r=>Object.values(r))).size,bal:imbalance(memo,nut,twice)}; }
    cheapMemo.set(key,cheapest.grid.map(r=>({...r})));
    const ev=cheapest.ev;
    if(ev.total<=state.budget) bestFit=cheapest;
  }
  const best=bestFit?{...bestFit,fits:true}:{...cheapest,fits:false};
  best.cookTwice=twice; if(batch) best.batch=true; best.start=tomorrowISO(); best.sid=Date.now().toString(36); best.meta={fz,extra:{}}; if(cheap){ best.cheap=true; best.cap=cap; } genMeta=null;
  return best;
}

const sameBreakfastOn=()=>!!state.sameBreakfast&&state.slots.includes('b')&&state.days>1;
function breakfastPool(){ const days=state.days, all=[...Array(days)].map((_,d)=>new Set(pool('b',d,false))), first=[...all[0]];
  const both=first.filter(id=>all.every(st=>st.has(id))); return both.length?both:first; }
function setMeal(grid,d,s,id){                        // one meal changes: keep leftovers and "same breakfast" in step
  if(s==='b'&&sameBreakfastOn()) grid.forEach(r=>{ if('b' in r) r.b=id; }); else grid[d][s]=id;
  if(state.plan&&state.plan.cookTwice!==undefined) syncLeftovers({...state.plan,grid});
  const M=state.plan&&state.plan.meta; if(M&&grid===state.plan.grid){ delete M.fz[d+'|'+s]; delete M.extra[d+'|'+s]; }
}
const cheapMemo=new Map();
function cheapestSearch(grid,pools,sets,twice,sameB,fz={},cap=0,LD=[]){
  grid=grid.map(r=>({...r})); let cur=evaluate(grid,sets).total;
  const copy=(dd,ss)=>LD.length&&!!batchHeadOf(grid.length,LD,dd,ss);          // a batch meal made from an earlier one
  for(let pass=0;pass<6;pass++){ let better=false;
    for(let d=0;d<grid.length;d++) for(const s of Object.keys(grid[d])){
      if((twice&&s==='l'&&d>0)||(sameB&&s==='b'&&d>0)||fz[d+'|'+s]||copy(d,s)) continue;
      for(const id of pools[d][s]){ if(id===grid[d][s]) continue;
        if(cap&&grid.reduce((a,r,dd)=>a+Object.entries(r).filter(([ss,v])=>v===id&&!(twice&&ss==='l'&&dd>0)&&!(sameB&&ss==='b'&&dd>0)&&!copy(dd,ss)).length,0)>=cap) continue;
        const g=grid.map(r=>({...r}));
        if(sameB&&s==='b') g.forEach(r=>r.b=id); else g[d][s]=id;
        if(twice&&s==='d'&&d<g.length-1&&'l' in g[d+1]&&!fz[(d+1)+'|l']) g[d+1].l=id;
        if(LD.length) syncLeftovers({batch:true,grid:g});
        if(state.balanced!==false&&(s==='l'||s==='d')&&stapleOver(g,twice)&&!stapleOver(grid,twice)) continue;   // not a week of pasta
        const tt=evaluate(g,sets).total; if(tt<cur-1e-6){ grid=g; cur=tt; better=true; } } }
    if(!better) break; }
  return grid;
}

/* ================= formatting ================= */
const eur=n=>PI()?n.toFixed(2).replace('.',',')+' €':'€'+n.toFixed(2);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function qty(q,unit){
  const n=x=>PI()?String(x).replace('.',','):String(x);
  if(unit==='g') return q>=1000?n(+(q/1000).toFixed(2))+' kg':Math.round(q)+' g';
  if(unit==='ml') return q>=1000?n(+(q/1000).toFixed(2))+(PI()?' l':' L'):Math.round(q)+' ml';
  return n(+q.toFixed(1))+(PI()?' vnt.':' pcs');
}
function dayLabel(i){const d=dayDate(i);return d.toLocaleDateString(PI()?'lt-LT':'en-GB',{weekday:'short',day:'numeric',month:'short'});}
const storeTag=id=>`<span class="dot" style="background:${S[id].color};width:10px;height:10px;border-radius:50%;display:inline-block"></span> ${S[id].name}`;
function recipeTags(r){
  const tg=[];
  tg.push(`<span class="tag ${r.time<=15?'quick':''}">${ico('clock')} ${r.time} min</span>`);
  tg.push(`<span class="tag ${r.diff===1?'easy':''}" title="${esc(t('diffTip',L(DIFF[r.diff])))}">${ico('hat')} ${L(DIFF[r.diff])}</span>`);
  if(!sideDish(r)) tg.push(`<span class="tag ${r.weight}" title="${esc(t('weightTip',L(WEIGHTS[r.weight])))}">${ico('weight')} ${L(WEIGHTS[r.weight]).split(' ')[0]}</span>`);
  return tg.join('');
}
function peopleText(){
  const a=state.adults,k=state.kids;
  const pa=a?`${a} ${plural(a,['adult','adults','suaugęs','suaugę','suaugusiųjų'])}`:'', pk=k?`${k} ${plural(k,['kid','kids','vaikas','vaikai','vaikų'])}`:'';
  return [pa,pk].filter(Boolean).join(' + ')||(PI()?'niekas':'nobody');
}
const rName=r=>bi(r.en,r.lt);
const rNamePlain=r=>pName(r.en,r.lt);

