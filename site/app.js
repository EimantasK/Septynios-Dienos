// Septynios Dienos – the planner app (loaded by index.html after the data files).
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
const FEEDBACK_GITHUB = '';        // e.g. 'yourname/septynios-dienos' – opens a new GitHub issue
const FEEDBACK_EMAIL = 'support@eimantask.lt';
// Cloudflare Web Analytics token (cookie-free). Not needed if you switch analytics on in the Cloudflare
// dashboard for the domain – then leave it empty.
const CF_ANALYTICS_TOKEN = '';       // token from Cloudflare → Web Analytics → Add site (JS snippet)

/* ================= language ================= */
// Modes: 'en', 'lt', 'en-lt' (English first, Lithuanian second), 'lt-en'.
let LANG = localStorage.getItem('sd_lang') || ((navigator.languages||[navigator.language||'']).some(l=>/^lt\b/i.test(l))?'lt':'en');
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
 kidsHint:['Kids get about 60% of an adult portion.','Vaikams skaičiuojama apie 60 % suaugusiojo porcijos.'], mealsLbl:['Meals','Valgymai'],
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
 srcSome:['Real prices from {0}: {1}.','Tikros kainos nuo {0}: {1}.'], estimates:['estimates','apytikslės'],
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
 privacy:['No cookies or accounts. Plans and settings stay on this device; shared lists and suggestions are kept on the site’s server.','Jokių slapukų ir paskyrų. Planai ir nustatymai lieka šiame įrenginyje; bendrinami sąrašai ir pasiūlymai saugomi svetainės serveryje.'], privacyLink:['Privacy','Privatumas'],
 chTitle:['Biggest price changes (30 days)','Didžiausi kainų pokyčiai (30 d.)'], chUp:['Got dearer','Pabrango'], chDown:['Got cheaper','Atpigo'],
 chNone:['Price changes will show here once a few days of prices are collected (tracking started {0}).','Pokyčiai atsiras, kai bus surinkta kelių dienų kainų (stebima nuo {0}).'],
 chFlat:['No price changes in the last 30 days.','Per 30 d. kainos nesikeitė.'],
 kuciosLink:['Kūčios dishes and prices →','Kūčių patiekalai ir kainos →'],
 cheapLink:['Cheapest recipes →','Pigiausi receptai →'],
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
 minorSave:['Offers save {0}','Akcijos sutaupo {0}'], minorWaste:['Food left over worth {0}','Liks maisto už {0}'], minorKcal:['≈{0} kcal per adult a day','≈{0} kcal suaugusiajam per dieną'],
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
const SLOTS = {b:['Breakfast','Pusryčiai'],l:['Lunch','Pietūs'],d:['Dinner','Vakarienė'],s:['Snack','Užkandis']};
const ALLERGENS = {gluten:['Gluten','Glitimas'],milk:['Milk / lactose','Pienas / laktozė'],egg:['Eggs','Kiaušiniai'],fish:['Fish','Žuvis'],nuts:['Nuts','Riešutai'],soy:['Soy','Soja'],mustard:['Mustard','Garstyčios']};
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
const KID = 0.6;
// Owner tools (corrections.json download) show only when run locally or opened with ?admin
const OWNER=['localhost','127.0.0.1'].includes(location.hostname)||new URLSearchParams(location.search).has('admin');

/* ================= storage ================= */
const LS = (k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}};
let overrides = LS('sd_prices',{});
let corr = LS('sd_corrections',{reject:{},confirm:{}});
const state = Object.assign({
  stores:['lidl','maxima','rimi','iki'], maxStores:0, cards:[], budget:60, days:7, adults:1, kids:0,
  slots:['b','l','d'], timeWk:0, timeWe:0, maxDiff:3, weights:['light','medium','heavy'], cookTwice:false, useLeftovers:true,
  restrict:[], allergies:[], equip:['stove','oven','microwave'], dislikes:[], have:[], hidden:[],
  haveQty:{}, extras:{}, favs:[], preferDeals:false, useFavs:true, buyMode:'amount', pins:{}, sameBreakfast:false,
  members:[], freezer:[], swaps:{}, watch:[], monthBudget:0
}, LS('sd_settings',{}));
if(state.mode){ if(state.mode==='single'&&!state.maxStores) state.maxStores=1; delete state.mode; }   // older settings
if(state.maxTime!=null){ if(!state.timeWk&&!state.timeWe){state.timeWk=state.maxTime;state.timeWe=state.maxTime;} delete state.maxTime; }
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
function bestStore(iid,stores){ // a real price beats an estimate
  const infos=stores.map(s=>({s,...priceInfo(iid,s)}));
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

/* ================= recipe filters ================= */
function tomorrowISO(){const d=new Date();d.setDate(d.getDate()+1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');}
function dayDate(i){const d=new Date(((state.plan&&state.plan.start)||tomorrowISO())+'T12:00:00');d.setDate(d.getDate()+i);return d;}
const isWeekend=i=>[0,6].includes(dayDate(i).getDay());
// cooking-time limit for a day (0 = no limit); with no day given, the looser of the two
function timeLimit(day){ if(day!=null) return isWeekend(day)?state.timeWe:state.timeWk; return (!state.timeWk||!state.timeWe)?0:Math.max(state.timeWk,state.timeWe); }
function recipeProblems(r,skipHidden,day){
  const out=[];
  if(!skipHidden&&state.hidden.includes(r.id)) out.push(t('hiddenByYou'));
  for(const g of r.eq) if(!g.some(e=>state.equip.includes(e))) out.push(t('needs',g.map(e=>PI()?(EQUIP_GEN[e]||L(EQUIP[e]).toLowerCase()):L(EQUIP[e]).toLowerCase()).join(t('or'))));
  const lim=timeLimit(day); if(lim && r.time>lim) out.push(t('tooSlow'));
  if(r.diff>state.maxDiff) out.push(t('tooHard'));
  if(!r.slots.includes('s') && !state.weights.includes(r.weight)) out.push(L(WEIGHTS[r.weight]).toLowerCase());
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
const cookTwiceOn=()=>state.cookTwice&&state.slots.includes('l')&&state.slots.includes('d');
// lunch on day d is yesterday's dinner
const fzAt=(P,c)=>!!(P.meta&&P.meta.fz&&P.meta.fz[c]);
const isLeftoverLunch=(P,d,s)=>P.cookTwice&&s==='l'&&d>0&&!fzAt(P,d+'|l');
const feedsLunch=(P,d,s)=>P.cookTwice&&s==='d'&&d<P.grid.length-1&&!fzAt(P,(d+1)+'|l');
function syncLeftovers(P){ if(!P.cookTwice) return; for(let d=1;d<P.grid.length;d++) if(!fzAt(P,d+'|l')) P.grid[d].l=P.grid[d-1].d; }
const isVeg=r=>!Object.keys(r.ing).some(k=>I[k].kind.some(x=>['pork','beef','poultry','fish'].includes(x)));
const servings=()=>membersOn()?memberServings():state.adults+state.kids*KID;

/* ================= costing ================= */
function needs(grid){
  const n={},sv=servings(),M=curMeta();
  grid.forEach((row,d)=>{ for(const s in row){ const c=d+'|'+s; if(M.fz[c]) continue; const r=R[row[s]], f=sv*(1+(M.extra[c]||0)); for(const k in r.ing) n[k]=(n[k]||0)+r.ing[k]*f; } });
  for(const k in state.extras||{}) if(I[k]) n[k]=(n[k]||0)+state.extras[k];   // bought from Deals, on top of the meals
  return n;
}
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
    // cheapest shop for the amount needed, buying whole packs of the size each shop actually sells
    const pin=(state.pins||{})[k], it=I[k], opts=(stores.includes(pin)?[pin]:stores).flatMap(s=>priceOptions(k,s).map(x=>({s,...x}))), real=opts.filter(x=>x.src!=='estimate');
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
function nutrition(r,f=1){ let kc=0,pr=0; for(const k in r.ing){ const it=I[k], m=it.unit==='pcs'?1:0.01; kc+=(it.kcal||0)*r.ing[k]*m*f; pr+=(it.prot||0)*r.ing[k]*m*f; } return {kc,pr}; }
const fmtInt=n=>Math.round(n).toLocaleString(PI()?'lt-LT':'en-GB');
function dayNutrition(row){ let kc=0,pr=0; for(const s in row){ const n=nutrition(R[row[s]]); kc+=n.kc; pr+=n.pr; } return {kc,pr}; }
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
function generate(opt={}){
  const slots=state.slots.filter(s=>SLOTS[s]), days=state.days, twice=cookTwiceOn(), lo=state.useLeftovers;
  const pools=[...Array(days)].map((_,d)=>Object.fromEntries(slots.map(s=>[s,pool(s,d,twice&&s==='d'&&d<days-1)])));
  const sameB=sameBreakfastOn()&&slots.includes('b');
  if(sameB){ const bp=breakfastPool(); for(const p of pools) p.b=bp; }
  const fz=placeFreezer(slots,days,twice), cheap=!!opt.cheap, cap=Math.max(2,Math.ceil(days/3)); genMeta={fz,extra:{}};
  const sc=Object.fromEntries(RECIPES.map(r=>[r.id,Math.max(0.02,servingCost(r))]));
  const sets=storeSets(), ovW=lo?0.9:0.35;
  const deals=state.preferDeals?dealItems(state.stores):new Set(), favs=new Set(state.useFavs?state.favs:[]);
  const bonus=Object.fromEntries(RECIPES.map(r=>[r.id,(favs.has(r.id)?2.5:1)*(1+0.6*Object.keys(r.ing).filter(k=>deals.has(k)).length)]));
  // score: more different recipes is better; with "use up leftovers", each € of food left over costs one recipe of variety
  const score=c=>c.variety-(lo?c.ev.waste:0);
  let bestFit=null,cheapest=null; const tops=[];
  for(let a=0;a<1200;a++){
    const alpha=Math.random()*3.5, used=new Set(), counts={}, grid=[];
    for(let d=0;d<days;d++){
      const row={};
      for(const s of slots){
        if(fz[d+'|'+s]){ row[s]=fz[d+'|'+s]; continue; }            // a meal from the freezer
        if(twice&&s==='l'&&d>0){ row.l=grid[d-1].d; continue; }      // leftovers: no new recipe
        if(sameB&&s==='b'&&d>0){ row.b=grid[0].b; continue; }        // same breakfast every day
        const p=pools[d][s], maxRep=Math.ceil(days/p.length)+(a%3===0?1:0);
        let cand=p.filter(id=>(counts[id]||0)<maxRep&&(d===0||grid[d-1][s]!==id));
        if(!cand.length) cand=p;
        const id=pick(cand.map(id=>{const ov=Object.keys(R[id].ing).filter(k=>used.has(k)).length;return [id,Math.pow(1/sc[id],alpha)*(1+ovW*ov)*bonus[id]];}));
        row[s]=id; counts[id]=(counts[id]||0)+1; Object.keys(R[id].ing).forEach(k=>used.add(k));
      }
      grid.push(row);
    }
    const ev=evaluate(grid,sets), variety=Object.keys(counts).length, c={grid,ev,variety};
    if(!cheapest||ev.total<cheapest.ev.total) cheapest=c;
    if(tops.length<8||ev.total<tops[tops.length-1].ev.total){ tops.push(c); tops.sort((x,y)=>x.ev.total-y.ev.total); if(tops.length>8) tops.pop(); }
    if(!cheap&&ev.total<=state.budget&&(!bestFit||score(c)>score(bestFit)+1e-9||(Math.abs(score(c)-score(bestFit))<1e-9&&ev.total<bestFit.ev.total))) bestFit=c;
  }
  if(!bestFit){                                         // nothing fits: polish the cheapest plan meal by meal
    for(const c of tops){ const g=cheapestSearch(c.grid,pools,sets,twice,sameB,fz,cheap?cap:0), ev=evaluate(g,sets);
      if(ev.total<cheapest.ev.total-1e-6) cheapest={grid:g,ev,variety:new Set(g.flatMap(r=>Object.values(r))).size}; }
    // remember the cheapest plan found for these settings, so "the cheapest plan" never gets dearer on another try
    const {plan:_p,checked:_c,budget:_b,...rest}=state, key=JSON.stringify([rest,overrides,cheap]), memo=cheapMemo.get(key);
    if(memo){ const mev=evaluate(memo,sets); if(mev.total<cheapest.ev.total-1e-6) cheapest={grid:memo.map(r=>({...r})),ev:mev,variety:new Set(memo.flatMap(r=>Object.values(r))).size}; }
    cheapMemo.set(key,cheapest.grid.map(r=>({...r})));
    const ev=cheapest.ev;
    if(ev.total<=state.budget) bestFit=cheapest;
  }
  const best=bestFit?{...bestFit,fits:true}:{...cheapest,fits:false};
  best.cookTwice=twice; best.start=tomorrowISO(); best.sid=Date.now().toString(36); best.meta={fz,extra:{}}; if(cheap){ best.cheap=true; best.cap=cap; } genMeta=null;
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
function cheapestSearch(grid,pools,sets,twice,sameB,fz={},cap=0){
  grid=grid.map(r=>({...r})); let cur=evaluate(grid,sets).total;
  for(let pass=0;pass<6;pass++){ let better=false;
    for(let d=0;d<grid.length;d++) for(const s of Object.keys(grid[d])){
      if((twice&&s==='l'&&d>0)||(sameB&&s==='b'&&d>0)||fz[d+'|'+s]) continue;
      for(const id of pools[d][s]){ if(id===grid[d][s]) continue;
        if(cap&&grid.reduce((a,r,dd)=>a+Object.entries(r).filter(([ss,v])=>v===id&&!(twice&&ss==='l'&&dd>0)&&!(sameB&&ss==='b'&&dd>0)).length,0)>=cap) continue;
        const g=grid.map(r=>({...r}));
        if(sameB&&s==='b') g.forEach(r=>r.b=id); else g[d][s]=id;
        if(twice&&s==='d'&&d<g.length-1&&'l' in g[d+1]&&!fz[(d+1)+'|l']) g[d+1].l=id;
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
  if(!r.slots.includes('s')) tg.push(`<span class="tag ${r.weight}" title="${esc(t('weightTip',L(WEIGHTS[r.weight])))}">${ico('weight')} ${L(WEIGHTS[r.weight]).split(' ')[0]}</span>`);
  return tg.join('');
}
function peopleText(){
  const a=state.adults,k=state.kids;
  const pa=a?`${a} ${plural(a,['adult','adults','suaugęs','suaugę','suaugusiųjų'])}`:'', pk=k?`${k} ${plural(k,['kid','kids','vaikas','vaikai','vaikų'])}`:'';
  return [pa,pk].filter(Boolean).join(' + ')||(PI()?'niekas':'nobody');
}
const rName=r=>bi(r.en,r.lt);
const rNamePlain=r=>pName(r.en,r.lt);

/* ================= language bar + static text ================= */
function renderLangBar(){
  const base=LANG.split('-')[0], mixed=MIXED();
  $('#langbar').innerHTML=
    `<select class="langsel" id="langSel" aria-label="${esc(t('langLabel'))}">${[['lt','Lietuvių'],['en','English'],['lt-en',t('langLtEn')],['en-lt',t('langEnLt')]].map(([v,l])=>`<option value="${v}" ${LANG===v?'selected':''}>${l}</option>`).join('')}</select>`;
  $('#langSel').onchange=e=>{ LANG=e.target.value; localStorage.setItem('sd_lang',LANG); applyLang(); $('#langSel').focus(); };
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-lang]'); if(!b) return;
  const v=b.dataset.lang, base=LANG.split('-')[0];
  LANG = v==='mixed' ? (MIXED()?LANG:(base==='lt'?'lt-en':'en-lt')) : v==='flip' ? (LANG==='en-lt'?'lt-en':'en-lt') : v;
  localStorage.setItem('sd_lang',LANG); applyLang();
});
function fillSelect(sel,opts,val){ $(sel).innerHTML=opts.map(([v,lab])=>`<option value="${v}">${lab}</option>`).join(''); if(val!=null) $(sel).value=val; }
function applyLang(){
  document.documentElement.lang=PI()?'lt':'en';
  document.title=PI()?'Septynios Dienos – biudžetinis mitybos planuotojas':'Septynios Dienos — budget meal planner for Lithuanian stores';
  document.querySelectorAll('[data-t]').forEach(el=>el.innerHTML=el.dataset.ts?`<span class="lg">${t(el.dataset.t)}</span><span class="sh">${t(el.dataset.ts)}</span>`:t(el.dataset.t));
  document.querySelectorAll('[data-tp]').forEach(el=>el.placeholder=t(el.dataset.tp));
  document.querySelectorAll('[data-ta]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.ta)));
  renderQuick();
  $('nav [data-tab=deals]').insertAdjacentHTML('afterbegin',ico('tag')+' '); $('nav [data-tab=xmas]').insertAdjacentHTML('afterbegin',ico('tree')+' ');
  const times=[[0,t('any')],[15,'15 min'],[30,'30 min'],[45,'45 min'],[60,t('hour1')]];
  fillSelect('#timeWk',times,state.timeWk); fillSelect('#timeWe',times,state.timeWe);
  fillSelect('#maxStores',[[0,t('storesAny')],[1,t('stores1')],[2,t('storesN',2)],[3,t('storesN',3)]],state.maxStores);
  fillSelect('#maxDiff',[[3,t('any')],[2,t('easyMed')],[1,t('easyOnly')]],state.maxDiff);
  const rs=$('#recShow').value||'fit', so=$('#recSort').value||'name';
  fillSelect('#recShow',[['all',t('showAll')],['fit',t('showFit')],['favs',t('showFavs')],['hidden',t('showHidden')],['mine',t('showMine')]],rs);
  fillSelect('#recSort',[['name',t('sortName')],['time',t('sortTime')],['cost',t('sortCost')]],so);
  renderLangBar(); renderSettings(); renderSourceInfo(); renderFresh(); setTimeout(navHint,50); renderXmasCount();
  if(state.plan) renderResults(); else $('#results').innerHTML=`<div class="card empty">${t('startHint')}</div>`;
  if($('#view-recipes').style.display!=='none') renderRecipes();
  if($('#view-prices').style.display!=='none') renderPrices();
  if($('#view-xmas').style.display!=='none') renderXmas();
  if($('#view-deals').style.display!=='none') renderDeals();
  renderStale();

  if($('#modalBg').classList.contains('show')) closeModal();
}

/* ================= settings UI ================= */
function chip(label,on,attrs,cls=''){return `<button type="button" class="chip ${cls} ${on?'on':''}" ${attrs}>${label}</button>`;}
function renderSettings(){
  $('#storeChips').innerHTML=STORES.map(s=>chip(`<span class="dot" style="background:${s.color}"></span>${s.name}`,state.stores.includes(s.id),`data-list="stores" data-v="${s.id}"`)).join('');
  $('#cardChips').innerHTML=STORES.filter(s=>s.card).map(s=>chip(`${s.name} · ${L(s.card)}`,state.cards.includes(s.id),`data-list="cards" data-v="${s.id}"`)).join('');
  $('#slotChips').innerHTML=Object.entries(SLOTS).map(([k,v])=>chip(L(v),state.slots.includes(k),`data-list="slots" data-v="${k}"`)).join('');
  $('#weightChips').innerHTML=Object.entries(WEIGHTS).map(([k,v])=>chip(L(v),state.weights.includes(k),`data-list="weights" data-v="${k}"`)).join('');
  $('#restrictChips').innerHTML=Object.entries(RESTRICT).map(([k,v])=>chip(L(v),state.restrict.includes(k),`data-list="restrict" data-v="${k}"`)).join('');
  $('#allergyChips').innerHTML=Object.entries(ALLERGENS).map(([k,v])=>chip(L(v),state.allergies.includes(k),`data-list="allergies" data-v="${k}"`,'bad')).join('');
  $('#eqChips').innerHTML=Object.entries(EQUIP).map(([k,v])=>chip(L(v),state.equip.includes(k),`data-list="equip" data-v="${k}"`)).join('');
  renderIngredientChips('dislikes','#dislikeChips','#dislikeFilter','bad');
  renderIngredientChips('have','#haveChips','#haveFilter','have');
  ['budget','days','adults','kids'].forEach(k=>$('#'+k).value=state[k]);
  renderMembers(); { const fzb=$('#freezerBox'); if(fzb) fzb.innerHTML=freezerHtml(); }
  $('#timeWk').value=state.timeWk; $('#timeWe').value=state.timeWe; $('#maxDiff').value=state.maxDiff; $('#maxStores').value=state.maxStores;
  fillSelect('#buyMode',[['amount',t('buyAmount')],['unit',t('buyUnit')]],state.buyMode);
  $('#buyModeHint').textContent=t(state.buyMode==='unit'?'buyUnitHint':'buyAmountHint');
  $('#cookTwice').checked=state.cookTwice; $('#useLeftovers').checked=state.useLeftovers; $('#sameBreakfast').checked=!!state.sameBreakfast;
  $('#preferDeals').checked=state.preferDeals; $('#useFavs').checked=state.useFavs;
  renderHaveQty();
  renderSummaries();
  if($('#heroBudget')) renderHero();
}
function renderHaveQty(){
  const box=$('#haveQtyList'); if(!box) return;
  if(!state.have.length){ box.innerHTML=''; return; }
  box.innerHTML=`<p class="hint" style="margin:6px 0 4px">${t('haveHintQty')}</p>`+state.have.filter(k=>I[k]).map(k=>{const it=I[k];
    return `<div class="haverow"><span class="nm">${esc(iName(it))}</span><input type="number" min="0" step="any" data-haveqty="${k}" value="${state.haveQty[k]>0?state.haveQty[k]:''}" placeholder="${esc(t('havePlenty'))}" title="${esc(t('havePlenty'))}"><span>${unitLbl(it.unit)}</span><button data-haverm="${k}" title="${esc(t('remove'))}">✕</button></div>`;}).join('');
}
document.addEventListener('change',e=>{ const q=e.target.closest('[data-haveqty]'); if(!q) return;
  const v=parseFloat(q.value); if(v>0) state.haveQty[q.dataset.haveqty]=v; else delete state.haveQty[q.dataset.haveqty];
  save(); renderSummaries(); if(state.plan) renderResults(); });
document.addEventListener('click',e=>{ const b=e.target.closest('[data-haverm]'); if(!b) return;
  state.have=state.have.filter(x=>x!==b.dataset.haverm); delete state.haveQty[b.dataset.haverm]; save(); renderSettings(); if(state.plan) renderResults(); });
function renderIngredientChips(list,box,filterSel,cls){
  const f=($(filterSel).value||'').toLowerCase(); let html='',c='';
  for(const it of ITEMS){
    if(f && !(it.name+' '+it.lt).toLowerCase().includes(f) && !state[list].includes(it.id)) continue;
    if(it.cat!==c){c=it.cat;html+=`<div class="chipgroup">${esc(cat(c))}</div>`;}
    html+=chip(bi(it.name,it.lt,{inline:true}),state[list].includes(it.id),`data-list="${list}" data-v="${it.id}" title="${esc(PI()?it.name:it.lt)}"`,cls);
  }
  $(box).innerHTML=html;
}
function renderSummaries(){
  $('#sumShops').textContent=(state.stores.map(s=>S[s].name).join(', ')||t('none'))+(state.maxStores&&state.maxStores<state.stores.length?` · ≤${state.maxStores}`:'');
  $('#sumPlan').textContent=`${state.days} ${plural(state.days,['day','days','diena','dienos','dienų'])} · ${peopleText()}`;
  const tl=state.timeWk===state.timeWe?(state.timeWk?`≤${state.timeWk} min`:''):`≤${state.timeWk||'∞'} / ${state.timeWe||'∞'} min`;
  const st=[tl,state.maxDiff<3?(state.maxDiff===1?t('easy'):t('easyMedS')):'',state.weights.length<3?state.weights.map(w=>L(WEIGHTS[w]).split(' ')[0].toLowerCase()).join('/'):''].filter(Boolean);
  $('#sumStyle').textContent=st.join(' · ')||t('anyStyle');
  $('#sumDiet').textContent=[...state.restrict.map(r=>L(RESTRICT[r])),...state.allergies.map(a=>t('noX',L(ALLERGENS[a]).split(' ')[0].toLowerCase()))].join(', ')||t('none');
  $('#sumEq').textContent=t('ofN',state.equip.length,Object.keys(EQUIP).length);
  $('#sumDislike').textContent=state.dislikes.length?t('nItems',state.dislikes.length):t('none');
  $('#sumHave').textContent=state.have.length?t('nItems',state.have.length):t('none');
  const parts=state.slots.map(s=>{const n=pool(s).length;return `${L(SLOTS[s])} <b class="${n?'':'zero'}">${n}</b>`;});
  $('#pools').innerHTML=parts.length?t('fitPools',parts.join(' · ')):`<span class="zero">${t('pickMeal')}</span>`;
}
document.addEventListener('click',e=>{
  const c=e.target.closest('.chip[data-list]'); if(!c) return;
  const list=c.dataset.list, v=c.dataset.v, arr=state[list], i=arr.indexOf(v);
  i>=0?arr.splice(i,1):arr.push(v);
  if(list==='restrict'&&v==='vegan'&&arr.includes('vegan')&&!arr.includes('vegetarian')) arr.push('vegetarian');
  c.classList.toggle('on'); if(list==='have'){ if(!arr.includes(v)) delete state.haveQty[v]; renderHaveQty(); } save(); renderSummaries();
  if(['restrict','allergies'].includes(list)) renderSettings();
  if(list==='cards'&&state.plan) renderResults();
});
['dislike','have'].forEach(n=>$(`#${n}Filter`).addEventListener('input',()=>renderIngredientChips(n==='dislike'?'dislikes':'have',`#${n}Chips`,`#${n}Filter`,n==='dislike'?'bad':'have')));
function readForm(){
  const int=(id,lo,hi,def)=>{const v=Math.round(+$('#'+id).value);return isNaN(v)?def:Math.min(hi,Math.max(lo,v));};
  const braw=String($('#budget').value).trim(), bv=+braw;
  if(braw===''||!(bv>=1)){ budgetError(); $('#budget').value=state.budget; } else { state.budget=Math.round(bv*100)/100; hideBudgetError(); }
  state.days=int('days',1,14,7); state.adults=int('adults',0,10,1); state.kids=int('kids',0,10,0);
  state.timeWk=+$('#timeWk').value; state.timeWe=+$('#timeWe').value; state.maxDiff=+$('#maxDiff').value;
  state.maxStores=+$('#maxStores').value; state.cookTwice=$('#cookTwice').checked; state.useLeftovers=$('#useLeftovers').checked;
  state.preferDeals=$('#preferDeals').checked; state.useFavs=$('#useFavs').checked; state.sameBreakfast=$('#sameBreakfast').checked;
  state.buyMode=$('#buyMode').value==='unit'?'unit':'amount'; $('#buyModeHint').textContent=t(state.buyMode==='unit'?'buyUnitHint':'buyAmountHint');
  syncMemberCounts(); ['days','adults','kids'].forEach(k=>$('#'+k).value=state[k]);
  save(); renderSummaries();
}
$('#buyMode').addEventListener('change',()=>{ readForm(); if(state.plan) renderResults(); if($('#view-xmas').style.display!=='none') renderXmas(); });
['budget','days','adults','kids','timeWk','timeWe','maxDiff','maxStores','cookTwice','useLeftovers','preferDeals','useFavs','buyMode','sameBreakfast'].forEach(id=>$('#'+id).addEventListener('change',readForm));

/* ================= results ================= */
function run(opt={}){
  readForm();
  const el=$('#results');
  const fail=msg=>{el.innerHTML=`<div class="card empty">${msg}</div>`;};
  if(!state.stores.length) return fail(t('errStore'));
  if(!state.slots.length) return fail(t('errSlot'));
  if(servings()<=0) return fail(t('errPeople'));
  const empty=state.slots.filter(s=>!pool(s).length);
  if(empty.length) return fail(t('errEmpty',empty.map(s=>L(SLOTS[s]).toLowerCase()).join(t('or'))));
  for(let d=0;d<state.days;d++){                      // a slot may be empty only on weekdays (shorter time limit)
    const twice=cookTwiceOn();
    const e=state.slots.filter(s=>!(twice&&s==='l'&&d>0)&&!pool(s,d,twice&&s==='d'&&d<state.days-1).length);
    if(e.length) return fail(t('emptyDay',e.map(s=>L(SLOTS[s]).toLowerCase()).join(t('or')),t(isWeekend(d)?'onWeekends':'onWeekdays')));
  }
  const old=state.plan, carried=old&&planOver(old)&&shoppedEnough(old)?carryLeftovers(old):null;
  newWeekOwnItems(); state.checked.clear(); state.plan=null; state.plan=generate(opt); renderResults();
  if(carried&&carried.n){ renderSettings(); renderResults(); lastCarry=carried.n; setTimeout(()=>{ if(!lastCarry) return; toast(t('autoCarry',lastCarry),t('undoBtn'),()=>{ restoreKitchen(carried.before); renderSettings(); renderResults(); }); lastCarry=0; },0); }
}
let oneMemo=null;
function renderResults(){
  const el=$('#results'), P=state.plan; if(!P) return;
  const ev=evaluate(P.grid); applyPackAdj(ev,P); P.ev=ev;
  const slots=Object.keys(P.grid[0]), over=ev.total>state.budget;
  let h=alertsHtml();
  if(!localStorage.getItem('sd_intro')&&(+localStorage.getItem('sd_visits')||0)<3){ localStorage.setItem('sd_new1','1'); h+=`<div class="intro" id="introCard">${ico('sparkle')}<span><b>${t('introTitle')}</b>${t('introText')}</span><button class="x" id="introX" aria-label="${esc(t('dismiss'))}">✕</button></div>`; }
  else if(!localStorage.getItem('sd_new1')) h+=whatsNewHtml();
  const kcal=fmtInt(P.grid.reduce((a,row)=>a+dayNutrition(row).kc,0)/P.grid.length), prot=fmtInt(P.grid.reduce((a,row)=>a+dayNutrition(row).pr,0)/P.grid.length);
  h+=`<div class="keys">
    <div class="stat till"><div class="k">${ico('cart')} ${t('stTotal')}</div><div class="v">${eur(ev.total)}</div><small>${t('stTillSub')}</small></div>
    <div class="stat used"><div class="k">${ico('stew')} ${t('stUsed')}</div><div class="v">${eur(Math.max(0,ev.total-ev.waste))}</div>
      <div class="bar" role="img" aria-label="${esc(t('stUsedBar',Math.round(Math.max(0,ev.total-ev.waste)/Math.max(ev.total,0.01)*100)+' %'))}"><i style="width:${Math.min(100,Math.max(0,ev.total-ev.waste)/Math.max(ev.total,0.01)*100)}%"></i></div><small>${t('stUsedSub',eur(ev.waste))}</small></div>
    <div class="stat"><div class="k">${over?t('stOver'):t('stLeft')}</div><div class="v" style="color:${over?'var(--warn)':'var(--accent)'}">${eur(Math.abs(state.budget-ev.total))}</div>
      <div class="bar ${over?'over':''}" role="img" aria-label="${esc(eur(ev.total)+' / '+eur(state.budget))}"><i style="width:${Math.min(100,ev.total/state.budget*100)}%"></i></div><small>${t(over?'overBy':'ofBudget',eur(state.budget))}</small></div>
    <div class="stat"><div class="k">${t('stPerDay')}</div><div class="v">${eur(ev.total/Math.max(servings(),0.6)/P.grid.length)}</div><small>${t('stPerDaySub')}</small></div>
  </div>
  <div class="minor">${ev.save>0.005?`<span>${ico('tag')} ${t('minorSave',`<b>${eur(ev.save)}</b>`)}</span>`:''}<span title="${esc(t('nutNote'))}">${ico('flame')} ${t('minorKcal',`<b>${kcal}</b>`)} · ${t('minorProt',`<b>${prot}</b>`)}</span></div>`;
  if(ev.set.length>1){ const key=JSON.stringify([P.grid,state.stores,state.have,state.haveQty,state.extras,state.cards,state.buyMode,servings(),Object.keys(overrides).length]);
    if(!oneMemo||oneMemo.k!==key) oneMemo={k:key,v:state.stores.map(st=>({st,tt:evaluate(P.grid,[[st]]).total})).sort((a,b)=>a.tt-b.tt)[0]}; const one=oneMemo.v;
    if(one) h+=`<div class="minor" style="margin-top:-6px"><span>${ico('store')} ${one.tt-ev.total>0.005?t('oneShopMore',S[one.st].name,`<b>${eur(one.tt-ev.total)}</b>`):t('oneShopSame',S[one.st].name)}</span></div>`; }
  if(over) h+=`<div class="alert">${t('overMsg',eur(state.budget))}</div>`;
  else if(ev.limited) h+=`<div class="ok">${ev.set.length===1?t('singleMsg',S[ev.set[0]].name):t('shopsFor',ev.set.map(x=>S[x].name).join(' + '))}</div>`;
  if(P.cheap) h+=`<div class="ok">${t('cheapNote',P.cap)}</div>`;
  h+=monthCardHtml(shopEv());
  h+=`<div class="grid2"><div class="card">
    <div class="toolbar"><h2>${t('planFor',peopleText())}</h2>
      <div class="acts2"><button class="btn ghost ib" id="regen">${ico('refresh')} ${t('newPlan').replace(/^↻\s*/,'')}</button><button class="btn ghost ib" id="pShare" title="${esc(t('sharePlan'))}" aria-label="${esc(t('sharePlan'))}">${ico('share')}<span class="lbl">${t('sharePlan')}</span></button>${moreMenu([['pQR','qr','qrBtn'],['pSave','bookmark','savePlan'],['pPlans','folder','myPlans'],['pCal','calendar','calBtn'],['pPrint','print','printWeek']])}</div></div>
    <p class="hint" style="margin:-4px 0 10px">${t('planHint')}</p><div class="planx"><button class="btn small ghost" id="pCheap">${ico('tag')} ${t('cheapBtn')}</button><button class="btn small ghost" id="pBatch">${ico('stew')} ${t('batchBtn')}</button></div><div class="days">`;
  P.grid.forEach((row,d)=>{
    const dd=dayDate(d), wd=dd.toLocaleDateString(PI()?'lt-LT':'en-GB',{weekday:'long'}), dm=dd.toLocaleDateString(PI()?'lt-LT':'en-GB',{month:'numeric',day:'numeric'});
    h+=`<div class="dcard ${isWeekend(d)?'we':''}"><h4><span>${esc(wd)} · ${esc(dm)}</span><small title="${esc(t('nutNote'))}">${t('nutDayP',fmtInt(dayNutrition(row).kc),fmtInt(dayNutrition(row).pr))}</small></h4>`;
    for(const s of slots){const r=R[row[s]];
      if(isLeftoverLunch(P,d,s)){ h+=`<div class="meal lo" data-d="${d}" data-s="${s}" role="button" tabindex="0"><span class="ic t-lo" aria-hidden="true">${ico('refresh')}</span><span class="mt"><span class="sl">${L(SLOTS[s])} · ${t('loLunch')}</span><b>${rName(r)}</b></span></div>`; continue; }
      h+=`<div class="meal" data-d="${d}" data-s="${s}" role="button" tabindex="0">${mealTile(r)}<span class="mt"><span class="sl">${L(SLOTS[s])}</span><b>${rName(r)}</b><span class="tags"><span class="tag ${r.time<=15?'quick':''}">${ico('clock')} ${r.time} min</span>${feedsLunch(P,d,s)?'<span class="tag" title="'+esc(t('cookDouble'))+'">×2</span>':''}${curMeta().fz[d+'|'+s]?'<span class="tag fz">'+ico('snow')+' '+t('fromFreezer')+'</span>':''}${curMeta().extra[d+'|'+s]?'<span class="tag fz">'+ico('snow')+' '+t('freezeTag')+'</span>':''}</span></span><span class="cost" title="${esc(t('costUsed'))}">${eur(curMeta().fz[d+'|'+s]?0:servingCost(r)*(feedsLunch(P,d,s)?2:1)*(1+(curMeta().extra[d+'|'+s]||0)))}</span><button class="swap" data-swap="${d}|${s}" title="${esc(t('swapQuick'))}" aria-label="${esc(t('swapQuick'))}: ${esc(rName(r).replace(/<[^>]+>/g,''))}">${ico('refresh')}</button></div>`;}
    h+='</div>';
  });
  h+=`</div></div>${renderShop(shopEv())}</div>`;
  el.innerHTML=h;
  $('#regen').onclick=()=>{ snapPlan(); run(); if(state.plan) offerUndo(); };
  const nItems=ev.lines.length+(state.ownItems||[]).filter(o=>!state.checked.has('o:'+o.id)).length; $('#listbar').innerHTML=`<span>${ico('cart')} ${t('listBar',nItems)}</span><span>${eur(ev.total)} →</span>`; $('#listbar').classList.toggle('show',nItems>0);
  $('#pShare').onclick=sharePlan; $('#pCal').onclick=downloadIcs; $('#pPrint').onclick=printWeek; $('#pCheap').onclick=()=>{ snapPlan(); run({cheap:true}); if(state.plan) offerUndo(); }; $('#pBatch').onclick=()=>openBatch(); $('#pQR').onclick=openQR;
  if($('#introX')) $('#introX').onclick=()=>{ localStorage.setItem('sd_intro','1'); $('#introCard').remove(); }; $('#pSave').onclick=()=>openPlans(true); $('#pPlans').onclick=()=>openPlans(false);
  persistPlan(); liveMaybeUpdate();
  el.querySelectorAll('.meal').forEach(m=>{ const open=()=>{const d=+m.dataset.d,s=m.dataset.s; isLeftoverLunch(P,d,s)?openMeal(d-1,'d',null,d):openMeal(d,s);};
    m.onclick=e=>{ if(e.target.closest('.swap')) return; open(); };
    m.onkeydown=e=>{ if((e.key==='Enter'||e.key===' ')&&e.target===m){ e.preventDefault(); open(); } }; });
  el.querySelectorAll('[data-swap]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const [d,s]=b.dataset.swap.split('|'); quickSwap(+d,s); });
}
// Shopping-list names: when English is first, also show the Lithuanian shelf name (useful in the shop).
const shopName=it=>MIXED()?bi(it.name,it.lt,{inline:true}):PI()?esc(it.lt):`${esc(it.name)} <span class="q">· ${esc(it.lt)}</span>`;
function usage(P){ // ingredient -> [[day, slot], ...] (cooked meals only)
  const u={}; P.grid.forEach((row,d)=>{for(const s in row){ if(isLeftoverLunch(P,d,s)) continue; for(const k in R[row[s]].ing)(u[k]=u[k]||[]).push([d,s]); }}); return u;
}
function fmtDate(iso){const d=new Date(iso+'T12:00:00');return d.toLocaleDateString(PI()?'lt-LT':'en-GB',{weekday:'short',day:'numeric',month:'short'});}
function untilTag(rec,card){
  if(!rec.until) return '';
  const days=Math.round((new Date(rec.until+'T12:00:00')-new Date().setHours(12,0,0,0))/864e5);
  if(days<0) return '';
  const txt=days===0?t('endsToday'):days===1?t('endsTomorrow'):t(card&&!rec.regular?'cardUntilX':'untilX',fmtDate(rec.until));
  return `<span class="tag until">⏳ ${txt}</span>`;
}
function spark(hist){
  if(!hist||hist.length<2) return '';
  const ps=hist.map(h=>h[1]), lo=Math.min(...ps), hi=Math.max(...ps), w=56, hgt=14;
  const pts=ps.map((p,i)=>`${(i/(ps.length-1)*w).toFixed(1)},${(hi===lo?hgt/2:hgt-(p-lo)/(hi-lo)*hgt).toFixed(1)}`).join(' ');
  const title=t('histTitle',hist.map(h=>`${h[0]} ${eur(h[1])}`).join(', '));
  return `<svg class="spark" width="${w}" height="${hgt+2}" viewBox="0 -1 ${w} ${hgt+2}"><title>${esc(title)}</title><polyline points="${pts}" fill="none" stroke="#1d4f86" stroke-width="1.5"/></svg>`;
}
const isLow30=rec=>rec&&rec.low30!=null&&rec.hist&&new Set(rec.hist.map(h=>h[1])).size>1&&rec.price<=rec.low30+0.001;
function planUses(P){ const u=usage(P), o={}; for(const k in u) o[k]=t('usedIn',u[k].map(([d,s])=>t('dayShort',d+1)+' '+L(SLOTS[s]).toLowerCase()).join(', '));
  for(const k in state.extras||{}) o[k]=(o[k]?o[k]+' · ':'')+t('fromDeals'); return o; }
function renderShop(ev,used){
  used=used||Object.assign(planUses(state.plan),{__plan:true});
  let h=`<div class="card shop" id="shopCard"><div class="toolbar"><h2>${t('shopList')}</h2>${ev.lines.length?`<div class="acts2">${used.__plan?`<button class="btn small" data-shopmode="1">${ico('cart')} ${t('shopMode')}</button>`:''}${used.__plan?`<button class="btn small ghost" id="liveBtn">${ico('users')} ${t(liveInfo()?'liveOn':'liveBtn')}</button>`:''}<button class="btn small ghost" data-sendlist="${used.__plan?'plan':'xmas'}">${ico('share')} ${t('sendList')}</button></div>`:''}</div>`;
  shopCtl=!!used.__plan;
  if(used.__plan) h+=tripHtml(ev)+activeSwapsHtml()+packNoteHtml(ev);
  const by={}; for(const l of ev.lines)(by[l.store]=by[l.store]||[]).push(l);
  const order=Object.keys(by).sort((a,b)=>by[b].length-by[a].length);
  for(const sid of order){
    const ls=by[sid].sort((a,b)=>I[a.k].cat.localeCompare(I[b.k].cat)||iName(I[a.k]).localeCompare(iName(I[b.k])));
    h+=`<h3>${storeTag(sid)}<span class="s">${eur(ls.reduce((tt,l)=>tt+l.cost,0))}</span></h3><ul>`;
    for(const l of ls) h+=shopLine(l,used[l.k]);
    h+='</ul>';
  }
  if(used.__plan) h+=ownItemsHtml();
  if(ev.have.length){
    h+=`<h3>${t('fromKitchen')}</h3><ul>`;
    for(const x of ev.have){const it=I[x.k];h+=`<li><input type="checkbox" disabled checked><span class="n"><span class="nm">${shopName(it)}</span><small>${x.partial?t('fromKitchenQty',qty(x.need,it.unit)):t('checkHave',qty(x.need,it.unit))}</small></span><span class="p">${eur(0)}</span>${x.partial?'':`<button class="linkbtn have" data-unhave="${x.k}">${t('buyAfterAll')}</button>`}</li>`;}
    h+='</ul>';
  }
  h+=`<p class="hint">${t('shopNote')}</p>`;
  if((used===undefined||used===null||used.__plan)&&!(state.plan&&state.plan.finished)) h+=`<p style="margin:10px 0 0"><button class="btn small ghost" id="finishPlan">${t('finishPlan')}</button></p>`;
  const nC=Object.values(corr.reject).flat().length+Object.values(corr.confirm).flat().length;
  if(nC&&OWNER) h+=`<div class="corrbar">${t('corrBar',nC,`<button class="btn small" id="dlCorr">${t('dlCorr')}</button>`)}</div>`;
  return h+'</div>';
}
const extraBtn=k=>state.extras&&state.extras[k]?` <button class="linkbtn have" data-unextra="${k}">${t('removeX')}</button>`:'';
// multi-buy: what the offer did to this line, or what it would do with a pack or two more
function offerTag(l){ const rec=l.info.rec, o=rec&&rec.offer; if(!o||rec.kg) return ''; const has=state.cards.includes(l.store), x=esc(o.x);
  if(o.c&&!has) return `<span class="tag card">${t('mbCard',x,esc(cardWith(S[l.store].card)))}</span>`;
  if(l.packs>=o.n&&l.cost<tillCost(l.packs,rec.shelf,rec.cardShelf,null,has)-0.004) return `<span class="tag offer">${t('mbOn',x)}</span>`;
  const q=Math.ceil((l.packs+1e-9)/o.n)*o.n, more=packCost(l.k,l.info,q)-l.cost; return `<span class="tag">${t('mbHint',x,q-l.packs,eur(Math.max(0,more)))}</span>`; }
function shopLine(l,uses){
  const it=I[l.k], inf=l.info, rec=inf.rec, done=state.checked.has(l.k), card=S[l.store].card;
  const left=(l.left/it.pack>0.15?' · '+t('leftOver',qty(l.left,it.unit)):'')+(l.fromHave>0?' · '+t('buyRest',qty(l.fromHave,it.unit)):'');
  let tags='',price=`${eur(l.cost)}`;
  if(rec&&rec.discount){tags+=`<span class="tag offer">${t('offerTag',rec.discount)}</span>`;price+=`<s>${eur(rec.regular*l.f*l.packs)}</s>`;}
  if(isLow30(rec)) tags+=`<span class="tag low">${t('low30')}</span>`;
  if((state.pins||{})[l.k]===l.store) tags+=`<span class="tag veg">${t('pinTag')}</span>`;
  tags+=offerTag(l);
  if(rec&&(rec.discount||rec.loyalty||rec.offer)) tags+=untilTag(rec,inf.card);
  if(inf.src==='estimate'){ tags+=`<span class="tag est" title="${esc(t(l.store==='norfa'?'estWhyNorfa':l.store==='lidl'?'estWhyLidl':'estWhyOther'))}">≈ ${t('estTag')}</span>`; price=`<span class="approx">≈</span> ${price}`; }
  tags+=swapSuggest(l);
  if(inf.card) tags+=`<span class="tag card">${esc(t('cardPrice',L(card)))}</span>`;
  else if(rec&&rec.loyalty&&card) tags+=`<span class="tag card" title="${esc(t('cardTip'))}">${esc(t('withCard',eur(rec.loyalty*l.f),cardWith(card)))}</span>`;
  let verify='';
  if(inf.src==='scraped'){
    const link=`<a href="${esc(rec.url)}" target="_blank" rel="noopener">${esc(rec.product)}</a>`;
    if(isConfirmed(l.k,rec.url)) verify=`<div class="verify mini okd">✓ ${link} · <button class="linkbtn" data-act="pick" data-k="${l.k}" data-s="${l.store}">${t('pickOther')}</button></div>`;
    else if(rec.conf!=='check') verify=`<div class="verify mini">${ico('link')} ${link} · <button class="linkbtn" data-act="pick" data-k="${l.k}" data-s="${l.store}">${t('pickOther')}</button></div>`;
    else verify=`<div class="verify ${rec.conf==='check'?'warn':''}">${rec.conf==='check'?t('pleaseCheck',esc(reason(rec.reason)||t('uncertain'))):t('found')} ${link} — ${t('isThis',esc(iName(it).toLowerCase()))}
      <button class="btn small" data-act="ok" data-k="${l.k}" data-u="${esc(rec.url)}">${t('yes')}</button>
      <button class="btn small ghost" data-act="pick" data-k="${l.k}" data-s="${l.store}">${t('noOther')}</button></div>`;
  } else if(inf.src==='estimate') verify=`<small><i>${t('estAt',S[l.store].name)}</i></small>`+((SCRAPED[l.k]||{})[l.store]?` <button class="btn small ghost" data-act="pick" data-k="${l.k}" data-s="${l.store}">${t('pickChoose')}</button>`:'');
  else verify=`<small>${t('ownPrice')}</small>`;
  return `<li class="${done?'done':''}"><input type="checkbox" data-k="${l.k}" ${done?'checked':''} aria-label="${esc(iName(it))}">
    <span class="n"><span class="nm">${shopName(it)}</span><div class="tags">${tags}</div>
      <small>${shopCtl?packCtl(l):l.packs} × ${qty(l.size,it.unit)}${rec&&rec.kg?' '+t('weighed'):''}${rec&&rec.seen?' · '+t('seenOn',fmtDate(rec.seen)):''}${left}${rec?spark(rec.hist):''} <button class="histbtn" data-hist="${l.k}" title="${esc(t('histBtn'))}" aria-label="${esc(t('histBtn'))}">${ico('chart')}</button><button class="linkbtn have" data-have="${l.k}" title="${esc(t('iHaveTitle'))}">${ico('have')} ${t('iHave')}</button>${extraBtn(l.k)}</small>
      ${uses?usedInHtml(uses):''}${verify}</span>
    <span class="p">${price}</span></li>`;
}
document.addEventListener('change',e=>{
  const c=e.target.closest('.shop input[type=checkbox][data-k]'); if(!c) return;
  c.checked?state.checked.add(c.dataset.k):state.checked.delete(c.dataset.k); c.closest('li').classList.toggle('done',c.checked);
  if(c.closest('#results')){ persistPlan(); onCheck(c.dataset.k,c.checked); }
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');
  if(b){
    const k=b.dataset.k,u=b.dataset.u;
    if(b.dataset.act==='pick'){ openPicker(k,b.dataset.s); return; }
    if(b.dataset.act==='ok'){(corr.confirm[k]=corr.confirm[k]||[]).includes(u)||corr.confirm[k].push(u);}
    else{(corr.reject[k]=corr.reject[k]||[]).includes(u)||corr.reject[k].push(u); corr.confirm[k]=(corr.confirm[k]||[]).filter(x=>x!==u);}
    saveCorr(); if(state.plan) renderResults(); if($('#view-xmas').style.display!=='none') renderXmas(); return;
  }
  if(e.target.id==='dlCorr'){
    const blob=new Blob([JSON.stringify({reject:corr.reject,confirm:corr.confirm},null,1)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='corrections.json'; a.click(); URL.revokeObjectURL(a.href);
  }
});

/* ================= product picker ================= */
function pickerList(k,st){
  const b=(SCRAPED[k]||{})[st]; if(!b) return [];
  const rej=new Set(corr.reject[k]||[]), ok=new Set(corr.confirm[k]||[]);
  const rank=x=>rej.has(x.url)?4:ok.has(x.url)?0:x.conf==='confirmed'?1:x.conf==='check'?3:2;
  return [b,...(b.alts||[])].map((x,i)=>({x,i,r:rank(x)})).sort((a,c)=>a.r-c.r||a.i-c.i);   // confidence, then the check's own order
}
function openPicker(k,st){ if(!window.SCRAPED_ALTS_DONE){ loadAlts().then(()=>openPicker0(k,st)); return; } openPicker0(k,st); }
function openPicker0(k,st){
  const it=I[k], cur=scrapedRec(k,st), list=pickerList(k,st);
  const per=x=>{ const v=x.price/it.pack; return it.unit==='pcs'?t('pickPerPc',eur(v)):t(it.unit==='ml'?'pickPerL':'pickPerKg',eur(v*1000)); };
  const shops=state.stores.filter(x=>(SCRAPED[k]||{})[x]), pin=state.pins[k];
  let h=`<h3>${esc(iName(it))}</h3><p class="sub">${t('pickSub')}</p>
    <div class="chips" style="margin:0 0 6px"><span style="font-size:13px;color:var(--muted)">${t('pickShop')}</span>${shops.map(x=>`<button class="chip ${x===st?'on':''}" data-pickshop="${x}">${storeTag(x)}${pin===x?' 📌':''}</button>`).join('')}</div>`;
  if(pin) h+=`<p class="ok" style="margin:6px 0">${t(state.stores.includes(pin)?'pinnedAt':'pinOff',esc(S[pin].name))} <button class="btn small ghost" id="pickUnpin">${t('unpin')}</button></p>`;
  if(!list.length) h+=`<p class="empty">${t('pickNoneHere',esc(S[st].name))}</p>`;
  for(const {x,r} of list){
    const size=realSize(k,{src:'scraped',rec:x}), loose=size===it.pack&&x.shelf&&Math.abs(x.shelf/x.price-1)>0.05&&!SIZE_RE.test(x.product);
    const badge=r===4?`<span class="tag" style="background:var(--bad-soft);color:var(--bad)">${t('pickRejected')}</span>`
      :r===0?`<span class="tag veg">${t('pickYours')}</span>`:r<=2?`<span class="tag veg">${t('pickSure')}</span>`
      :`<span class="tag until" title="${esc(reason(x.reason)||'')}">⚠ ${t('pickCheck')}${x.reason?': '+esc(reason(x.reason)):''}</span>`;
    const using=cur&&cur.url===x.url;
    h+=`<div class="planrow" style="${r===4?'opacity:.6':''}"><span><a href="${esc(x.url)}" target="_blank" rel="noopener"><b>${esc(x.product)}</b></a>
      <small>${eur(x.shelf||x.price)}${loose?' · '+t('pickLoose'):''} · ${per(x)}${x.loyalty?` · ${esc(t('withCard',eur(x.loyalty*(x.shelf||x.price)/x.price),cardWith(S[st].card)))}`:''}</small><span class="tags">${badge}</span></span>
      <span>${using?`<b style="color:var(--accent);white-space:nowrap">✓ ${t('pickUsing')}</b>`:`<button class="btn small" data-pickuse="${esc(x.url)}">${t('pickUse')}</button>`}</span></div>`;
  }
  h+=`<p class="hint">${t('pickMissing')}</p><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px">
    <button class="btn ghost" id="pickNone">${t('pickNone')}</button><button class="btn ghost" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#modal').querySelectorAll('[data-pickshop]').forEach(b=>b.onclick=()=>openPicker(k,b.dataset.pickshop));
  if($('#pickUnpin')) $('#pickUnpin').onclick=()=>{ delete state.pins[k]; save(); done(); };
  const urls=list.map(o=>o.x.url), done=()=>{ saveCorr(); closeModal(); if(state.plan) renderResults(); if($('#view-xmas').style.display!=='none') renderXmas(); };
  $('#modal').querySelectorAll('[data-pickuse]').forEach(btn=>btn.onclick=()=>{ const u=btn.dataset.pickuse;
    corr.confirm[k]=(corr.confirm[k]||[]).filter(x=>!urls.includes(x)).concat(u);   // one choice per shop
    corr.reject[k]=(corr.reject[k]||[]).filter(x=>x!==u); state.pins[k]=st; save(); done(); });
  $('#pickNone').onclick=()=>{ corr.confirm[k]=(corr.confirm[k]||[]).filter(x=>!urls.includes(x));
    corr.reject[k]=[...new Set([...(corr.reject[k]||[]),...urls])]; if(state.pins[k]===st){ delete state.pins[k]; save(); } done(); };
}

/* ================= recipe display ================= */
const asSteps=x=>Array.isArray(x)?x:String(x||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
function recipeBody(r,opt={}){
  const sv=(opt.sv||servings()||1)*(opt.f||1), al=[...new Set(Object.keys(r.ing).flatMap(k=>I[k].al))];
  const eqText=r.eq.length?r.eq.map(g=>g.map(e=>L(EQUIP[e])).join(t('or'))).join(' + '):t('noCooking');
  const en=asSteps(r.steps), lt=asSteps(r.steps_lt);
  const prim=PI()?(lt.length?lt:en):(en.length?en:lt), sec=PI()?en:lt;
  let h=`<b>${t('ingFor',opt.who||(servings()?peopleText():plural(1,['1 adult','','1 suaugęs','',''])))}</b>${opt.note?`<p class="hint" style="margin:2px 0 0">${opt.note}</p>`:''}<ul>`;
  for(const k in r.ing){const it=I[k];h+=`<li>${bi(it.name,it.lt,{inline:true})} — ${qty(r.ing[k]*sv,it.unit)}${state.have.includes(k)?` <i style="color:var(--accent)">${t('youHave')}</i>`:''}</li>`;}
  h+=`${r.eq.length?`<li style="color:var(--muted)">${t('saltPepper')}</li>`:''}</ul>${swapsHtml(r)}
    <p><b>${t('equipment')}</b> ${esc(eqText)}</p>${al.length?`<p><b>${t('contains')}</b> ${al.map(a=>L(ALLERGENS[a])).join(', ')}</p>`:''}
    <b>${t('method')}</b><ol class="steps">`;
  const n=Math.max(prim.length,MIXED()?sec.length:0);
  for(let i=0;i<n;i++){
    const p=prim[i], s=sec[i];
    let li=p!=null?esc(p):`<span class="sec2 miss">${t('noTrans',t(PI()?'langNameLt':'langNameEn'))}</span>`;
    if(MIXED()) li+=s!=null&&p!=null&&s!==p?`<span class="sec2">${esc(s)}</span>`:s==null?`<span class="sec2 miss">${t('noTrans',t(PI()?'langNameEn':'langNameLt'))}</span>`:p==null?`<span class="sec2">${esc(s)}</span>`:'';
    h+=`<li>${li}</li>`;
  }
  h+='</ol>';
  const tipP=PI()?(r.tip_lt||r.tip):(r.tip||r.tip_lt), tipS=PI()?r.tip:r.tip_lt;
  if(tipP) h+=`<p class="tip">💡 ${esc(tipP)}${MIXED()?(tipS&&tipS!==tipP?`<span class="sec2">${esc(tipS)}</span>`:!tipS?`<span class="sec2 miss">${t('noTrans',t(PI()?'langNameEn':'langNameLt'))}</span>`:''):''}</p>`;
  h+=photosHtml(r);
  h+=`<p style="margin:8px 0 0"><button class="linkbtn" data-transrec="${esc(r.id)}">${t('tsLink')}</button></p>`;
  return h;
}
const starBtn=id=>`<button class="star ${state.favs.includes(id)?'on':''}" data-fav="${esc(id)}" title="${esc(t(state.favs.includes(id)?'favRemove':'favAdd'))}">${state.favs.includes(id)?'★':'☆'}</button>`;
function recipeHead(r,sub){
  const n=nutrition(r);
  return `<h3>${starBtn(r.id)} ${rName(r)}</h3><p class="sub">${sub}</p>
    <div class="tags">${recipeTags(r)}${isVeg(r)?`<span class="tag veg">${t('vegetarian')}</span>`:''}<span class="tag">${t('perPortion',eur(servingCost(r)))}</span><span class="tag nutt" title="${esc(t('nutNote'))}">${t('nutPortion',fmtInt(n.kc),fmtInt(n.pr))}</span></div>`;
}
document.addEventListener('click',e=>{ const b=e.target.closest('[data-fav]'); if(!b) return; e.stopPropagation();
  const id=b.dataset.fav, i=state.favs.indexOf(id); i>=0?state.favs.splice(i,1):state.favs.push(id); save();
  document.querySelectorAll(`[data-fav="${CSS.escape(id)}"]`).forEach(x=>{const on=state.favs.includes(id);x.classList.toggle('on',on);x.textContent=on?'★':'☆';x.title=t(on?'favRemove':'favAdd');});
  if($('#view-recipes').style.display!=='none'&&$('#recShow').value==='favs') renderRecipes(); }, true);

/* ================= meal modal (from the plan) ================= */
function openMeal(d,s,tab,fromLo){
  const P=state.plan, r=R[P.grid[d][s]], base=evaluate(P.grid).total; tab=tab||'recipe';
  let h=recipeHead(r,`${t('dayN',d+1)} · ${L(SLOTS[s]).toLowerCase()}`)+
    (fromLo!=null?`<p class="ok" style="margin:10px 0 0">${t('loNote',d+1)}</p>`:feedsLunch(P,d,s)?`<p class="ok" style="margin:10px 0 0">${t('cookDouble')}</p>`:'')+
    `<div class="tabs2"><button class="btn ${tab==='recipe'?'':'ghost'}" id="tRecipe">${t('recipe')}</button><button class="btn ${tab==='swap'?'':'ghost'}" id="tSwap">${t('swap')}</button></div>`;
  if(tab==='recipe') h+=recipeBody(r);
  else {
    h+=`<p class="hint" style="margin-top:0">${t('swapHint')}</p>`;
    const alts=(s==='b'&&sameBreakfastOn()?breakfastPool():pool(s,d,feedsLunch(P,d,s))).map(id=>{const g=P.grid.map(x=>({...x}));setMeal(g,d,s,id);syncLeftovers({...P,grid:g});return {id,delta:evaluate(g).total-base};}).sort((a,b)=>a.delta-b.delta);
    for(const a of alts){const ar=R[a.id],cur=a.id===r.id;
      const dl=cur?t('current'):(Math.abs(a.delta)<0.005?'±'+eur(0):(a.delta>0?'+':'−')+eur(Math.abs(a.delta)));
      const free=!cur&&a.delta<=0.01?`<span class="tag low">${t('usesBought')}</span>`:'';
      h+=`<div class="alt ${cur?'cur':''}" data-id="${a.id}"><span><b>${rName(ar)}</b><div class="tags">${recipeTags(ar)}${free}</div></span><span class="delta ${a.delta>0.005?'up':'down'}">${dl}</span></div>`;}
  }
  { const c=d+'|'+s, M=curMeta(); h+=`<div class="mxtra"><button class="btn small" data-cook="${r.id}">${ico('play')} ${t('cookBtn')}</button><button class="btn small ghost" data-photo="${r.id}">${ico('camera')} ${t('photoBtn')}</button>${M.fz[c]?`<p class="ok" style="margin:0">${ico('snow')} ${t('fzNote')}</p>`:FREEZE.has(r.id)&&(s==='l'||s==='d')?`<button class="btn small ghost ${M.extra[c]?'on':''}" id="mFreeze" aria-pressed="${!!M.extra[c]}">${ico('snow')} ${t(M.extra[c]?'freezeOn':'freezeBtn')}</button>`:''}</div>`; }
  h+=`<div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px"><button class="btn ghost" id="mHide" title="${esc(t('hideTitle'))}">${t('hideRecipe')}</button><button class="btn ghost" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show');
  $('#mHide').onclick=()=>{
    toggleHidden(r.id);
    P.grid.forEach((row,ri)=>{ for(const k in row) if(row[k]===r.id&&!isLeftoverLunch(P,ri,k)){
      const alts=pool(k,ri,feedsLunch(P,ri,k)); if(!alts.length) continue;   // nothing else fits: keep it
      row[k]=alts.map(id=>{const g=P.grid.map(x=>({...x}));g[ri][k]=id;syncLeftovers({...P,grid:g});return {id,tt:evaluate(g).total};}).sort((a,b)=>a.tt-b.tt)[0].id;
      syncLeftovers(P);
    }});
    closeModal(); renderResults();
  };
  if($('#mFreeze')) $('#mFreeze').onclick=()=>{ P.meta=P.meta&&P.meta.fz?P.meta:{fz:{},extra:{}}; const c=d+'|'+s; if(P.meta.extra[c]) delete P.meta.extra[c]; else P.meta.extra[c]=1; renderResults(); openMeal(d,s,tab,fromLo); toast(t(P.meta.extra[c]?'freezeOn':'freezeOff')); };
  $('#tRecipe').onclick=()=>openMeal(d,s,'recipe',fromLo); $('#tSwap').onclick=()=>openMeal(d,s,'swap',fromLo); $('#mClose').onclick=closeModal;
  $('#modal').querySelectorAll('.alt').forEach(x=>x.onclick=()=>{snapPlan();setMeal(P.grid,d,s,x.dataset.id);syncLeftovers(P);closeModal();renderResults();offerUndo();});
}
function closeModal(){$('#modalBg').classList.remove('show');}
(()=>{ let back=null; const bg=$('#modalBg'), FOC='button,[href],input:not([readonly]),select,textarea,summary,[tabindex]:not([tabindex="-1"])';
  new MutationObserver(()=>{ if(bg.classList.contains('show')){ if(!back) back=document.activeElement; setTimeout(()=>{ const f=[...$('#modal').querySelectorAll(FOC)].find(x=>x.offsetParent); (f||$('#modal')).focus({preventScroll:true}); },30); }
    else if(back){ const b=back; back=null; if(document.contains(b)) b.focus({preventScroll:true}); } }).observe(bg,{attributes:true,attributeFilter:['class']});
  document.addEventListener('keydown',e=>{ if(e.key!=='Tab'||!bg.classList.contains('show')) return; const f=[...$('#modal').querySelectorAll(FOC)].filter(x=>x.offsetParent); if(!f.length) return;
    const a=f[0], z=f[f.length-1]; if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); }
    else if(!$('#modal').contains(document.activeElement)){ e.preventDefault(); a.focus(); } }); })();
$('#modalBg').onclick=e=>{if(e.target.id==='modalBg')closeModal();};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

/* ================= prices tab ================= */
let priceEdit=false, pricesAll=false;
// the products the current plan needs (null without a plan: then all the recipes' products are shown)
function usedItems(){ return state.plan?new Set(Object.keys(needs(state.plan.grid))):null; }
function renderPrices(){
  let h=`<tr><th>${t('item')}</th><th>${t('pack')}</th>${STORES.map(s=>`<th>${storeTag(s.id)}</th>`).join('')}</tr>`, c='';
  const used=usedItems();
  for(const it of used&&!pricesAll?ITEMS.filter(i=>used.has(i.id)):ITEMS){
    if(it.cat!==c){c=it.cat;h+=`<tr class="cat"><td colspan="${2+STORES.length}">${esc(cat(c))}</td></tr>`;}
    h+=`<tr><td><span style="float:right;display:inline-flex">${watchBtn(it.id)}<button class="histbtn" data-hist="${it.id}" title="${esc(t('histBtn'))}" aria-label="${esc(t('histBtn'))}">${ico('chart')}</button></span>${MIXED()?bi(it.name,it.lt):PI()?`${esc(it.lt)}<br><span style="color:var(--muted);font-size:12px">${esc(it.name)}</span>`:`${esc(it.name)}<br><span style="color:var(--muted);font-size:12px">${esc(it.lt)}</span>`}</td><td data-store="${esc(t('pack'))}">${qty(it.pack,it.unit)}</td>`;
    for(const s of STORES){
      const key=s.id+'|'+it.id, inf=priceInfo(it.id,s.id), rec=inf.rec;
      const cls=inf.src==='scraped'&&rec.conf==='check'&&!isConfirmed(it.id,rec.url)?'check':inf.src;
      const tip=inf.src==='edited'?t('tipOwn'):inf.src==='scraped'?t('tipShelf',rec.product,rec.shelf.toFixed(2))+(rec.conf==='check'?t('tipCheck',reason(rec.reason||'')):'')+(rec.since?' · '+t('trackedSince',rec.since):''):t('tipEst');
      const meta=rec?[rec.discount?`<span style="color:var(--bad);font-weight:600">−${rec.discount}%</span>`:'',rec.loyalty&&!inf.card?t('cardX',eur(rec.loyalty)):'',inf.card?t('cardP'):'',
        rec.offer?`<span class="ko">${esc(rec.offer.x)}</span>`:'',rec.until&&(rec.discount||rec.loyalty||rec.offer)?'⏳ '+fmtDate(rec.until):'',isLow30(rec)?t('low30'):'',spark(rec.hist)].filter(Boolean).join(' · '):'';
      const mark={scraped:'✓',check:'!',estimate:'≈',edited:'✎'}[cls]||'', kind=t({scraped:'lgScraped',check:'lgCheck',estimate:'lgEst',edited:'lgOwn'}[cls]||'lgEst').replace(/\s*\(.*\)$/,'');
      h+=`<td data-store="${esc(s.name)}">${priceEdit?`<input type="number" step="0.01" min="0" data-key="${key}" class="${cls}" title="${esc(tip)}" aria-label="${esc(iName(it)+' – '+s.name)}" value="${inf.p.toFixed(2)}"><button class="kgbtn" data-kg="${key}" title="${esc(t('kgBtn'))}" aria-label="${esc(t('kgBtn'))}">⚖</button>`
        :`<span class="pv ${cls}" title="${esc(tip)}" role="img" aria-label="${esc(iName(it)+' – '+s.name+': '+eur(inf.p)+' – '+kind)}"><b class="pi" aria-hidden="true">${mark}</b>${eur(inf.p)}</span>`}${rec?`<a href="${esc(rec.url)}" target="_blank" rel="noopener" class="src" title="${esc(rec.product)}">↗</a>`:''}${meta?`<span class="meta">${meta}</span>`:''}</td>`;
    }
    h+='</tr>';
  }
  $('#priceScope').innerHTML=(used?`<button class="chip ${pricesAll?'':'on'}" aria-pressed="${!pricesAll}" data-pscope="0">${t('psPlan',used.size)}</button><button class="chip ${pricesAll?'on':''}" aria-pressed="${pricesAll}" data-pscope="1">${t('psAll',ITEMS.length)}</button>`:'')+`<a class="chip" href="/produktai">${t('psShops')} →</a>`;
  const tb=$('#priceTable'); tb.innerHTML=h; renderChanges(); renderPricesAlerts();
  tb.classList.toggle('editing',priceEdit); $('#editPrices').innerHTML=`${ico(priceEdit?'check':'edit')} ${t(priceEdit?'editDone':'editPrices')}`;
  $('#editHint').style.display=priceEdit?'':'none';
  tb.querySelectorAll('input').forEach(inp=>inp.onchange=()=>{
    const v=parseFloat(inp.value);
    if(isNaN(v)||v<=0) delete overrides[inp.dataset.key]; else overrides[inp.dataset.key]=Math.round(v*100)/100;
    localStorage.setItem('sd_prices',JSON.stringify(overrides)); renderPrices(); if(state.plan) renderResults();
  });
}
$('#editPrices').onclick=()=>{ priceEdit=!priceEdit; renderPrices(); if(priceEdit){ const i=$('#priceTable input'); if(i) i.focus(); } };
$('#resetPrices').onclick=()=>{ if(!Object.keys(overrides).length) return; const old={...overrides}; overrides={}; localStorage.removeItem('sd_prices'); renderPrices(); if(state.plan) renderResults();
  toast(t('pricesReset'),t('undoBtn'),()=>{ overrides=old; localStorage.setItem('sd_prices',JSON.stringify(overrides)); renderPrices(); if(state.plan) renderResults(); }); };
document.addEventListener('click',e=>{ const b=e.target.closest('[data-pscope]'); if(b){ pricesAll=b.dataset.pscope==='1'; renderPrices(); } });
function renderChanges(){
  const el=$('#priceChanges'); if(!el) return;
  const cut=Date.now()-30*864e5, ch=[]; let first=null;
  for(const it of ITEMS) for(const s of STORES){ const ser=seriesFor(it.id,s.id); if(!ser) continue;
    if(!first||ser[0][0]<first) first=ser[0][0];
    const base=[...ser].reverse().find(x=>Date.parse(x[0])<=cut)||ser[0], last=ser[ser.length-1];
    if(base===last||Math.abs(last[1]-base[1])<0.01) continue;
    ch.push({it,s,from:base[1],to:last[1],pct:(last[1]-base[1])/base[1]*100,name:last[2]}); }
  const days=first?Math.round((Date.now()-Date.parse(first))/864e5):0;
  const li=x=>`<li><button class="linkbtn" data-hist="${x.it.id}">${esc(iName(x.it))}</button> ${storeTag(x.s.id)} <span class="chv ${x.pct>0?'up':'dn'}">${x.pct>0?'+':''}${Math.round(x.pct)}%</span> <small>${eur(x.from)} → ${eur(x.to)}</small></li>`;
  const up=ch.filter(x=>x.pct>0).sort((a,b)=>b.pct-a.pct).slice(0,6), dn=ch.filter(x=>x.pct<0).sort((a,b)=>a.pct-b.pct).slice(0,6);
  el.innerHTML=`<details class="changes" ${ch.length&&innerWidth>700?'open':''}><summary>${ico('chart')} ${t('chTitle')}</summary>`+(days<3?`<p class="hint">${t('chNone',first?fmtDate(first):'—')}</p>`
    :!ch.length?`<p class="hint">${t('chFlat')}</p>`:`<div class="row" style="align-items:start"><div><b>${t('chUp')}</b><ul>${up.map(li).join('')||'<li>—</li>'}</ul></div><div><b>${t('chDown')}</b><ul>${dn.map(li).join('')||'<li>—</li>'}</ul></div></div>`)+'</details>';
}
function renderSourceInfo(){
  const n=ITEMS.length;
  if(!SMETA){ $('#srcInfo').innerHTML=t('srcNone'); $('#priceIntro').innerHTML=t('introNone'); return; }
  const parts=STORES.map(s=>{const m=SMETA.stores[s.id];return !m||!m.source?`${s.name}: ${t('estimates')}`:`${s.name} ${m.found}/${n}`;});
  $('#srcInfo').innerHTML=t('srcSome',esc(SMETA.generated),parts.join(' · '));
  $('#priceIntro').innerHTML=t('introSome',esc(SMETA.generated));
}

/* ================= recipes page ================= */
const recFilter={slots:[]};
const isCustom=id=>CUSTOM.some(r=>r.id===id);
const slotText=r=>[...r.slots.map(s=>L(SLOTS[s])),...(r.xmas?['🎄 '+t(r.xmas==='kucios'?'xKucios':'xKaledos')]:[])].join(' · ');
function renderRecipes(){
  $('#recSlotChips').innerHTML=Object.entries(SLOTS).map(([k,v])=>`<button type="button" class="chip ${recFilter.slots.includes(k)?'on':''}" data-recslot="${k}">${L(v)}</button>`).join('')
    +`<button type="button" class="chip ${recFilter.slots.includes('x')?'on':''}" data-recslot="x">${t('recChipXmas')}</button>`;
  const q=($('#recSearch').value||'').toLowerCase(), show=$('#recShow').value, sort=$('#recSort').value;
  let list=RECIPES.filter(r=>{
    if(recFilter.slots.length&&!r.slots.some(s=>recFilter.slots.includes(s))&&!(r.xmas&&recFilter.slots.includes('x'))) return false;
    if(show==='fit'&&!allowed(r)) return false;
    if(show==='hidden'&&!state.hidden.includes(r.id)) return false;
    if(show==='mine'&&!isCustom(r.id)) return false;
    if(show==='favs'&&!state.favs.includes(r.id)) return false;
    if(q){const hay=(r.lt+' '+r.en+' '+Object.keys(r.ing).map(k=>I[k].name+' '+I[k].lt).join(' ')).toLowerCase(); if(!hay.includes(q)) return false;}
    return true;
  });
  const cost=Object.fromEntries(list.map(r=>[r.id,servingCost(r)]));
  const loc=PI()?'lt':'en';
  list.sort(sort==='time'?(a,b)=>a.time-b.time:sort==='cost'?(a,b)=>cost[a.id]-cost[b.id]:(a,b)=>rNamePlain(a).localeCompare(rNamePlain(b),loc));
  $('#recCount').textContent='· '+[t('ofN',list.length,RECIPES.length),state.hidden.length?t('nHidden',state.hidden.length):'',CUSTOM.length?t('nYours',CUSTOM.length):''].filter(Boolean).join(' · ');
  $('#recGrid').innerHTML=list.length?list.map(r=>{
    const hid=state.hidden.includes(r.id), probs=recipeProblems(r,true);
    return `<div class="rec ${hid?'hid':probs.length?'off':''}" data-rec="${r.id}">
      <div style="display:flex;justify-content:space-between;gap:6px"><span style="font-size:11.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em">${slotText(r)}</span>${isCustom(r.id)?`<span class="mine">${t('yourRecipe')}</span>`:''}</div>
      <div class="rhead">${mealTile(r)}<b>${starBtn(r.id)} ${rName(r)}</b></div>
      <div class="tags">${recipeTags(r)}${isVeg(r)?`<span class="tag veg">${t('vegetarian')}</span>`:''}<span class="tag">~${eur(cost[r.id])}</span></div>
      ${hid?`<span class="why">${t('hiddenNever')}</span>`:probs.length?`<span class="why">${esc(t('doesntFit',probs.slice(0,3).join(', ')))}</span>`:''}
      <div class="acts"><button class="btn small ghost" data-hide="${r.id}">${hid?t('showAgain'):t('hide')}</button>
      ${isCustom(r.id)?`<button class="btn small ghost" data-edit="${r.id}">${t('edit')}</button>`:''}</div>
    </div>`;}).join(''):`<p class="empty" style="grid-column:1/-1">${t('noMatch')}</p>`;
}
function toggleHidden(id){
  const i=state.hidden.indexOf(id); i>=0?state.hidden.splice(i,1):state.hidden.push(id); save(); renderSummaries();
}
function openRecipe(id){
  const r=R[id], hid=state.hidden.includes(id), probs=recipeProblems(r,true);
  let h=recipeHead(r,slotText(r))+
    `${probs.length?`<p class="why" style="color:var(--warn);font-size:13px">${esc(t('notUsed',probs.join(', ')))}</p>`:''}
    <div style="margin-top:12px">${recipeBody(r)}</div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap">
      <button class="btn ghost" data-cook="${esc(id)}">${ico('play')} ${t('cookBtn')}</button>
      <button class="btn ghost" data-photo="${esc(id)}">${ico('camera')} ${t('photoBtn')}</button>
      <button class="btn ghost" id="rHide">${hid?t('showInPlans'):t('hideRecipe')}</button>
      ${isCustom(id)?`<button class="btn ghost" id="rShare">${t('srShare')}</button><button class="btn ghost" id="rEdit">${t('edit')}</button>`:`<button class="btn ghost" id="rCopy" title="${esc(t('copyTitle'))}">${t('copyEdit')}</button>`}
      <button class="btn" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show');
  $('#mClose').onclick=closeModal;
  $('#rHide').onclick=()=>{toggleHidden(id);closeModal();renderRecipes();};
  if($('#rEdit')) $('#rEdit').onclick=()=>openEditor(id);
  if($('#rShare')) $('#rShare').onclick=()=>openSend(t('srTitle')+': '+rNamePlain(r),recipeText(r));
  if($('#rCopy')) $('#rCopy').onclick=()=>openEditor(null,r);
}
document.addEventListener('click',e=>{
  const sl=e.target.closest('[data-recslot]');
  if(sl){const v=sl.dataset.recslot,i=recFilter.slots.indexOf(v);i>=0?recFilter.slots.splice(i,1):recFilter.slots.push(v);renderRecipes();return;}
  const hb=e.target.closest('[data-hide]'); if(hb){ const id=hb.dataset.hide; toggleHidden(id); renderRecipes();
    toast(t(state.hidden.includes(id)?'hiddenDone':'shownDone',esc(rNamePlain(R[id]))),t('undoBtn'),()=>{ toggleHidden(id); renderRecipes(); }); return;}
  const eb=e.target.closest('[data-edit]'); if(eb){openEditor(eb.dataset.edit);return;}
  const card=e.target.closest('.rec[data-rec]'); if(card) openRecipe(card.dataset.rec);
});
['recSearch','recShow','recSort'].forEach(id=>$('#'+id).addEventListener(id==='recSearch'?'input':'change',renderRecipes));

/* ----- editor for your own recipes ----- */
function ingOptions(sel){
  let h='',c='';
  for(const it of ITEMS){ if(it.cat!==c){if(c)h+='</optgroup>';c=it.cat;h+=`<optgroup label="${esc(cat(c))}">`;}
    h+=`<option value="${it.id}" ${it.id===sel?'selected':''}>${esc(PI()?it.lt+' — '+it.name:it.name+' — '+it.lt)}</option>`; }
  return h+'</optgroup>';
}
const unitLbl=u=>u==='pcs'?(PI()?'vnt.':'pcs'):u;
function ingRow(k,q,other){
  return `<div class="ingrow"><select class="ingSel"><option value="">${t('chooseIng')}</option>${other?`<option value="__other">${t('otherIng')}</option>`:''}${ingOptions(k)}</select><input type="text" class="ingName" maxlength="60" placeholder="${esc(t('otherIngName'))}" hidden><select class="ingU" hidden><option value="g">g</option><option value="ml">ml</option><option value="pcs">${unitLbl('pcs')}</option></select>
    <input type="number" class="ingQty" min="0" step="any" value="${q??''}" placeholder="${t('amount')}"><span class="ingUnit">${unitLbl(k?I[k].unit:'g')}</span>
    <button type="button" class="btn small ghost ingDel" title="${t('remove')}">✕</button></div>`;
}
function openEditor(id,copyFrom,opts={}){
  const src=id?R[id]:copyFrom;
  const r=src?JSON.parse(JSON.stringify(src)):{lt:'',en:'',slots:['d'],ing:{},time:30,diff:1,weight:'medium',eq:[['stove']],steps:[],steps_lt:[],tip:'',tip_lt:''};
  if(copyFrom&&!id){r.lt=(r.lt||'')+' (mano)';r.en=(r.en||'')+' (my version)';}
  const eqSel=new Set(r.eq.flat());
  const ltFirst=PI()===1;
  const nameLt=`<div><label class="f">${t('edNameLt')}</label><input type="text" id="eLt" value="${esc(r.lt)}" placeholder="pvz. Cepelinai"></div>`;
  const nameEn=`<div><label class="f">${t('edNameEn')}</label><input type="text" id="eEn" value="${esc(r.en)}" placeholder="e.g. Potato dumplings"></div>`;
  const stLt=`<label class="f">${t('edStepsLt')}</label><textarea id="eStepsLt">${esc(asSteps(r.steps_lt).join('\n'))}</textarea>`;
  const stEn=`<label class="f">${t('edStepsEn')}</label><textarea id="eStepsEn">${esc(asSteps(r.steps).join('\n'))}</textarea>`;
  const tpLt=`<div><label class="f">${t('edTipLt')}</label><input type="text" id="eTipLt" value="${esc(r.tip_lt||'')}"></div>`;
  const tpEn=`<div><label class="f">${t('edTipEn')}</label><input type="text" id="eTipEn" value="${esc(r.tip||'')}"></div>`;
  let h=`<h3>${opts.suggest?t('srTitle'):id?t('edTitleEdit'):t('edTitleNew')}</h3>
    <p class="sub">${opts.suggest?t('srSub'):t('edSub')}</p>
    <div class="row">${ltFirst?nameLt+nameEn:nameEn+nameLt}</div>
    <label class="f">${t('edGoodFor')}</label><div class="chips" id="eSlots">${Object.entries(SLOTS).map(([k,v])=>`<button type="button" class="chip ${r.slots.includes(k)?'on':''}" data-v="${k}">${L(v)}</button>`).join('')}</div>
    <div class="row"><div><label class="f">${t('edTime')}</label><input type="number" id="eTime" min="1" value="${r.time}"></div>
      <div><label class="f">${t('diffLbl')}</label><select id="eDiff">${[1,2,3].map(d=>`<option value="${d}" ${r.diff===d?'selected':''}>${L(DIFF[d])}</option>`).join('')}</select></div>
      <div><label class="f">${t('edType')}</label><select id="eWeight">${Object.entries(WEIGHTS).map(([k,v])=>`<option value="${k}" ${r.weight===k?'selected':''}>${L(v)}</option>`).join('')}</select></div></div>
    <label class="f">${t('edEq')}</label>
    <div class="chips" id="eEq">${Object.entries(EQUIP).map(([k,v])=>`<button type="button" class="chip ${eqSel.has(k)?'on':''}" data-v="${k}">${L(v)}</button>`).join('')}</div>
    <div class="checks" style="margin-top:10px"><label><input type="checkbox" id="eKeeps" ${r.keeps===false?'':'checked'}> ${t('edKeeps')}</label></div>
    <label class="f">${t('edIng')}</label>
    <div id="eIngs">${Object.entries(r.ing).map(([k,q])=>ingRow(k,q,opts.suggest)).join('')}${ingRow(null,null,opts.suggest)}</div>${opts.suggest?`<p class="hint" style="margin:4px 0 0">${t('otherIngHint')}</p>`:''}
    <button type="button" class="btn small ghost" id="eAddIng">${t('anotherIng')}</button>
    ${ltFirst?stLt+stEn:stEn+stLt}
    <div class="row">${ltFirst?tpLt+tpEn:tpEn+tpLt}</div>
    <p class="err" id="eErr"></p>
    <div style="display:flex;gap:8px;justify-content:space-between;margin-top:10px;flex-wrap:wrap">
      <span>${id?`<button class="btn ghost" id="eDelete" style="color:var(--bad)">${t('delRecipe')}</button>`:''}</span>
      <span>${opts.suggest?`<label style="font-size:13px;margin-right:8px"><input type="checkbox" id="eAlsoMine" checked> ${t('srAlsoMine')}</label>`:''}<button class="btn ghost" id="eCancel">${t('cancel')}</button> <button class="btn" id="eSave">${opts.suggest?t('srSend'):t('saveRecipe')}</button></span></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show');
  const m=$('#modal');
  m.querySelectorAll('#eSlots .chip,#eEq .chip').forEach(c=>c.onclick=()=>c.classList.toggle('on'));
  $('#eAddIng').onclick=()=>$('#eIngs').insertAdjacentHTML('beforeend',ingRow(null,null,opts.suggest));
  $('#eIngs').addEventListener('change',e=>{if(e.target.classList.contains('ingSel')){const k=e.target.value, row=e.target.parentNode, oth=k==='__other';
    row.querySelector('.ingName').hidden=!oth; row.querySelector('.ingU').hidden=!oth; row.querySelector('.ingUnit').hidden=oth; if(oth) row.querySelector('.ingName').focus();
    else row.querySelector('.ingUnit').textContent=unitLbl(k?I[k].unit:'g');}});
  $('#eIngs').addEventListener('click',e=>{if(e.target.classList.contains('ingDel')) e.target.parentNode.remove();});
  $('#eCancel').onclick=closeModal;
  if($('#eDelete')) $('#eDelete').onclick=()=>{
    if(!confirm(t('delConfirm'))) return;
    CUSTOM=CUSTOM.filter(x=>x.id!==id); state.hidden=state.hidden.filter(x=>x!==id); save(); saveCustom();
    if(state.plan&&state.plan.grid.some(row=>Object.values(row).includes(id))){state.plan=null;$('#results').innerHTML=`<div class="card empty">${t('planUsedDeleted')}</div>`;}
    closeModal(); renderRecipes(); renderSummaries();
  };
  $('#eSave').onclick=()=>{
    const lt=$('#eLt').value.trim(), en=$('#eEn').value.trim();
    const slots=[...m.querySelectorAll('#eSlots .chip.on')].map(c=>c.dataset.v);
    const eq=[...m.querySelectorAll('#eEq .chip.on')].map(c=>c.dataset.v);
    const ing={}, other=[];
    m.querySelectorAll('.ingrow').forEach(row=>{const k=row.querySelector('.ingSel').value,q=parseFloat(row.querySelector('.ingQty').value);
      if(k==='__other'){ const n=row.querySelector('.ingName').value.trim(); if(n&&q>0) other.push({n,q,u:row.querySelector('.ingU').value}); } else if(k&&q>0) ing[k]=(ing[k]||0)+q;});
    const err=!(lt||en)?t('errName'):!slots.length?t('errSlots'):!(Object.keys(ing).length||other.length)?t('errIng'):'';
    if(err){$('#eErr').textContent=err;return;}
    const rec={id:id||('my_'+Date.now().toString(36)),slots,lt,en,ing,time:Math.max(1,Math.round(+$('#eTime').value||30)),
      diff:+$('#eDiff').value,weight:$('#eWeight').value,eq:eq.length?[eq]:[],
      steps:asSteps($('#eStepsEn').value),steps_lt:asSteps($('#eStepsLt').value),custom:true};
    if(!$('#eKeeps').checked) rec.keeps=false;
    const tEn=$('#eTipEn').value.trim(), tLt=$('#eTipLt').value.trim(); if(tEn) rec.tip=tEn; if(tLt) rec.tip_lt=tLt;
    if(opts.suggest){
      if($('#eAlsoMine').checked&&Object.keys(ing).length){ CUSTOM.push(rec); saveCustom(); renderSummaries(); if($('#view-recipes').style.display!=='none') renderRecipes(); }
      openSend(t('srTitle')+': '+pName(rec.en,rec.lt),recipeText(rec,other)); return;
    }
    if(id) CUSTOM=CUSTOM.map(x=>x.id===id?rec:x); else CUSTOM.push(rec);
    saveCustom(); closeModal(); renderSummaries();
    if($('#view-recipes').style.display!=='none') renderRecipes();
    if(state.plan) renderResults();
  };
}
$('#addRecipe').onclick=()=>openEditor(null);
$('#exportCustom').onclick=()=>{
  if(!CUSTOM.length){alert(t('noMine'));return;}
  const blob=new Blob([JSON.stringify({recipes:CUSTOM,hidden:state.hidden},null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='my-recipes.json';a.click();URL.revokeObjectURL(a.href);
};
$('#importCustom').onchange=async e=>{
  const f=e.target.files[0]; if(!f) return;
  try{
    const d=JSON.parse(await f.text()), list=Array.isArray(d)?d:d.recipes||[];
    let n=0;
    for(const r of list){
      if(!r||!(r.lt||r.en)||!Array.isArray(r.slots)||!r.ing||!Object.keys(r.ing).every(k=>I[k])) continue;
      r.id=String(r.id||'my_'+Date.now().toString(36)+n); if(!r.id.startsWith('my_')) r.id='my_'+r.id;
      r.eq=Array.isArray(r.eq)?r.eq:[]; r.time=+r.time||30; r.diff=+r.diff||1; r.weight=WEIGHTS[r.weight]?r.weight:'medium'; r.custom=true;
      CUSTOM=CUSTOM.filter(x=>x.id!==r.id); CUSTOM.push(r); n++;
    }
    if(Array.isArray(d.hidden)) state.hidden=[...new Set([...state.hidden,...d.hidden])];
    save(); saveCustom(); renderRecipes(); renderSummaries(); alert(t('imported',n));
  }catch(err){alert(t('importErr'));}
  e.target.value='';
};

/* ================= suggestions (translations, recipes) ================= */
function recipeText(r,other=[]){
  const L2=(a,b)=>[a,b].filter(Boolean).join(' / ');
  const lines=[`Recipe: ${L2(r.en,r.lt)}`,`Meals: ${r.slots.map(s=>SLOTS[s][0]).join(', ')||'-'} · ${r.time} min · difficulty ${r.diff} · ${r.weight}`,
    `Equipment: ${r.eq.flat().join(' or ')||'none'}`,'','Ingredients (per adult portion):'];
  for(const k in r.ing) lines.push(`- ${I[k].name} / ${I[k].lt}: ${r.ing[k]} ${I[k].unit}`);
  for(const x of other) lines.push(`- NEW PRODUCT / NAUJA PREKĖ: ${x.n}: ${x.q} ${x.u}`);
  const en=asSteps(r.steps), lt=asSteps(r.steps_lt);
  lines.push('','Method (English):',...en.map((x,i)=>`${i+1}. ${x}`),'','Gaminimas (lietuviškai):',...lt.map((x,i)=>`${i+1}. ${x}`));
  if(r.tip||r.tip_lt) lines.push('',`Tip: ${L2(r.tip,r.tip_lt)}`);
  const {custom,...clean}=r;
  lines.push('','Data for the site (JSON):',JSON.stringify(other.length?{...clean,new_products:other}:clean));
  return lines.join('\n');
}
async function copyText(txt){ try{await navigator.clipboard.writeText(txt);return true;}catch(e){ const ta=$('#sendTxt'); if(ta){ta.select();return document.execCommand('copy');} return false; } }
function openSend(subject,body){
  const gh=FEEDBACK_GITHUB?`https://github.com/${FEEDBACK_GITHUB}/issues/new?title=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0,6000))}`:'';
  $('#modal').innerHTML=`<h3>${t('sendTitle')}</h3><p class="sub">${esc(subject)}</p>
    ${!FEEDBACK_GITHUB&&!FEEDBACK_EMAIL?`<p class="alert" style="margin:10px 0">${t('sendNoTarget')}</p>`:''}
    <textarea class="sendtxt" id="sendTxt" readonly>${esc(body)}</textarea>
    <label class="f">${t('sendReply')}</label><input type="email" id="sReply" maxlength="120" autocomplete="email" placeholder="${esc(t('sendReplyPh'))}">
    <p class="hint" id="sendMsg"></p>
    <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:10px">
      <button class="btn ghost" id="sCopy">${t('sendCopy')}</button>
      <button class="btn" id="sDirect">${ico('check')} ${t('sendDirect')}</button>
      ${gh?`<a class="btn" href="${esc(gh)}" target="_blank" rel="noopener">${t('sendGithub')}</a>`:''}
      <button class="btn ghost" id="mClose">${t('close')}</button></div>
    ${FEEDBACK_EMAIL?mailChoices(subject,body):''}`;
  $('#modalBg').classList.add('show');
  $('#mClose').onclick=closeModal;
  $('#sCopy').onclick=async()=>{ if(await copyText(body)) $('#sendMsg').textContent=t('sendCopied'); };
  $('#sDirect').onclick=()=>sendDirect(subject,body);
  $('#modal').querySelectorAll('[data-mailgo]').forEach(a=>a.addEventListener('click',()=>{ if(a.dataset.long) copyText(body).then(()=>{ $('#sendMsg').textContent=t('sendLong'); }); }));
  if($('#sAddr')) $('#sAddr').onclick=async()=>{ if(await copyText(FEEDBACK_EMAIL)) $('#sendMsg').textContent=t('mailAddrCopied'); };
}
function openTransSuggest(id){
  const r=id?R[id]:null;
  const opts=r?[['name',t('tsName'),r.en||'',r.lt||''],
    ...Array.from({length:Math.max(asSteps(r.steps).length,asSteps(r.steps_lt).length)},(_,i)=>['step'+(i+1),t('tsStep',i+1),asSteps(r.steps)[i]||'',asSteps(r.steps_lt)[i]||'']),
    ...(r.tip||r.tip_lt?[['tip',t('tsTip'),r.tip||'',r.tip_lt||'']]:[])]:[];
  opts.push(['app',t('tsApp'),'','']);
  $('#modal').innerHTML=`<h3>${t('tsTitle')}</h3><p class="sub">${r?rName(r):''}</p><p class="hint" style="margin-top:4px">${t('tsSub')}</p>
    <label class="f">${t('tsWhat')}</label><select id="tsWhat">${opts.map(o=>`<option value="${o[0]}">${esc(o[1])}</option>`).join('')}</select>
    <div id="tsNow"></div>
    <label class="f">${t('tsBetterLt')}</label><textarea id="tsLt" style="min-height:60px"></textarea>
    <label class="f">${t('tsBetterEn')}</label><textarea id="tsEn" style="min-height:60px"></textarea>
    <label class="f">${t('tsComment')}</label><input type="text" id="tsCom">
    <p class="err" id="tsErr"></p>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px"><button class="btn ghost" id="mClose">${t('cancel')}</button><button class="btn" id="tsGo">${t('srSend')}</button></div>`;
  $('#modalBg').classList.add('show');
  const show=()=>{ const o=opts.find(x=>x[0]===$('#tsWhat').value);
    $('#tsNow').innerHTML=o[0]==='app'?`<label class="f">${t('tsWhere')}</label><textarea id="tsWhere" style="min-height:60px"></textarea>`
      :`<p class="hint" style="margin-top:8px"><b>${t('tsNowLt')}:</b> ${esc(o[3])||'—'}<br><b>${t('tsNowEn')}:</b> ${esc(o[2])||'—'}</p>`; };
  $('#tsWhat').onchange=show; show();
  $('#mClose').onclick=closeModal;
  $('#tsGo').onclick=()=>{
    const o=opts.find(x=>x[0]===$('#tsWhat').value), en=$('#tsEn').value.trim(), lt=$('#tsLt').value.trim();
    if(!en&&!lt){ $('#tsErr').textContent=t('tsErr'); return; }
    const body=[r?`Recipe: ${r.en} / ${r.lt} (id: ${r.id})`:'App text',`Text: ${o[1]}`,
      o[0]==='app'?`Where / current: ${($('#tsWhere')||{}).value||''}`:`Current EN: ${o[2]}\nCurrent LT: ${o[3]}`,
      '',`Suggested LT: ${lt||'-'}`,`Suggested EN: ${en||'-'}`,$('#tsCom').value.trim()?`\nComment: ${$('#tsCom').value.trim()}`:'',`\nLanguage mode: ${LANG}`].join('\n');
    openSend(`Translation: ${r?r.en||r.lt:'app text'} – ${o[1]}`,body);
  };
}
document.addEventListener('click',e=>{
  const tr=e.target.closest('[data-transrec]'); if(tr){ openTransSuggest(tr.dataset.transrec); return; }
  const hb=e.target.closest('[data-hist]'); if(hb){ openHistory(hb.dataset.hist); return; }
});
$('#fTrans').onclick=()=>openTransSuggest(null);
$('#fRecipe').onclick=()=>openEditor(null,null,{suggest:true});
$('#fPhoto').onclick=()=>openPhoto(null);

/* ================= price history chart ================= */
// price per kg / litre / piece, from a price for the planner's standard pack
const unitName=iid=>I[iid].unit==='pcs'?(PI()?'vnt.':'piece'):I[iid].unit==='ml'?(PI()?'litrą':'litre'):'kg';
function unitPrice(iid,packPrice){ const it=I[iid], m=it.unit==='pcs'?1:1000, u=it.unit==='pcs'?(PI()?'vnt.':'pc'):it.unit==='ml'?'l':'kg';
  return `${eur(packPrice/it.pack*m)}/${u}`; }
function seriesFor(iid,st){ const b=(SCRAPED[iid]||{})[st]; return b&&b.series&&b.series.length?b.series:null; }
const dnum=d=>Math.round(Date.parse(d+'T00:00:00Z')/864e5);
function pointAt(ser,day){ let v=null; for(const x of ser){ if(dnum(x[0])<=day) v=x; else break; } return v; }
function priceAt(ser,day){ let v=null; for(const [d,p] of ser){ if(dnum(d)<=day) v=p; else break; } return v; }
function openHistory(iid){
  const it=I[iid], shops=STORES.filter(s=>seriesFor(iid,s.id));
  let h=`<h3>${t('histTitle2',esc(iName(it)))}</h3><p class="sub">${t('histSub',qty(it.pack,it.unit))}</p>
    <details class="hsame"><summary>${t('histHow')}</summary>${t('histSame',qty(it.pack,it.unit),unitName(iid))} ${t(matchMedia('(hover:none)').matches?'histTap':'histHover')}</details>`;
  if(!shops.length){ $('#modal').innerHTML=h+`<p class="empty">${t('histNoData')}</p><div style="text-align:right"><button class="btn ghost" id="mClose">${t('close')}</button></div>`; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal; return; }
  const all=shops.flatMap(s=>seriesFor(iid,s.id));
  const days=all.map(x=>dnum(x[0])), d0=Math.min(...days), d1=Math.max(...days, Math.floor(Date.now()/864e5));
  const ps=all.map(x=>x[1]); let lo=Math.min(...ps), hi=Math.max(...ps); const pad=Math.max((hi-lo)*0.15,hi*0.08,0.05); lo=Math.max(0,lo-pad); hi=hi+pad;
  const W=600,H=230,ml=46,mr=118,mt=10,mb=26, iw=W-ml-mr, ih=H-mt-mb, span=Math.max(1,d1-d0);
  const X=d=>ml+(d-d0)/span*iw, Y=p=>mt+(1-(p-lo)/(hi-lo))*ih;
  let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('histTitle2',iName(it)))}">`;
  for(let i=0;i<=3;i++){ const p=lo+(hi-lo)*i/3, y=Y(p); svg+=`<line x1="${ml}" x2="${ml+iw}" y1="${y}" y2="${y}" stroke="#ece9e1" stroke-width="1"/><text x="${ml-6}" y="${y+4}" text-anchor="end" font-size="11" fill="#6b706c">${eur(p)}</text>`; }
  const fmtD=d=>new Date(d*864e5).toLocaleDateString(PI()?'lt-LT':'en-GB',{day:'numeric',month:'short'});
  const ticks=span<1?[d0]:[d0,d0+span/2,d1];
  ticks.forEach((d,i)=>svg+=`<text x="${X(d)}" y="${H-6}" text-anchor="${i===0?'start':i===ticks.length-1?'end':'middle'}" font-size="11" fill="#6b706c">${fmtD(Math.round(d))}</text>`);
  // direct labels at the right end: spread so they don't collide
  const ends=shops.map(s=>{const ser=seriesFor(iid,s.id);return {s,p:ser[ser.length-1][1],y:Y(ser[ser.length-1][1])};}).sort((a,b)=>a.y-b.y);
  for(let i=1;i<ends.length;i++) if(ends[i].y-ends[i-1].y<14) ends[i].y=ends[i-1].y+14;
  for(const s of shops){
    const ser=seriesFor(iid,s.id); let d='';
    ser.forEach(([dt,p],i)=>{ const x=X(dnum(dt)), y=Y(p); d+=i===0?`M${x},${y}`:`H${x}V${y}`; });
    d+=`H${X(d1)}`;
    svg+=`<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round"/>`;
    ser.forEach(([dt,p])=>svg+=`<circle cx="${X(dnum(dt))}" cy="${Y(p)}" r="4" fill="${s.color}" stroke="#fff" stroke-width="2"/>`);
  }
  for(const e of ends) svg+=`<circle cx="${ml+iw+8}" cy="${e.y}" r="4" fill="${e.s.color}"/><text x="${ml+iw+16}" y="${e.y+4}" font-size="12" fill="#1f2421">${e.s.name} ${eur(e.p)}</text>`;
  svg+=`<line id="hx" x1="0" x2="0" y1="${mt}" y2="${mt+ih}" stroke="#9c9c9c" stroke-width="1" visibility="hidden"/><rect id="hhit" x="${ml}" y="${mt}" width="${iw}" height="${ih}" fill="transparent"/></svg>`;
  h+=`<div class="lgd">${shops.map(s=>`<span><i style="background:${s.color}"></i>${s.name}</span>`).join('')}</div>
    <div class="chart" id="hchart">${svg}<div class="tt" id="htt"></div></div>`;
  if(span<1) h+=`<p class="hint">${t('histOneDay',fmtDate(new Date(d0*864e5).toISOString().slice(0,10)))}</p>`;
  h+=`<div style="overflow-x:auto"><table class="htab"><tr><th>${t('hShop')}</th><th>${t('hProduct')}</th><th>${t('hNow')}</th><th>${t('hPerUnit',unitName(iid))}</th><th>${t('hLow')}</th><th>${t('hHigh')}</th><th>${t('hSince')}</th></tr>`;
  for(const s of shops){ const ser=seriesFor(iid,s.id), v=ser.map(x=>x[1]), last=ser[ser.length-1], rec=(SCRAPED[iid]||{})[s.id]||{};
    const prods=new Set(ser.map(x=>x[2]).filter(Boolean)), name=last[2]||rec.product||'', shelf=rec.product===name&&rec.shelf!=null?rec.shelf:last[3];
    const link=rec.url&&rec.product===name?`<a href="${esc(rec.url)}" target="_blank" rel="noopener">${esc(name)}</a>`:esc(name);
    h+=`<tr><td><span class="dot" style="background:${s.color};width:9px;height:9px;border-radius:50%;display:inline-block"></span> ${s.name}</td>
      <td class="hp">${link}${shelf!=null?`<br><small>${t('hShelf',eur(shelf))}</small>`:''}${prods.size>1?`<br><small class="chg">${t('hProducts',prods.size)}</small>`:''}</td>
      <td>${eur(v[v.length-1])}</td><td>${unitPrice(iid,v[v.length-1])}</td><td>${eur(Math.min(...v))}</td><td>${eur(Math.max(...v))}</td><td>${fmtDate(ser[0][0])}</td></tr>`; }
  h+=`</table></div>`;
  h+=`<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="linkbtn" id="hReport">${ico('flag')} ${t('reportPrice')}</button><button class="btn ghost" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#hReport').onclick=()=>{ const lines=[t('reportBody'),'','',`${iName(it)} (${it.id}) – ${qty(it.pack,it.unit)}`];
    for(const s of shops){ const rec=(SCRAPED[iid]||{})[s.id]; if(rec) lines.push(`${s.name}: ${rec.product} – ${rec.shelf} € (${eur(rec.price)} / ${qty(it.pack,it.unit)}) ${rec.url}`); }
    lines.push('',`${t('srcSome','',SMETA?SMETA.generated:'').replace(/<[^>]+>/g,'')}`.slice(0,200)); openSend(t('reportSubj',iName(it)),lines.join('\n')); };
  // hover: crosshair + tooltip with every shop's price on that day
  const svgEl=$('#hchart svg'), tt=$('#htt'), hx=$('#hx');
  const move=ev=>{
    const pt=svgEl.createSVGPoint(); pt.x=ev.clientX; pt.y=ev.clientY; const sp=pt.matrixTransform(svgEl.getScreenCTM().inverse());
    const day=Math.round(d0+Math.min(1,Math.max(0,(sp.x-ml)/iw))*span), x=X(day);
    hx.setAttribute('x1',x); hx.setAttribute('x2',x); hx.setAttribute('visibility','visible');
    const rows=shops.map(s=>({s,pt:pointAt(seriesFor(iid,s.id),day)})).filter(r=>r.pt).sort((a,b)=>a.pt[1]-b.pt[1]);
    tt.innerHTML=`<b>${fmtD(day)}</b>`+rows.map(r=>`<div class="ttr"><i style="background:${r.s.color}"></i><b>${r.s.name}: ${eur(r.pt[1])}</b> <span>(${unitPrice(iid,r.pt[1])})</span>${r.pt[2]?`<br><small>${esc(r.pt[2])}${r.pt[3]!=null?' · '+t('hShelf',eur(r.pt[3])):''}</small>`:''}</div>`).join('');
    const box=$('#hchart').getBoundingClientRect(); let left=ev.clientX-box.left+12; if(left>box.width-260) left=Math.max(0,left-280);
    tt.style.left=left+'px'; tt.style.top=(ev.clientY-box.top-10)+'px'; tt.style.display='block';
  };
  $('#hhit').addEventListener('mousemove',move);
  const tmove=e=>{ const x=e.touches[0]; if(x){ e.preventDefault(); move({clientX:x.clientX,clientY:x.clientY}); } };
  $('#hhit').addEventListener('touchstart',tmove,{passive:false}); $('#hhit').addEventListener('touchmove',tmove,{passive:false});
  $('#hhit').addEventListener('mouseleave',()=>{tt.style.display='none';hx.setAttribute('visibility','hidden');});
}

/* ================= Christmas ================= */
const xSeason=()=>{ const d=new Date(), m=d.getMonth(), day=d.getDate(); return (m===10&&day>=15)||m===11||(m===0&&day<=6); };
function renderXmasCount(){
  const el=$('#xCount'); if(!el) return; el.style.display=xSeason()?'':'none'; $('#fKucios').style.display=xSeason()?'':'none';
  document.body.classList.toggle('season',new Date().getMonth()===11);
  const now=new Date(), today=new Date(now.getFullYear(),now.getMonth(),now.getDate()), y=now.getFullYear();
  let eve=new Date(y,11,24);
  if(+today===+eve){ el.innerHTML=`${ico('tree')} ${t('xToday')}`; return; }
  if(+today===+new Date(y,11,25)||+today===+new Date(y,11,26)){ el.innerHTML=`${ico('tree')} ${t('xXmasDay')}`; return; }
  if(today>eve) eve=new Date(y+1,11,24);
  const n=Math.round((eve-today)/864e5);
  el.innerHTML=`${ico('tree')} `+(n===1?t('xTomorrow'):t('xDaysTo',`<b>${n}</b>`,plural(n,['day','days','diena','dienos','dienų'])));
}
const XMAS=PLANNER_DATA.xmas||{kucios:[],kaledos:[]};
const xstate=Object.assign({menu:'kucios',adults:4,kids:0,on:{},budget:{}},LS('sd_xmas',{})); xstate.budget=xstate.budget||{};
const xsave=()=>localStorage.setItem('sd_xmas',JSON.stringify(xstate));
const xOn=menu=>xstate.on[menu]||XMAS[menu].filter(x=>x.on).map(x=>x.id);
const xGuests=()=>xstate.adults+xstate.kids*KID;
function xNeeds(menu){
  const n={},sv=xGuests(),on=new Set(xOn(menu));
  for(const x of XMAS[menu]) if(on.has(x.id)&&R[x.id]){ const r=R[x.id]; for(const k in r.ing) n[k]=(n[k]||0)+r.ing[k]*(x.f||1)*sv; }
  return n;
}
function xEvaluate(menu){ const n=xNeeds(menu); let best=null; for(const set of storeSets()){ const c=costFor(n,set); if(!best||c.total<best.total) best={...c,set}; } return best; }
function xDishCost(x){ const r=R[x.id]; return servingCost(r)*(x.f||1)*xGuests(); }
function renderXmas(){
  const menu=xstate.menu, list=XMAS[menu].filter(x=>R[x.id]), on=new Set(xOn(menu)), n=list.filter(x=>on.has(x.id)).length;
  const who=t('xGuestsText',xstate.adults+xstate.kids);
  let h=`<div class="xgrid"><div class="card">
    <div class="xmenu"><button class="btn ${menu==='kucios'?'':'ghost'}" data-xmenu="kucios">${t('xKucios')}</button><button class="btn ${menu==='kaledos'?'':'ghost'}" data-xmenu="kaledos">${t('xKaledos')}</button></div>
    <p class="hint" style="margin-top:0">${t(menu==='kucios'?'xKuciosIntro':'xKaledosIntro')}</p>
    <div class="row"><div><label class="f">${t('adultsLbl')}</label><input type="number" id="xAdults" min="0" max="40" value="${xstate.adults}"></div>
      <div><label class="f">${t('kidsLbl')}</label><input type="number" id="xKids" min="0" max="40" value="${xstate.kids}"></div>
      <div><label class="f">${t('xBudget')}</label><input type="number" id="xBudget" min="0" step="1" placeholder="${esc(t('xBudgetNone'))}" value="${xstate.budget[menu]||''}"></div></div>
    <label class="f">${t('xDishes')}</label>
    ${menu==='kucios'?`<div class="count12 ${n===12?'ok12':''}">${n===12?t('xCount12',n):t('xCount',n)}</div>`:''}`;
  for(const x of list){ const r=R[x.id], probs=recipeProblems(r,true).filter(p=>p!==L(WEIGHTS[r.weight]).toLowerCase()&&p!==t('tooSlow')&&p!==t('tooHard'));
    h+=`<div class="dish"><input type="checkbox" data-xdish="${x.id}" ${on.has(x.id)?'checked':''} aria-label="${esc(rNamePlain(r))}">
      <span class="dn" data-xrec="${x.id}"><b>${rName(r)}</b><span class="tags">${recipeTags(r)}</span>${probs.length?`<span class="warnx">⚠ ${esc(t('xNotForYou',probs.slice(0,3).join(', ')))}</span>`:''}</span>
      <span class="dc">${eur(xDishCost(x))}</span></div>`; }
  h+=`<p class="hint">${t('xShopsNote')}</p>${menu==='kucios'?`<p class="hint"><a href="/kucios">${t('xPageLink')}</a></p>`:''}</div><div>`;
  if(!n){ h+=`<div class="card empty">${t('xNone')}</div></div></div>`; $('#xmasRoot').innerHTML=h; return; }
  const ev=xEvaluate(menu), g=Math.max(xGuests(),0.6);
  h+=`<div class="keys">
    <div class="stat"><div class="k">${t('xTotal')}</div><div class="v">${eur(ev.total)}</div></div>
    <div class="stat"><div class="k">${t('xPerGuest')}</div><div class="v">${eur(ev.total/g)}</div></div>
    ${xstate.budget[menu]?(()=>{ const b=xstate.budget[menu], o=ev.total>b; return `<div class="stat"><div class="k">${t(o?'xOver':'xLeft')}</div><div class="v" style="color:${o?'var(--warn)':'var(--accent)'}">${eur(Math.abs(b-ev.total))}</div><div class="bar ${o?'over':''}"><i style="width:${Math.min(100,ev.total/b*100)}%"></i></div><small>${t(o?'overBy':'ofBudget',eur(b))}</small></div>`; })()
      :`<div class="stat"><div class="k">${t('xDishes')}</div><div class="v">${n}</div></div>`}</div>
  ${xstate.budget[menu]&&ev.total>xstate.budget[menu]?`<div class="alert">${t('xOverMsg',eur(xstate.budget[menu]))}</div>`:''}
  <div class="minor">${ev.save>0.005?`<span>${ico('tag')} ${t('minorSave',`<b>${eur(ev.save)}</b>`)}</span>`:''}</div>`;
  // cooking plan: long or overnight dishes the day before
  const chosen=list.filter(x=>on.has(x.id)).map(x=>R[x.id]);
  const ahead=chosen.filter(r=>r.time>=60||/overnight|night before|day before|ahead|evening before/i.test(asSteps(r.steps).join(' ')+' '+(r.tip||''))).sort((a,b)=>b.time-a.time);
  const today=chosen.filter(r=>!ahead.includes(r)).sort((a,b)=>b.time-a.time);
  h+=`<div class="card" style="margin-bottom:14px"><h2>${t('xAhead')}</h2><p class="hint" style="margin-top:0">${t('xAheadIntro')}</p>
    <div class="row" style="align-items:start"><div><b>${t('xDayBefore')}</b><ol class="ahead">${ahead.map(r=>`<li><a href="#" data-xrec="${r.id}">${esc(rNamePlain(r))}</a> · ${r.time} min</li>`).join('')||'<li>—</li>'}</ol></div>
    <div><b>${t('xOnTheDay')}</b><ol class="ahead">${today.map(r=>`<li><a href="#" data-xrec="${r.id}">${esc(rNamePlain(r))}</a> · ${r.time} min</li>`).join('')||'<li>—</li>'}</ol></div></div></div>`;
  const uses={}; for(const r of chosen) for(const k in r.ing) (uses[k]=uses[k]||[]).push(rNamePlain(r));
  const used={}; for(const k in uses) used[k]=t('usedIn',uses[k].join(', '));
  h+=renderShop(ev,used)+`</div></div>`;
  $('#xmasRoot').innerHTML=h;
}
function openXmasRecipe(id){
  const x=[...XMAS.kucios,...XMAS.kaledos].find(x=>x.id===id)||{f:1}, r=R[id];
  const who=t('xGuestsText',xstate.adults+xstate.kids);
  $('#modal').innerHTML=recipeHead(r,slotText(r))+`<div style="margin-top:12px">${recipeBody(r,{sv:xGuests()||1,f:x.f||1,who,note:t('xPortion')})}</div>
    <div style="text-align:right;margin-top:14px"><button class="btn" id="mClose">${t('close')}</button></div>`;
  $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
}
document.addEventListener('click',e=>{
  const m=e.target.closest('[data-xmenu]'); if(m){ xstate.menu=m.dataset.xmenu; xsave(); renderXmas(); return; }
  const r=e.target.closest('[data-xrec]'); if(r){ e.preventDefault(); openXmasRecipe(r.dataset.xrec); }
});
document.addEventListener('change',e=>{
  const c=e.target.closest('[data-xdish]');
  if(c){ const menu=xstate.menu, on=new Set(xOn(menu)); c.checked?on.add(c.dataset.xdish):on.delete(c.dataset.xdish);
    xstate.on[menu]=XMAS[menu].map(x=>x.id).filter(id=>on.has(id)); xsave(); renderXmas(); return; }
  if(e.target.id==='xBudget'){ const v=Math.max(0,Math.round(+e.target.value||0)); if(v) xstate.budget[xstate.menu]=v; else delete xstate.budget[xstate.menu]; xsave(); renderXmas(); return; }
  if(e.target.id==='xAdults'||e.target.id==='xKids'){ xstate.adults=Math.max(0,+$('#xAdults').value||0); xstate.kids=Math.max(0,+$('#xKids').value||0); xsave(); renderXmas(); }
});

/* ================= stale prices banner ================= */
function renderStale(){
  const el=$('#staleBanner'); if(!el) return;
  if(!SMETA||!SMETA.generated){ el.innerHTML=''; return; }
  const days=Math.floor((Date.now()-Date.parse(SMETA.generated.replace(' ','T')))/864e5);
  el.innerHTML=days>=3?`<div class="stale">⚠ ${t('staleMsg',days)}</div>`:'';
}

/* ================= share a plan ================= */
const b64u={enc:s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
  dec:s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))))};
function sharePlan(){
  const P=state.plan, ids=new Set(P.grid.flatMap(r=>Object.values(r)));
  const data={v:1,g:P.grid,ct:!!P.cookTwice,st:P.start,a:state.adults,k:state.kids,s:state.stores,m:state.maxStores,c:state.cards,
    cu:CUSTOM.filter(r=>ids.has(r.id))};
  const url=shareUrl(); void data;
  const title=t('shareText',P.grid.length);
  if(navigator.share&&/Mobi|Android|iPhone/i.test(navigator.userAgent)) navigator.share({title,url}).catch(()=>{});
  else navigator.clipboard.writeText(url).then(()=>alert(t('shareCopied')),()=>prompt(t('shareCopied'),url));
}
function openSharedFromHash(){
  if(/^#(kaledos|kucios|xmas)$/.test(location.hash)){ history.replaceState(null,'',location.pathname+location.search); const b=document.querySelector('nav button[data-tab=xmas]'); if(b) setTimeout(()=>b.click(),0); return; }
  const m=location.hash.match(/^#plan=([\w-]+)/); if(!m) return;
  history.replaceState(null,'',location.pathname+location.search);
  let d; try{ d=JSON.parse(b64u.dec(m[1])); }catch(e){ alert(t('sharedBad')); return; }
  for(const r of d.cu||[]) if(!R[r.id]&&Object.keys(r.ing||{}).every(k=>I[k])){ CUSTOM.push({...r,custom:true}); }
  saveCustom();
  if(!Array.isArray(d.g)||!d.g.length||!d.g.every(row=>Object.values(row).every(id=>R[id]))){ alert(t('sharedBad')); return; }
  if(state.plan&&!confirm(t('sharedOpen'))) return;
  Object.assign(state,{adults:+d.a||1,kids:+d.k||0,days:d.g.length,slots:Object.keys(d.g[0]),
    stores:(d.s||state.stores).filter(x=>S[x]),maxStores:+d.m||0,cards:(d.c||[]).filter(x=>S[x])});
  state.plan={grid:d.g,cookTwice:!!d.ct,fits:true,start:d.st||tomorrowISO(),sid:Date.now().toString(36)}; state.checked=new Set();
  save(); renderSettings(); renderResults();
}

/* ================= saved plans ================= */
const loadPlans=()=>LS('sd_plans',[]);
function openPlans(saving){
  const list=loadPlans(), P=state.plan;
  let h=`<h3>${t('plansTitle')}</h3><p class="hint" style="margin-top:0">${t('plansHint')}</p>`;
  if(saving&&P) h+=`<div class="plansave"><input type="text" id="planName" value="${esc(t('planDefault',dayLabel(0)))}" aria-label="${esc(t('planName'))}"><button class="btn" id="planDoSave">${t('savePlan')}</button></div><p class="hint" id="planMsg"></p>`;
  h+=list.length?list.map((x,i)=>`<div class="planrow"><span><b>${esc(x.name)}</b><small>${esc(t('planMeta',x.plan.grid.length,peopleTextFor(x.s.adults,x.s.kids),new Date(x.saved).toLocaleDateString(PI()?'lt-LT':'en-GB')))}</small></span>
    <span><button class="btn small" data-planopen="${i}">${t('open')}</button> <button class="btn small ghost" data-plandel="${i}">${t('del')}</button></span></div>`).join('')
    :`<p class="empty">${t('plansNone')}</p>`;
  h+=`<div style="text-align:right;margin-top:12px"><button class="btn ghost" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  if($('#planDoSave')) $('#planDoSave').onclick=()=>{
    const {ev,...plan}=state.plan;
    const l=loadPlans(); l.unshift({name:$('#planName').value.trim()||t('planDefault',dayLabel(0)),saved:Date.now(),plan,s:{adults:state.adults,kids:state.kids}});
    localStorage.setItem('sd_plans',JSON.stringify(l.slice(0,30))); openPlans(false); };
  $('#modal').querySelectorAll('[data-planopen]').forEach(b=>b.onclick=()=>{
    const x=loadPlans()[+b.dataset.planopen]; if(!x.plan.grid.every(row=>Object.values(row).every(id=>R[id]))){ alert(t('sharedBad')); return; }
    Object.assign(state,{adults:x.s.adults,kids:x.s.kids,days:x.plan.grid.length,slots:Object.keys(x.plan.grid[0])});
    state.plan=JSON.parse(JSON.stringify(x.plan)); state.checked=new Set(); save(); renderSettings(); closeModal(); renderResults(); });
  $('#modal').querySelectorAll('[data-plandel]').forEach(b=>b.onclick=()=>{ const l=loadPlans(); l.splice(+b.dataset.plandel,1); localStorage.setItem('sd_plans',JSON.stringify(l)); openPlans(false); });
}
function peopleTextFor(a,k){ const sa=state.adults,sk=state.kids; state.adults=a; state.kids=k; const s=peopleText(); state.adults=sa; state.kids=sk; return s; }

/* ================= finish a plan: carry leftovers into the kitchen ================= */
document.addEventListener('click',e=>{
  if(e.target.id!=='finishPlan'||!state.plan) return;
  if(!confirm(t('finishConfirm'))) return;
  const {n}=carryLeftovers(state.plan); persistPlan(); renderSettings(); renderResults(); alert(t('finishDone',n));
});

/* ================= deals tab ================= */
let dealsMine=true, dealsAll=false;
function renderDeals(){
  const stores=dealsMine?state.stores:STORES.map(s=>s.id), rows=[];
  for(const it of ITEMS) for(const st of stores){ const d=dealInfo(it.id,st); if(!d) continue;
    const size=realSize(it.id,{src:'scraped',rec:d.rec}), f=sizeFactor(it.id,{rec:d.rec},size);
    // cheapest real price for the same amount in the other shops (prices are per the planner's standard pack)
    const others=stores.filter(x=>x!==st).map(x=>({s:x,...priceInfo(it.id,x)})).filter(x=>x.src!=='estimate').sort((a,b)=>a.p-b.p), o=others[0]||null;
    rows.push({it,st,...d,size,now:d.now*f,was:d.was*f,std:d.now,o,beaten:!!o&&o.p<d.now-0.005}); }
  rows.sort((a,b)=>b.pct-a.pct);
  const hidden=rows.filter(r=>r.beaten).length, shown=dealsAll?rows:rows.filter(r=>!r.beaten);
  const uses=k=>RECIPES.filter(r=>r.ing[k]&&allowed(r)).length;
  let h=`<div class="toolbar"><h2>${t('dealsTitle')}</h2><div class="dopts"><label><input type="checkbox" id="dealsMine" ${dealsMine?'checked':''}> ${t('dealsMine')}</label>
      <label><input type="checkbox" id="dealsAll" ${dealsAll?'checked':''}> ${t('dShowAll')}</label></div></div>
    <p class="hint" style="margin-top:0">${t('dealsIntro')} ${t('dCompareNote')}</p>${hidden&&!dealsAll?`<p class="dhid">${t('dHidden',hidden)}</p>`:''}`;
  if(!shown.length){ h+=`<p class="hint">${t('dLegal')}</p>`; $('#dealsRoot').innerHTML=h+`<p class="empty">${t('dealsNone')}</p>`; bindDeals(); return; }
  h+=`<div style="overflow-x:auto"><table class="deals"><tr><th>${t('dItem')}</th><th>${t('dShop')}</th><th>${t('dPrice')}</th><th>${t('dSave')}</th><th>${t('dCompare')}</th><th>${t('dEnds')}</th><th>${t('dUsed')}</th></tr>`;
  for(const r of shown){
    const card=S[r.st].card;
    h+=`<tr><td class="dname"><b>${esc(iName(r.it))}</b><br><a href="${esc(r.rec.url)}" target="_blank" rel="noopener" style="font-size:12.5px">${esc(r.rec.product)}</a>
      ${r.multi?`<br><span class="tag offer">${esc(r.multi.x)}</span>`:''}${r.card?`<br><span class="tag card">${esc(t('dCard',cardWith(card)))}</span>`:''}${isLow30(r.rec)?` <span class="tag low">${t('dLow')}</span>`:''}</td>
      <td data-l="${esc(t('dShop'))}">${storeTag(r.st)}</td><td data-l="${esc(t('dPrice'))}">${eur(r.now)}<s>${eur(r.was)}</s><br><small style="color:var(--muted)">${qty(r.size,r.it.unit)} · ${unitPrice(r.it.id,r.std)}</small></td>
      <td class="pct" data-l="${esc(t('dSave'))}">−${r.pct}%</td>
      <td class="cmp" data-l="${esc(t('dCompare'))}">${r.o?`${r.beaten?`<span class="tag offer">${t('dDearer',S[r.o.s].name)}</span><br>`:`<span class="tag low">${t(dealsMine?'dBestMine':'dBest')}</span><br>`}
        <span class="cmpl">${storeTag(r.o.s)} ${unitPrice(r.it.id,r.o.p)}</span>${r.o.rec?`<br><a href="${esc(r.o.rec.url)}" target="_blank" rel="noopener">${esc(r.o.rec.product)}</a> · ${eur(r.o.rec.shelf)}`:''}`
        :`<small style="color:var(--muted)">${t('dNoOther')}</small>`}</td><td data-l="${esc(t('dEnds'))}">${r.rec.until?fmtDate(r.rec.until):'—'}</td>
      <td data-l="${esc(t('dUsed'))}">${uses(r.it.id)} <button class="histbtn" data-hist="${r.it.id}" title="${esc(t('histBtn'))}" aria-label="${esc(t('histBtn'))}">${ico('chart')}</button>
        <br><button class="btn small ${state.extras[r.it.id]?'ghost':''}" data-extra="${r.it.id}" data-amt="${r.size}">${state.extras[r.it.id]?ico('check')+' '+t('dAdded'):'+ '+t('dAdd')}</button></td></tr>`;
  }
  h+=`</table></div><p style="margin:14px 0 0"><button class="btn" id="dealsPlan">${t('dealsPlan')}</button></p><p class="hint" style="margin-bottom:0">${t('dLegal')}</p>`;
  $('#dealsRoot').innerHTML=h; bindDeals();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-extra]'); if(a){ const k=a.dataset.extra; if(state.extras[k]) delete state.extras[k]; else { state.extras[k]=+a.dataset.amt; toast(t(state.plan?'addedList':'addedNoPlan')); }
    save(); renderDeals(); if(state.plan) renderResults(); return; }
  const u=e.target.closest('[data-unextra]'); if(u){ delete state.extras[u.dataset.unextra]; save(); if(state.plan) renderResults(); if($('#view-deals').style.display!=='none') renderDeals(); }
});
function bindDeals(){
  $('#dealsMine').onchange=e=>{dealsMine=e.target.checked;renderDeals();};
  $('#dealsAll').onchange=e=>{dealsAll=e.target.checked;renderDeals();};
  if($('#dealsPlan')) $('#dealsPlan').onclick=()=>{ state.preferDeals=true; save(); renderSettings(); document.querySelector('nav button[data-tab=plan]').click(); run(); };
}

/* ================= install prompt (second visit on, until dismissed) ================= */
(()=>{ const n=(+localStorage.getItem('sd_visits')||0)+1; localStorage.setItem('sd_visits',n);
  window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); if(n<2||localStorage.getItem('sd_noinstall')) return;
    const bar=$('#installBar'); bar.innerHTML=`<span>${ico('sparkle')}</span><div><b>${t('installTitle')}</b><small>${t('installText')}</small></div><button class="btn small" id="instYes">${t('installBtn')}</button><button class="x" id="instNo" aria-label="${esc(t('dismiss'))}">✕</button>`;
    bar.hidden=false;
    $('#instYes').onclick=async()=>{ bar.hidden=true; e.prompt(); try{ await e.userChoice; }catch(_){ } localStorage.setItem('sd_noinstall','1'); };
    $('#instNo').onclick=()=>{ bar.hidden=true; localStorage.setItem('sd_noinstall','1'); }; });
  window.addEventListener('appinstalled',()=>{ $('#installBar').hidden=true; localStorage.setItem('sd_noinstall','1'); }); })();
/* ================= offline app + analytics ================= */
if('serviceWorker' in navigator && (location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname)))
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
if(CF_ANALYTICS_TOKEN){ const sc=document.createElement('script'); sc.defer=true; sc.src='https://static.cloudflareinsights.com/beacon.min.js';
  sc.setAttribute('data-cf-beacon',JSON.stringify({token:CF_ANALYTICS_TOKEN})); document.head.appendChild(sc); }

/* ================= redesign: icons, hero, drawer, shop mode ================= */
function mealIcon(r){
  const n=(r.en||'').toLowerCase(), has=k=>k in r.ing;
  const byName=[[/soup|borscht|broth/,'soup'],[/pancake|blin|crepe|fritter|lietini/,'pancake'],[/salad/,'salad'],[/porridge|oat|semolina|granola|muesli/,'porridge'],
    [/sandwich|toast|bruschetta/,'sandwich'],[/pie|cake|kugel|muffin|cookie|bun/,'pie'],[/pizza/,'pizza'],[/wrap|tortilla|quesadilla|burrito/,'wrap'],[/omelet|scrambled|egg/,'egg'],
    [/smoothie|shake/,'smoothie'],[/stew|goulash|ragout|chili|curry/,'stew']];
  for(const [re,ic] of byName) if(re.test(n)) return ic;
  const byIng=[['herring','fish'],['mackerel','fish'],['fishfillet','fish'],['tuna','fish'],['breast','chicken'],['thighs','chicken'],['sausages','sausage'],['porkneck','meat'],['mince','meat'],['bacon','meat'],['ham','meat'],
    ['dumplings','dumplings'],['pasta','pasta'],['rice','rice'],['buckwheat','grain'],['barley','grain'],['potatoes','potato'],['lentils','beans'],['beans','beans'],['chickpeas','beans'],['peas','beans'],['tofu','tofu'],
    ['eggs','egg'],['curd','cheese'],['cheese','cheese'],['mushrooms','mushroom'],['cabbage','cabbage'],['beets','carrot'],['zucchini','zucchini'],['apples','apple'],['bananas','banana'],['frozenberries','berries'],['yogurt','milk'],['kefir','milk'],['bread','bread']];
  for(const [k,ic] of byIng) if(has(k)) return ic;
  return 'plate';
}
const ico=(n,cls='')=>`<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${(window.ICONS||{})[n]||''}</svg>`;
function mealTile(r){ const n=mealIcon(r); return `<span class="ic t-${(window.MEAL_TONE||{})[n]||'green'}" aria-hidden="true">${ico(n)}</span>`; }
function renderHero(){
  $('#heroBudget').value=state.budget;
  const tl=state.timeWk===state.timeWe?(state.timeWk?`≤ ${state.timeWk} min`:t('hcAnyTime')):`≤ ${state.timeWk||'∞'} / ${state.timeWe||'∞'} min`;
  const diet=[...state.restrict.map(r=>L(RESTRICT[r])),...state.allergies.map(a=>t('noX',L(ALLERGENS[a]).split(' ')[0].toLowerCase()))].join(', ')||t('hcNoDiet');
  const chips=[
    ['users',peopleText(),'sumPlan'],
    ['calendar',`${state.days} ${plural(state.days,['day','days','diena','dienos','dienų'])} · ${t('hcMeals',state.slots.length)}`,'sumPlan'],
    ['store',state.stores.map(s=>S[s].name).join(', ')||t('none'),'sumShops'],
    ['clock',tl,'sumStyle'],
    ['leaf',diet,'sumDiet'],
    ['basket',state.have.length?t('hcKitchen',state.have.length):t('hcKitchenNone'),'sumHave']];
  const one=state.maxStores===1&&state.stores.length>1;
  const extra=chips.length-2+(state.stores.length>1?1:0);
  $('#heroChips').innerHTML=chips.map(([ic,v,sec],i)=>`<button class="hchip ${i>1?'hx':''}" data-opensec="${sec}" title="${esc(v)}">${ico(ic)}<span class="v">${esc(v)}</span></button>`).join('')
    +(state.stores.length>1?`<button class="hchip tog hx ${one?'on':''}" id="oneShop" aria-pressed="${one}">${ico(one?'check':'store')}<span class="v">${t('oneShop')}</span></button>`:'')
    +`<button class="hchip hmore" id="heroMore" aria-expanded="false">+${extra} ${t('more')}</button><button class="hchip hless" id="heroLess">${t('less')}</button>`;
  $('#openSettings').innerHTML=`${ico('sliders')} ${t('adjust')}`;
}
document.addEventListener('click',e=>{ const c=e.target.closest('[data-opensec]'); if(c) openSettings(c.dataset.opensec);
  if(e.target.closest('#oneShop')){ state.maxStores=state.maxStores===1?0:1; $('#maxStores').value=state.maxStores; save(); renderSettings(); if(state.plan) run(); } });
function budgetOk(){ const raw=String($('#heroBudget').value).trim(), v=+raw; return raw!==''&&v>=1; }
let budgetTimer=null;
function budgetError(){ for(const id of ['budgetErr','budgetErr2']){ const el=$('#'+id); el.textContent=t('budgetBad',eur(state.budget)); el.hidden=false; }
  clearTimeout(budgetTimer); budgetTimer=setTimeout(hideBudgetError,6000); }
function hideBudgetError(){ for(const id of ['budgetErr','budgetErr2']) $('#'+id).hidden=true; }
$('#heroBudget').addEventListener('change',()=>{ $('#budget').value=$('#heroBudget').value; readForm(); renderHero(); });
$('#heroBudget').addEventListener('keydown',e=>{ if(e.key==='Enter'){ const ok=budgetOk(); $('#heroBudget').dispatchEvent(new Event('change')); if(ok) run(); } });
function openSettings(sec){ $('#settings').classList.add('open'); $('#settings').setAttribute('aria-hidden','false'); $('#drawerBg').classList.add('show'); document.body.style.overflow='hidden';
  const d=typeof sec==='string'&&$('#'+sec)?$('#'+sec).closest('details'):null;
  if(d){ d.open=true; const go=()=>{ const sc=$('#settings .aside-scroll'); sc.scrollTop=sc.scrollTop+d.getBoundingClientRect().top-sc.getBoundingClientRect().top-6; };
    setTimeout(()=>{ go(); d.classList.remove('flash'); void d.offsetWidth; d.classList.add('flash'); },60); setTimeout(go,260); }
  else { $('#settings .aside-scroll').scrollTop=0; $('#closeSettings').focus(); } }
function closeSettings(){ $('#settings').classList.remove('open'); $('#settings').setAttribute('aria-hidden','true'); $('#drawerBg').classList.remove('show'); document.body.style.overflow=''; renderHero(); }
$('#openSettings').onclick=openSettings; $('#closeSettings').onclick=closeSettings; $('#drawerBg').onclick=closeSettings;
$('#go2').onclick=()=>{ closeSettings(); run(); };
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ if($('#shopMode').classList.contains('show')) closeShopMode(); else if($('#settings').classList.contains('open')) closeSettings(); } });

let smStore=null, wakeLock=null;
function openShopMode(){ const ev=state.plan&&state.plan.ev; if(!ev) return; smStore=null; renderShopMode(); $('#shopMode').classList.add('show'); document.body.style.overflow='hidden';
  if('wakeLock' in navigator) navigator.wakeLock.request('screen').then(w=>wakeLock=w).catch(()=>{}); history.pushState({sm:1},''); }
function closeShopMode(fromPop){ $('#shopMode').classList.remove('show'); document.body.style.overflow=''; if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null;}
  if(!fromPop&&history.state&&history.state.sm) history.back(); renderResults(); }
window.addEventListener('popstate',()=>{ if($('#shopMode').classList.contains('show')) closeShopMode(true); });
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&$('#shopMode').classList.contains('show')&&'wakeLock' in navigator)
  navigator.wakeLock.request('screen').then(w=>wakeLock=w).catch(()=>{}); });
function renderShopMode(){
  const ev=shopEv(), lines=ev.lines, stores=[...new Set(lines.map(l=>l.store))].sort((a,b)=>lines.filter(l=>l.store===b).length-lines.filter(l=>l.store===a).length);
  if(smStore&&!stores.includes(smStore)) smStore=null;
  const shown=lines.filter(l=>!smStore||l.store===smStore), done=lines.filter(l=>state.checked.has(l.k)).length;
  let h=`<div class="sm-hd"><div class="r"><button id="smBack">${t('smBack')}</button><span>${done} / ${lines.length} ✓</span></div><h2>${t('shopList')}</h2>${'wakeLock' in navigator?`<small class="sm-awake">${ico('sparkle')} ${t('smAwake')}</small>`:''}<div class="sm-prog"><i style="width:${lines.length?done/lines.length*100:0}%"></i></div></div>`;
  if(stores.length>1) h+=`<div class="sm-tabs"><button data-smst="" class="${!smStore?'on':''}">${t('smAll')} · ${lines.length}</button>${stores.map(st=>`<button data-smst="${st}" class="${smStore===st?'on':''}">${S[st].name} · ${lines.filter(l=>l.store===st).length}</button>`).join('')}</div>`;
  h+='<div class="sm-body">';
  const item=l=>{ const it=I[l.k], on=state.checked.has(l.k), sz=l.packs>1?`${l.packs} × ${qty(l.size,it.unit)}`:qty(l.size,it.unit);
    return `<div class="sm-it ${on?'done':''}" data-smk="${l.k}"><span class="sm-ck">${on?'✓':''}</span><span class="t">${esc(iName(it))}<small>${sz}${PI()?'':' · '+esc(it.lt)}${smStore||stores.length<2?'':' · '+S[l.store].name}</small></span><span class="p">${eur(l.cost)}</span></div>`; };
  const todo=shown.filter(l=>!state.checked.has(l.k)).sort((a,b)=>I[a.k].cat.localeCompare(I[b.k].cat)||iName(I[a.k]).localeCompare(iName(I[b.k])));
  let c=''; for(const l of todo){ if(I[l.k].cat!==c){ c=I[l.k].cat; h+=`<div class="sm-aisle">${esc(cat(c))}</div>`; } h+=item(l); }
  const own=smStore?[]:(state.ownItems||[]), ownTodo=own.filter(o=>!state.checked.has('o:'+o.id));
  if(ownTodo.length){ h+=`<div class="sm-aisle">${esc(t('ownTitle'))}</div>`+ownTodo.map(o=>`<div class="sm-it" data-smk="o:${esc(o.id)}"><span class="sm-ck"></span><span class="t">${esc(o.n)}<small>${esc(o.q||'')}</small></span><span class="p"></span></div>`).join(''); }
  if(!todo.length&&!ownTodo.length) h+=`<div class="sm-done">${ico('check')} ${t('smDone')}</div>`;
  const got=shown.filter(l=>state.checked.has(l.k));
  const ownGot=own.filter(o=>state.checked.has('o:'+o.id));
  if(got.length||ownGot.length){ h+=`<div class="sm-div">— ${t('smBought')} —</div>`; for(const l of got) h+=item(l); h+=ownGot.map(o=>`<div class="sm-it done" data-smk="o:${esc(o.id)}"><span class="sm-ck">✓</span><span class="t">${esc(o.n)}<small>${esc(o.q||'')}</small></span><span class="p"></span></div>`).join(''); }
  h+='</div>';
  $('#shopMode').innerHTML=h;
  $('#smBack').onclick=()=>closeShopMode();
  $('#shopMode').querySelectorAll('[data-smst]').forEach(b=>b.onclick=()=>{ smStore=b.dataset.smst||null; renderShopMode(); });
  $('#shopMode').querySelectorAll('[data-smk]').forEach(el=>el.onclick=()=>{ const k=el.dataset.smk; state.checked.has(k)?state.checked.delete(k):state.checked.add(k); persistPlan(); onCheck(k,state.checked.has(k)); renderShopMode(); });
}
document.addEventListener('click',e=>{ if(e.target.closest('[data-shopmode]')||e.target.closest('#listbar')) openShopMode(); });

/* ================= user features ================= */
document.addEventListener('click',e=>{
  const h=e.target.closest('[data-have],[data-unhave]'); if(!h) return;
  const k=h.dataset.have||h.dataset.unhave, before={have:[...state.have],haveQty:{...state.haveQty},checked:[...state.checked]};
  if(h.dataset.have){ if(!state.have.includes(k)) state.have.push(k); delete state.haveQty[k]; state.checked.delete(k); }
  else state.have=state.have.filter(x=>x!==k);
  const redraw=()=>{ save(); renderSettings(); if(state.plan) renderResults(); if($('#view-xmas').style.display!=='none') renderXmas(); };
  redraw(); toast(t(h.dataset.have?'haveDone':'unhaveDone',esc(iName(I[k]))),t('undoBtn'),()=>{ state.have=before.have; state.haveQty=before.haveQty; state.checked=new Set(before.checked); redraw(); });
});
function shareUrl(){
  const P=state.plan, ids=new Set(P.grid.flatMap(r=>Object.values(r)));
  const data={v:1,g:P.grid,ct:!!P.cookTwice,st:P.start,a:state.adults,k:state.kids,s:state.stores,m:state.maxStores,c:state.cards,cu:CUSTOM.filter(r=>ids.has(r.id))};
  return location.origin+location.pathname+'#plan='+b64u.enc(JSON.stringify(data));
}
function openQR(){
  const url=shareUrl(); let svg='';
  try{ svg=qrSvg(url,{label:t('qrTitle')}); }catch(e){ alert(t('qrTooLong')); return; }
  $('#modal').innerHTML=`<div class="qrbox"><h3 style="margin:0">${t('qrTitle')}</h3>${svg}<p class="hint" style="margin:0;max-width:340px">${t('qrHint')}</p>
    <div style="display:flex;gap:8px"><button class="btn ghost" id="qrCopy">${ico('link')} ${t('qrCopy')}</button><button class="btn ghost" id="mClose">${t('close')}</button></div></div>`;
  $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#qrCopy').onclick=()=>navigator.clipboard.writeText(url).then(()=>alert(t('shareCopied')),()=>prompt(t('shareCopied'),url));
}
let a11yQueued=false;
function a11yLabels(){ a11yQueued=false;
  document.querySelectorAll('label.f').forEach(lb=>{ const n=lb.nextElementSibling; if(!lb.htmlFor&&n&&/^(INPUT|SELECT|TEXTAREA)$/.test(n.tagName)){ if(!n.id) n.id='f'+Math.random().toString(36).slice(2,8); lb.htmlFor=n.id; } });
  document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(i=>{ if(!(i.labels&&i.labels.length)) i.setAttribute('aria-label',i.placeholder); });
}
new MutationObserver(()=>{ if(!a11yQueued){ a11yQueued=true; requestAnimationFrame(a11yLabels); } }).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{ const m=$('#recMore'); if(m&&m.open&&(!m.contains(e.target)||e.target.closest('.menu button'))) setTimeout(()=>m.open=false,0); });
$('#importCustom').addEventListener('change',()=>{ $('#recMore').open=false; });

/* ================= UX review helpers ================= */
// 3 quick swap: cycle through the cheapest fitting alternatives for one meal
const swapSeen={};
/* ---- shopping list as plain text (to send to someone) ---- */
function listText(ev,title){ const by={}; for(const l of ev.lines)(by[l.store]=by[l.store]||[]).push(l);
  const out=[title,''];
  for(const st of Object.keys(by).sort((a,b)=>by[b].length-by[a].length)){ out.push(`${S[st].name} (${eur(by[st].reduce((a,l)=>a+l.cost,0))})`);
    for(const l of by[st]) out.push(`☐ ${PI()?I[l.k].lt:I[l.k].name} – ${l.packs} × ${qty(l.size,I[l.k].unit)}`); out.push(''); }
  if(ev===shopEv()&&(state.ownItems||[]).length){ out.push(t('ownTitle')); for(const o of state.ownItems) out.push(`☐ ${o.n}${o.q?' – '+o.q:''}`); out.push(''); }
  out.push(`${t('stTotal')}: ${eur(ev.total)}`,'7dienos.eimantask.com'); return out.join('\n'); }
document.addEventListener('click',async e=>{ const b=e.target.closest('[data-sendlist]'); if(!b) return;
  const ev=b.dataset.sendlist==='plan'?shopEv():xEvaluate(xstate.menu), txt=listText(ev,t('shopList'));
  if(navigator.share&&matchMedia('(hover:none)').matches){ try{ await navigator.share({title:t('shopList'),text:txt}); return; }catch(err){ if(err.name==='AbortError') return; } }
  if(await copyText(txt)) toast(t('listCopied')); });
/* ---- calendar file (.ics) with the week's meals ---- */
function downloadIcs(){ const P=state.plan; if(!P) return; const hrs={b:'0800',l:'1300',s:'1600',d:'1800'}, dur={b:30,l:45,s:15,d:60};
  const pad=n=>String(n).padStart(2,'0'), ds=d=>`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`, now=new Date(), stamp=now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Septynios Dienos//LT','CALSCALE:GREGORIAN'];
  const clean=x=>String(x).replace(/<[^>]+>/g,'').replace(/[,;\\]/g,m=>'\\'+m);
  P.grid.forEach((row,d)=>{ const day=dayDate(d); for(const s in row){ if(isLeftoverLunch(P,d,s)) continue; const r=R[row[s]], h=hrs[s]||'1200';
    const end=new Date(day.getFullYear(),day.getMonth(),day.getDate(),+h.slice(0,2),+h.slice(2)+(dur[s]||30));
    ics.push('BEGIN:VEVENT',`UID:${ds(day)}-${s}-${r.id}@7dienos.eimantask.com`,`DTSTAMP:${stamp}`,`DTSTART:${ds(day)}T${h}00`,`DTEND:${ds(end)}T${pad(end.getHours())}${pad(end.getMinutes())}00`,
      `SUMMARY:${clean(L(SLOTS[s]))}: ${clean(rNamePlain(r))}`,`DESCRIPTION:${clean(r.time+' min · '+Object.keys(r.ing).map(k=>PI()?I[k].lt:I[k].name).join(', '))}`,'END:VEVENT'); } });
  ics.push('END:VCALENDAR');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([ics.join('\r\n')],{type:'text/calendar'})); a.download='mitybos-planas.ics'; document.body.appendChild(a); a.click(); a.remove();
  toast(t('calDone')); }
/* ---- toast + undo ---- */
let toastT=null, undoSnap=null, toastFn=null, toastLeft=0, toastAt=0;
function hideToast(){ $('#toast').classList.remove('show'); toastFn=null; clearTimeout(toastT); }
function toast(msg,btn,fn){ const el=$('#toast'), ms=btn?10000:3500;
  el.innerHTML=`<span>${msg}</span>`+(btn?`<button title="${esc(t('undoKey'))}">${btn}</button>`:'')+`<i class="tbar" style="animation-duration:${ms}ms"></i>`;
  toastFn=btn?fn:null; if(btn) el.querySelector('button').onclick=()=>{ const f=toastFn; hideToast(); f&&f(); };
  el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  clearTimeout(toastT); toastLeft=ms; toastAt=Date.now(); toastT=setTimeout(hideToast,ms); }
(()=>{ const el=$('#toast'); const pause=()=>{ if(!el.classList.contains('show')) return; clearTimeout(toastT); toastLeft-=Date.now()-toastAt; el.classList.add('paused'); };
  const resume=()=>{ if(!el.classList.contains('show')) return; el.classList.remove('paused'); toastAt=Date.now(); toastT=setTimeout(hideToast,Math.max(1500,toastLeft)); };
  el.addEventListener('mouseenter',pause); el.addEventListener('mouseleave',resume); el.addEventListener('focusin',pause); el.addEventListener('focusout',resume); })();
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'&&toastFn&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)){ e.preventDefault(); const f=toastFn; hideToast(); f(); }
  else if(e.key==='Escape'&&$('#toast').classList.contains('show')&&!$('#modalBg').classList.contains('show')) hideToast(); });
function snapPlan(){ if(!state.plan) return; const {ev,...P}=state.plan; undoSnap={P:JSON.stringify(P),c:[...state.checked],k:kitchenSnap()}; }
function offerUndo(){ if(!undoSnap) return; const snap=undoSnap, msg=lastCarry?t('autoCarry',lastCarry)+' '+t('undoMsg'):t('undoMsg'); lastCarry=0; toast(msg,t('undoBtn'),()=>{ if(snap.k){ restoreKitchen(snap.k); renderSettings(); } state.plan=JSON.parse(snap.P); state.checked=new Set(snap.c); renderResults(); toast(t('undone')); }); }
function quickSwap(d,s){
  const P=state.plan, cur=P.grid[d][s], key=d+'|'+s, seen=swapSeen[key]=swapSeen[key]||new Set([cur]);
  const alts=(s==='b'&&sameBreakfastOn()?breakfastPool():pool(s,d,feedsLunch(P,d,s))).filter(id=>id!==cur).map(id=>{const g=P.grid.map(x=>({...x}));g[d][s]=id;syncLeftovers({...P,grid:g});return {id,tt:evaluate(g).total};}).sort((a,b)=>a.tt-b.tt);
  if(!alts.length){ alert(t('swapNone')); return; }
  let pick=alts.slice(0,8).find(a=>!seen.has(a.id));
  if(!pick){ seen.clear(); seen.add(cur); pick=alts[0]; }
  seen.add(pick.id); snapPlan(); setMeal(P.grid,d,s,pick.id); syncLeftovers(P); renderResults(); offerUndo();
  const m=document.querySelector(`.meal[data-d="${d}"][data-s="${s}"]`); if(m){ m.classList.add('flash'); const b=m.querySelector('.swap'); if(b) b.focus(); }
}
// 6 long "used in" lists collapse to a count
function usedInHtml(uses){
  const body=uses.replace(/^[^:]*:\s*/,''), n=body.split(', ').length;
  return n<=2?`<small class="usedin">${esc(uses)}</small>`:`<details class="usedin"><summary>${t('usedInN',n)}</summary>${esc(body)}</details>`;
}
// 7 price freshness badge
function renderFresh(){
  const el=$('#freshBadge'); if(!el) return;
  if(!SMETA||!SMETA.generated){ el.innerHTML=`<i></i>${t('freshNone')}`; el.classList.add('old'); return; }
  const g=new Date(SMETA.generated.replace(' ','T')), now=new Date(), day=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime();
  const dd=Math.round((day(now)-day(g))/864e5), hm=g.toLocaleTimeString(PI()?'lt-LT':'en-GB',{hour:'2-digit',minute:'2-digit'});
  const n=Object.values(SMETA.stores||{}).filter(m=>m.found>=ITEMS.length*0.5).length;
  el.innerHTML=`<i></i>`+(dd<=0?t('freshToday',hm,n):dd===1?t('freshYday',hm,n):t('freshDate',g.toLocaleDateString(PI()?'lt-LT':'en-GB',{day:'numeric',month:'short'}),n));
  el.classList.toggle('old',dd>=3);
}
// 5 "more tabs" hint when the tab row scrolls
function navHint(){ const n=$('#navwrap nav'), w=$('#navwrap'); w.classList.toggle('more',n.scrollWidth-n.clientWidth-n.scrollLeft>8); }
$('#navwrap nav').addEventListener('scroll',navHint,{passive:true}); window.addEventListener('resize',navHint);
// 9 focus: keep Tab inside open dialogs, give focus back when they close
const FOCUSABLE='a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
function topLayer(){ if($('#shopMode').classList.contains('show')) return $('#shopMode'); if($('#modalBg').classList.contains('show')) return $('#modal'); if($('#settings').classList.contains('open')) return $('#settings'); return null; }
document.addEventListener('keydown',e=>{
  if(e.key!=='Tab') return; const L=topLayer(); if(!L) return;
  const f=[...L.querySelectorAll(FOCUSABLE)].filter(x=>x.offsetParent!==null); if(!f.length) return;
  const first=f[0], last=f[f.length-1];
  if(!L.contains(document.activeElement)){ e.preventDefault(); first.focus(); }
  else if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
});
const lastFocus=new Map();
function watchLayer(el,cls,box){ new MutationObserver(()=>{ const on=el.classList.contains(cls);
  if(on&&!lastFocus.has(el)){ lastFocus.set(el,document.activeElement); setTimeout(()=>{ const b=(box||el); if(!b.contains(document.activeElement)){ const f=b.querySelector(FOCUSABLE); if(f) f.focus({preventScroll:true}); } },30); }
  else if(!on&&lastFocus.has(el)){ const p=lastFocus.get(el); lastFocus.delete(el); if(p&&document.contains(p)) p.focus({preventScroll:true}); } }).observe(el,{attributes:true,attributeFilter:['class']}); }
watchLayer($('#modalBg'),'show',$('#modal')); watchLayer($('#settings'),'open'); watchLayer($('#shopMode'),'show');

/* ================= init ================= */
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===b));
  $('#view-plan').style.display=b.dataset.tab==='plan'?'':'none';
  $('#view-prices').style.display=b.dataset.tab==='prices'?'':'none';
  $('#view-recipes').style.display=b.dataset.tab==='recipes'?'':'none';
  $('#view-xmas').style.display=b.dataset.tab==='xmas'?'':'none';
  $('#view-deals').style.display=b.dataset.tab==='deals'?'':'none';
  $('#listbar').style.display=b.dataset.tab==='plan'?'':'none';
  if(b.dataset.tab==='deals') renderDeals();
  if(b.dataset.tab==='xmas'){ renderXmas(); renderXmasCount(); }
  document.body.classList.toggle('xmas',b.dataset.tab==='xmas');
  if(b.dataset.tab==='prices') renderPrices();
  if(b.dataset.tab==='recipes') renderRecipes();
});
$('#go').onclick=()=>{ if(String($('#heroBudget').value)!==String(state.budget)){ const ok=budgetOk(); $('#budget').value=$('#heroBudget').value; readForm(); renderHero(); if(!ok) return; } run(); };
initFeatures();
if(needAltsNow()) loadAlts().then(()=>{ if(state.plan) renderResults(); if($('#view-prices').style.display!=='none') renderPrices(); });
applyLang();
openSharedFromHash();
window.addEventListener('hashchange',openSharedFromHash);
if(!state.plan) setTimeout(run,30);                      // plan first: show a plan straight away (after the page has painted)
