// Extra planner features: price alerts, cheapest week, one-shop trip, shelf-price converter, freezer meals,
// automatic leftovers, cook mode, cook-ahead sessions, ingredient swaps, household members, monthly budget,
// live shared shopping list, "add to my week" links and the fridge printout.
// Loaded before the app's own files (app-core.js … app.js), which call these functions and initFeatures().

const FTXT={
  alertsTitle:['Watched prices','Stebimos kainos'],
  alertLow:['lowest in 30 days','žemiausia per 30 d.'], alertOffer:['offer −{0}%','akcija −{0} %'],
  alertDismiss:['Hide until tomorrow','Slėpti iki rytojaus'],
  alertNotify:['Also notify me when the app is closed','Pranešti ir kai programėlė uždaryta'],
  alertNotifyOn:['You will get a notification when a watched price drops (installed app, Chrome/Edge).','Gausite pranešimą, kai stebima kaina nukris (įdiegta programėlė, Chrome/Edge).'],
  alertNotifyNo:['This browser cannot check prices in the background. You will see alerts here when you open the app.','Ši naršyklė negali tikrinti kainų fone. Pranešimus matysite čia, kai atidarysite programėlę.'],
  watchAdd:['Watch this price','Stebėti kainą'], watchOn:['Watched: you will see it when it is cheap','Stebima: pamatysite, kai atpigs'],
  watchHint:['Tap the bell next to a product to watch it. When its price is the lowest in 30 days or on offer, it is shown at the top of the plan.','Spustelėkite varpelį prie prekės, kad ją stebėtumėte. Kai jos kaina bus žemiausia per 30 dienų ar akcijoje, ji bus parodyta plano viršuje.'],
  watchCount:['Watching {0:product|products}','Stebite: {0:prekę|prekes|prekių}'],
  cheapBtn:['Cheapest possible week','Pigiausia įmanoma savaitė'],
  cheapNote:['Cheapest week: the lowest cost found, ignoring the budget. No meal repeats more than {0} times.','Pigiausia savaitė: mažiausia rasta kaina, nepaisant biudžeto. Joks patiekalas nesikartoja daugiau nei {0} k.'],
  tripLbl:['Shopping in one shop today?','Šiandien perkate vienoje parduotuvėje?'], tripAll:['As planned','Pagal planą'],
  tripMore:['Everything from {0}: {1}, that is {2} more than splitting between shops.','Viskas iš {0}: {1}, t. y. {2} brangiau nei perkant keliose parduotuvėse.'],
  tripSame:['Everything from {0}: {1}, the same as the plan.','Viskas iš {0}: {1}, tiek pat, kiek pagal planą.'],
  tripElse:['Cheaper elsewhere, if you pass by another shop later: {0}','Kitur pigiau, jei vėliau užsuksite į kitą parduotuvę: {0}'],
  kgBtn:['Convert a shelf price','Perskaičiuoti lentynos kainą'],
  kgPrice:['Price on the shelf (€)','Kaina lentynoje (€)'], kgSize:['Pack size on the shelf','Pakuotės dydis lentynoje'],
  kgResult:['For the planner pack ({0}): {1}','Plano pakuotei ({0}): {1}'], kgSave:['Use this price','Naudoti šią kainą'],
  autoCarry:['Last plan’s leftovers moved to your kitchen: {0:product|products}.','Ankstesnio plano likučiai perkelti į virtuvę: {0:produktas|produktai|produktų}.'],
  freezeBtn:['Cook double and freeze one meal','Išvirti dvigubai ir vieną kartą užšaldyti'],
  freezeOn:['Cooking double: one meal goes to the freezer ✓ (tap to undo)','Verdama dvigubai: vienas kartas į šaldiklį ✓ (spustelėkite, kad atšauktumėte)'],
  freezeTag:['+1 to freezer','+1 į šaldiklį'], fromFreezer:['from the freezer','iš šaldiklio'],
  fzNote:['From the freezer: just reheat. It costs nothing this week.','Iš šaldiklio: tik pašildykite. Šią savaitę tai nieko nekainuoja.'],
  freezerLbl:['In the freezer','Šaldiklyje'],
  freezerHint:['Meals you cooked double. When you finish a plan they move here, and the next plan serves them first, for free.','Dvigubai išvirti patiekalai. Baigus planą jie perkeliami čia, o kitas planas juos patiekia pirmiausia, nemokamai.'],
  freezerEmpty:['Empty. In the plan, open a soup or stew and choose “Cook double”.','Tuščia. Plane atverkite sriubą ar troškinį ir pasirinkite „Išvirti dvigubai“.'],
  freezesWell:['freezes well','tinka šaldyti'],
  cookBtn:['Cook step by step','Gaminti žingsnis po žingsnio'],
  cookStep:['Step {0} of {1}','Žingsnis {0} iš {1}'], cookPrev:['Back','Atgal'], cookNext:['Next','Toliau'], cookDone:['Done','Baigta'],
  cookIng:['Ingredients','Ingredientai'], cookTimer:['{0} min timer','{0} min laikmatis'], cookTimeUp:['Time is up','Laikas baigėsi'],
  cookAwake:['The screen stays on','Ekranas neužges'], cookStop:['Stop','Sustabdyti'],
  batchBtn:['Cook ahead','Gaminti iš anksto'], batchTitle:['Cook-ahead session','Gaminimas iš anksto'],
  batchHint:['Cook several meals in one go, for example on Sunday. Tick the meals; the steps below start the longest ones first.','Išvirkite kelis patiekalus vienu kartu, pavyzdžiui, sekmadienį. Pažymėkite patiekalus – žemiau ilgiausi darbai prasideda pirmi.'],
  batchPrep:['1. Prepare everything first','1. Pirmiausia viską paruoškite'], batchVeg:['Wash, peel and chop','Nuplaukite, nulupkite ir supjaustykite'], batchMeat:['Prepare the meat and fish','Paruoškite mėsą ir žuvį'],
  batchOrder:['2. Cook in this order','2. Gaminkite šia tvarka'], batchStore:['3. Store','3. Laikymas'],
  batchFridge:['fridge, eat by {0}','šaldytuve, suvalgyti iki {0}'], batchFreeze:['freeze, move to the fridge the evening before {0}','užšaldyti, perkelti į šaldytuvą vakare prieš {0}'],
  batchTime:['About {0} min of cooking in one go, instead of {1} min on separate days.','Apie {0} min gaminimo vienu kartu vietoj {1} min atskiromis dienomis.'],
  batchNone:['No meals in this plan keep well enough to cook ahead.','Šiame plane nėra patiekalų, kuriuos verta gaminti iš anksto.'],
  batchFirst:['Start first – the longest','Pradėkite pirmiausia – ilgiausiai trunka'], batchThen:['While it cooks','Kol verda'],
  swapNo:['Substitute: {0} → {1}','Pakaitalas: {0} → {1}'], swapEverywhere:['use in all recipes','keisti visuose receptuose'],
  swapCheaper:['cheaper: {0} (−{1})','pigiau: {0} (−{1})'], swapActive:['Swapped in all recipes:','Pakeista visuose receptuose:'],
  swapDone:['{0} → {1} in all recipes','{0} → {1} visuose receptuose'], swapInstead:['instead of {0}','vietoj: {0}'],
  membersLbl:['Household members (optional)','Šeimos nariai (nebūtina)'],
  membersHint:['Add each person to set their portion size and diet. Meals are picked so everyone can eat them.','Įrašykite kiekvieną žmogų – jo porciją ir mitybą. Parenkami patiekalai, kuriuos gali valgyti visi.'],
  memberAdd:['Add person','Pridėti žmogų'], memberName:['Name','Vardas'], memberRemove:['Remove','Pašalinti'], memberN:['Person {0}','Žmogus {0}'],
  mAdult:['Adult','Suaugęs'], mKid:['Child','Vaikas'],
  mSmall:['Small portion','Maža porcija'], mNormal:['Normal portion','Įprasta porcija'], mLarge:['Large portion (active)','Didelė porcija (aktyvus)'],
  mDiet:['Diet and allergies','Mityba ir alergijos'], mDietNone:['eats everything','valgo viską'],
  monthLbl:['Monthly food budget (€, optional)','Mėnesio maisto biudžetas (€, nebūtina)'],
  monthHint:['Items you tick on the shopping list count as spent.','Pirkinių sąraše pažymėtos prekės skaičiuojamos kaip išleistos.'],
  monthCard:['{0}: spent {1} of {2}','{0}: išleista {1} iš {2}'],
  monthLeft:['{0} left · this plan still needs {1}','liko {0} · šiam planui dar reikia {1}'],
  monthOver:['{0} over the monthly budget','mėnesio biudžetas viršytas {0}'],
  liveBtn:['Shared list','Bendras sąrašas'], liveTitle:['Shared shopping list','Bendras pirkinių sąrašas'],
  liveHint:['Anyone with this link sees the list and can tick items. Ticks appear on every phone within a second. The list is deleted after 45 days without use.','Kas turi šią nuorodą, mato sąrašą ir gali žymėti prekes. Pažymėjimai visuose telefonuose atsiranda per sekundę. Nenaudojamas sąrašas ištrinamas po 45 dienų.'],
  liveCopy:['Copy link','Kopijuoti nuorodą'], liveStop:['Stop sharing','Nebebendrinti'], liveOn:['Shared list is on','Bendras sąrašas įjungtas'],
  liveErr:['Could not reach the server. Try again when you are online.','Nepavyko pasiekti serverio. Bandykite, kai būsite prisijungę.'],
  liveGone:['This shared list no longer exists.','Šio bendro sąrašo nebėra.'], liveLoading:['Loading the list…','Įkeliamas sąrašas…'],
  liveOffline:['Offline – ticks sync when you are back online','Neprisijungta – pažymėjimai susisinchronizuos vėliau'],
  liveOwn:['Make my own plan','Susidaryti savo planą'], liveStopped:['The list is no longer shared.','Sąrašas nebebendrinamas.'],
  addTitle:['Add to my week','Įtraukti į mano savaitę'], addWhere:['Instead of which meal?','Vietoj kurio patiekalo?'],
  addBtn:['Add','Įtraukti'], addDone:['{0} added to the plan','{0} įtraukta į planą'],
  printList:['Shopping list','Pirkinių sąrašas'],
  diffTip:['How hard to make: {0}','Kaip sunku pagaminti: {0}'], weightTip:['How filling: {0}','Kiek sotus patiekalas: {0}'],
  otherIng:['+ Product not in the list…','+ Prekės nėra sąraše…'], otherIngName:['Product name','Prekės pavadinimas'],
  otherIngHint:['Missing a product? Choose “Product not in the list” and type it; we will add it to the price list.','Trūksta prekės? Pasirinkite „Prekės nėra sąraše“ ir įrašykite ją – pridėsime ją į kainų sąrašą.'],

  more:['more','daugiau'], less:['less','mažiau'], addMissing:['This recipe is no longer on the site.','Šio recepto svetainėje nebėra.'],
  ownKeep:['Every week','Kas savaitę'], ownKeepTip:['Keep this item on every new list','Palikti šią prekę kiekviename naujame sąraše'],
  pkNote:['Pack counts changed for {0:item|items}: {1}.','Pakeistas {0:prekės|prekių|prekių} pakuočių skaičius: {1}.'], pkReset:['Undo all','Atstatyti viską'], howPrices:['How prices are collected','Kaip renkamos kainos'], freezeOff:['Not cooking extra for the freezer','Papildomai šaldikliui negaminsite'],
  newTitle:['What’s new','Kas naujo'], newText:['<b>Balanced week</b>: enough protein every day, and the same side dish not too often. <b>Aisles</b>: the shopping list follows your walk through the shop (change the order in shopping mode). <b>What you paid</b>: enter the receipt total under the list. <b>Earlier weeks</b>: repeat a week you liked (More → My plans). <b>Bigger text</b>: the Aa button at the top.','<b>Subalansuota savaitė</b>: kasdien pakankamai baltymų, o tas pats garnyras – ne per dažnai. <b>Skyriai</b>: pirkinių sąrašas eina taip, kaip vaikštote po parduotuvę (tvarką pakeisite apsipirkimo režime). <b>Kiek sumokėjote</b>: po sąrašu įrašykite kasos čekio sumą. <b>Ankstesnės savaitės</b>: pakartokite patikusią savaitę (Daugiau → Mano planai). <b>Didesnis tekstas</b>: mygtukas Aa viršuje.'],
  ownTitle:['My items','Mano prekės'], ownName:['Item, e.g. coffee','Prekė, pvz., kava'], ownQty:['Amount','Kiekis'], ownAdd:['Add','Pridėti'], ownAdded:['Added: {0}','Pridėta: {0}'], ownDel:['Remove','Pašalinti'],
  pkLess:['One pack less','Viena pakuote mažiau'], pkMore:['One pack more','Viena pakuote daugiau'], pkChanged:['changed by you','pakeitėte jūs'],
  inboxExport:['Download all','Atsisiųsti viską'], inboxOld:['Suggestions are deleted automatically after 6 months.','Pasiūlymai automatiškai ištrinami po 6 mėnesių.'],
  photoBtn:['Send a photo','Siųsti nuotrauką'], photosTitle:['How visitors made it','Taip pagamino lankytojai'], photoBy:['Photo: {0}','Nuotr. {0}'], photoVisitor:['Visitor’s photo','Lankytojo nuotrauka'], photoFoot:['Send a photo of your dish','Atsiųsti patiekalo nuotrauką'],
  photoTitle:['Cooked it? Send us a photo','Pagaminote? Atsiųskite nuotrauką'],
  photoText:['Photos of food made by visitors are shown on the recipe pages as examples, so others can see what the dish really looks like. Attach 1–3 photos to the email: daylight, the whole plate, no people in the picture.','Lankytojų pagaminto maisto nuotraukos rodomos receptų puslapiuose kaip pavyzdys – kad kiti matytų, kaip patiekalas atrodo iš tikrųjų. Prie laiško prisekite 1–3 nuotraukas: dienos šviesoje, matosi visa lėkštė, be žmonių.'],
  photoNote:['By sending you confirm that you took the photo and allow it to be shown on 7dienos.eimantask.com. You can ask for it to be removed at any time.','Siųsdami patvirtinate, kad nuotrauką darėte patys, ir leidžiate ją rodyti svetainėje 7dienos.eimantask.com. Bet kada galite paprašyti ją pašalinti.'],
  photoVia:['Open an email with:','Atidaryti laišką per:'], photoSubj:['Photo: {0}','Nuotrauka: {0}'], photoAny:['my dish','mano patiekalas'],
  photoBody:['Recipe: {0}\n\nPhoto attached. I took it myself and allow it to be shown on 7dienos.eimantask.com.\nName to show with the photo (optional): \n','Receptas: {0}\n\nNuotrauka prisegta. Nuotrauką dariau aš ir leidžiu ją rodyti svetainėje 7dienos.eimantask.com.\nVardas, kurį rodyti prie nuotraukos (nebūtina): \n'],
  sendDirect:['Send','Siųsti'], sendSent:['Sent – thank you!','Išsiųsta – ačiū!'], sendFail:['Could not send. Check the connection or use email below.','Nepavyko išsiųsti. Patikrinkite ryšį arba siųskite el. paštu žemiau.'],
  sendReply:['Your email, if you would like a reply (optional)','Jūsų el. paštas, jei norite atsakymo (nebūtina)'], sendReplyPh:['name@example.com','vardas@pastas.lt'],
  mailOr:['Or send it by email:','Arba siųskite el. paštu:'],
  inboxTitle:['Suggestions inbox','Pasiūlymų dėžutė'], inboxEmpty:['No suggestions yet.','Pasiūlymų dar nėra.'], inboxDel:['Delete','Ištrinti'], inboxBad:['Wrong key.','Neteisingas raktas.'], inboxKey:['Inbox key','Dėžutės raktas'], inboxReply:['Reply to','Atsakyti'],
  mailVia:['Send with:','Siųsti per:'], mailOther:['Other email app','Kitą pašto programą'],
  mailAddr:['or write to {0} yourself','arba parašykite patys adresu {0}'], mailAddrCopy:['copy address','kopijuoti adresą'],
  mailAddrCopied:['Address copied.','Adresas nukopijuotas.'],
  qCheapT:['Cheapest recipes','Pigiausi receptai'], qCheapS:['from {0} a portion · a whole day ≈ {1} in your shops','nuo {0} porcijai · visa diena ≈ {1} jūsų parduotuvėse'],
  qXmasT:['Kūčios table with prices','Kūčių stalas su kainomis'], qXmasS:['{0} dishes for {1} ≈ {2} in your shops, whole packs','{0} patiekalų {1} asm. ≈ {2} jūsų parduotuvėse (visos pakuotės)'],
  qXmasPage:['All Kūčios recipes','Visi Kūčių receptai'],
  qRecT:['All recipes with prices','Visi receptai su kainomis'], qRecS:['{0} recipes, cost of a portion in Lithuanian shops','{0} receptų, porcijos kaina Lietuvos parduotuvėse'],
  donBtn:['Buy me a coffee','Nupirkti kavos'], printWeek:['Print for the fridge (A4)','Spausdinti ant šaldytuvo (A4)'],
  overTitle:['This week’s plan is over','Šios savaitės planas baigėsi'], overText:['Make a new plan, or repeat this one with today’s prices.','Sudarykite naują planą arba pakartokite šį su šiandienos kainomis.'],
  repeatThis:['Repeat this week','Pakartoti šią savaitę'], histOpen:['Earlier weeks','Ankstesnės savaitės'],
  soloTip:['Cooking for one? Cook dinner for two days: tomorrow’s lunch is the leftovers, and fewer packs are left over.','Gaminate vienam? Vakarienę gaminkite dviem dienoms: rytojaus pietūs bus likučiai, o pakuočių liks mažiau.'], soloOn:['Turn it on','Įjungti'],
  weeksTitle:['Earlier weeks','Ankstesnės savaitės'], histHint:['The last 8 plans you used, kept automatically. Repeat one with today’s prices, or keep it for good.','Paskutiniai 8 planai, kuriais naudojotės, išsaugomi automatiškai. Pakartokite su šiandienos kainomis arba išsaugokite visam laikui.'],
  repeat:['Repeat','Pakartoti'], keep:['Keep','Išsaugoti'], keptDone:['Saved in your plans.','Išsaugota jūsų planuose.'], histNone:['No earlier weeks yet.','Ankstesnių savaičių dar nėra.'],
  repeatDone:['Same meals again, from tomorrow, with today’s prices.','Tie patys patiekalai nuo rytojaus su šiandienos kainomis.'],
  textSize:['Text size','Teksto dydis'], ts0:['normal','įprastas'], ts1:['larger','didesnis'], ts2:['largest','didžiausias'], textNow:['Text size: {0}','Teksto dydis: {0}'],
  qLess:['Fewer: {0}','Mažiau: {0}'], qMore:['More: {0}','Daugiau: {0}'], qGo:['Make the plan','Sudaryti planą'],
  liveTicked:['Ticked: {0}','Pažymėta: {0}'], liveUnticked:['Unticked: {0}','Atžymėta: {0}'], liveAddedSr:['{0:item|items} added to the list','Į sąrašą pridėta: {0:prekė|prekės|prekių}'],
  aisleEdit:['Change the order of aisles in {0}','Keisti skyrių tvarką: {0}'], aisleTitle:['Aisle order – {0}','Skyrių tvarka – {0}'],
  aisleHint:['The list follows this order. Move the aisles to match the shop you go to.','Sąrašas rodomas šia tvarka. Sudėliokite skyrius taip, kaip jūsų parduotuvėje.'],
  aisleUp:['Move {0} up','Perkelti aukščiau: {0}'], aisleDown:['Move {0} down','Perkelti žemiau: {0}'], aisleDone:['Done','Baigta'], aisleReset:['Default order','Įprasta tvarka'],
  paidTitle:['What did you pay at the till?','Kiek sumokėjote kasoje?'],
  paidHint:['Enter the total from the receipt: you will see exactly what you spent, and the monthly budget uses the real amount.','Įrašykite čekio sumą: matysite, kiek tiksliai išleidote, o mėnesio biudžete bus tikra suma.'],
  paidFor:['Paid at {0}','Sumokėta {0}'],
  paidMore:['You paid {0}, the plan expected {1}: {2} more.','Sumokėjote {0}, planuota {1}: {2} daugiau.'],
  paidLess:['You paid {0}, the plan expected {1}: {2} less.','Sumokėjote {0}, planuota {1}: {2} mažiau.'],
  pushBtn:['Notify me about new suggestions','Pranešti apie naujus pasiūlymus'], pushHint:['on this phone or computer, at most every 3 hours','šiame telefone ar kompiuteryje, ne dažniau kaip kas 3 val.'],
  pushOn:['Notifications about new suggestions are on for this device.','Pranešimai apie naujus pasiūlymus šiame įrenginyje įjungti.'], pushOff:['Turn off','Išjungti'],
  pushDenied:['The browser did not allow notifications.','Naršyklė neleido pranešimų.'],
  pushNo:['This browser cannot show notifications. On an iPhone, add the site to the Home Screen first.','Ši naršyklė negali rodyti pranešimų. iPhone telefone pirma pridėkite svetainę prie pradžios ekrano.'],
  pushTitle:['Septynios Dienos','Septynios Dienos'], pushBody:['A new suggestion is waiting in the inbox.','Dėžutėje laukia naujas pasiūlymas.'],
  stTitle:['Statistics','Statistika'], stNone:['No visits counted yet.','Apsilankymų dar nesuskaičiuota.'], stHint:['Last {0} days.','Paskutinės {0} d.'],
  stVisits:['Visits','Apsilankymai'], stViews:['Page views','Peržiūros'], stPlans:['Plans made','Sudaryta planų'], stShop:['Lists used in a shop','Sąrašai parduotuvėje'], stShares:['Shared','Pasidalinta'],
  stMain:['Main measure: {0} of plans reach the shop (shopping mode opened).','Pagrindinis rodiklis: {0} planų pasiekia parduotuvę (atidarytas apsipirkimo režimas).'],
  stDays:['By day','Pagal dienas'], stDay:['Day','Diena'], stFrom:['Where visits come from','Iš kur ateina'], stSites:['Websites that link here','Svetainės, kurios nukreipia'],
  stPages:['Pages','Puslapiai'], stUse:['What people use','Kuo naudojamasi'], stDevices:['Devices','Įrenginiai'], stLangs:['Browser language','Naršyklės kalba'],
  stPrivacy:['Counted without cookies and without keeping addresses: only daily totals.','Skaičiuojama be slapukų ir nesaugant adresų: tik dienos sumos.'],
  batchCookLbl:['Cook twice a week: lunches and dinners from a few big dishes that keep','Gaminti du kartus per savaitę: pietums ir vakarienei – keli dideli, gerai išsilaikantys patiekalai'],
  batchFrom:['♻ Cooked on {0}','♻ Pagaminta {0}'],
  batchNote:['Cooked on {0} for several meals: no cooking needed today. Changing that meal changes these too.','Pagaminta {0} keliems kartams – šiandien gaminti nereikia. Pakeitus tą patiekalą, pasikeis ir šie.'],
  cookBatch:['Cook {0:portion|portions} in one go: the rest are for the next days (see "Cook ahead").','Gaminkite {0:porciją|porcijas|porcijų} vienu kartu – likusios kitoms dienoms (žr. „Gaminti iš anksto“).'],
  nPortions:['{0:portion|portions}','{0:porcija|porcijos|porcijų}'],
  carryAsk:['Did you shop for this plan? Probably left over: {0}.','Ar apsipirkote pagal šį planą? Tikriausiai liko: {0}.'], carryBtn:['Move them to "I have"','Perkelti į „Jau turiu“'],
  cookRead:['Read aloud','Skaityti balsu'], cookReadOn:['Reading aloud','Skaitoma balsu'],
  doubtCheaper:['{0} may sell it for {1} a pack: check it’s the right product','{0} gal parduoda už {1} pakuotę – patikrinkite, ar tai tas pats produktas'],
  xNy:['New Year’s Eve','Naujieji metai'], xPageLinkNy:['The New Year table with prices on one page →','Naujųjų metų stalas su kainomis viename puslapyje →'],
  xNyIntro:['New Year’s Eve: party snacks, salads, something hot and something sweet. Much of it can be made on 30–31 December.','Naujųjų metų naktį – užkandžiai, mišrainės, kas nors karšto ir saldaus. Daug ką galima pagaminti iš anksto, gruodžio 30–31 d.'],
  stTreatBatch:['Plans with treats: {0} · cooking twice a week: {1}','Planų su skanėstais: {0} · gaminant du kartus per savaitę: {1}'],
  stPaidShops:['Receipts by shop','Kvitai pagal parduotuves'], stShopCol:['Shop','Parduotuvė'], stLess:['Paid less','Mažiau'], stSame:['About the same','Maždaug tiek'], stMore:['Paid more','Daugiau'],
  stPaidHint:['Compared with the plan. A shop with many "more" answers has prices to check first.','Palyginti su planu. Parduotuvės, kurioje dažnai sumokama daugiau, kainas verta tikrinti pirmiausia.'],
  pushWeekTitle:['Your week on Septynios Dienos','Septynių Dienų savaitė'],
  pushWeek:['{visits} visits · {plans} plans ({treat} with treats) · {shop} lists in a shop · receipts: {under} less, {close} about the same, {over} more · {suggestions} suggestions','Apsilankymai: {visits} · planai: {plans} (su skanėstais: {treat}) · parduotuvėje: {shop} · kvitai: {under} mažiau, {close} tiek pat, {over} daugiau · pasiūlymai: {suggestions}'],
  mayContain:['Check the label (depends on the brand):','Patikrinkite etiketę (priklauso nuo gamintojo):'],
  labelTag:['check the label: {0}','patikrinkite etiketę: {0}'],
  allergyHint:['Sausages, ham, sweets, crisps and bread differ by brand: the shopping list marks the ones to check for your allergens.','Dešrelės, kumpis, saldumynai, traškučiai ir duona skiriasi pagal gamintoją: pirkinių sąraše pažymėta, kurių etiketę patikrinti dėl jūsų alergenų.'],
  treatDaysLbl:['How often a treat','Kaip dažnai skanėstas'], treatAll:['Every day','Kasdien'], treatThree:['3 times a week (Wed, Fri, Sun)','3 kartus per savaitę (tr., pn., sk.)'],
  treatWeekend:['At weekends','Savaitgaliais'], treatOne:['Once a week (Sunday)','Kartą per savaitę (sekmadienį)'],
  stepsOffline:['The steps need an internet connection the first time. Open this recipe again when you are online.','Gaminimo žingsniams pirmą kartą reikia interneto. Atidarykite receptą dar kartą, kai būsite prisijungę.'],
};
// "No kefir? Use yogurt." ratio = amount of the substitute per unit of the original (same unit only)
const SWAPS={yogurt:[['sourcream',1]],sourcream:[['yogurt',1]],
  thighs:[['breast',1]],breast:[['thighs',1]],porkneck:[['thighs',1]],ham:[['sausages',1]],sausages:[['ham',1]],bacon:[['ham',1]],
  rice:[['buckwheat',1],['barley',1]],buckwheat:[['rice',1]],barley:[['rice',1],['buckwheat',1]],pasta:[['rice',1]],
  semolina:[['oats',1]],oats:[['semolina',1]],lentils:[['peas',1]],peas:[['lentils',1]],beans:[['chickpeas',1]],chickpeas:[['beans',1]],
  tuna:[['mackerel',1]],mackerel:[['tuna',1],['herring',1]],herring:[['mackerel',1]],tomatoes:[['passata',1]],passata:[['tomatoes',1]],
  honey:[['jam',1],['sugar',0.8]],jam:[['honey',1]],walnuts:[['sunflower',1]],sunflower:[['walnuts',1]],raisins:[['prunes',1]],prunes:[['raisins',1]],
  frozenberries:[['apples',1]],zucchini:[['pepper',1]],pepper:[['zucchini',1]]};
// soups, stews and bakes that freeze and reheat well
const FREEZE=new Set(['peasoup','chickensoup','borscht','cabbagesoup','mushroomsoup','vegsoup','lentilstew','lentilsoup','kotletai','troskinti','bolognese',
  'kugelis','balandeliai','stuffedpeppers','vegstew','chickpeacurry','mushroombean','kopustiene','porkroast','lentilrice']);
const MF={adult:{s:0.75,m:1,l:1.3},kid:{s:0.45,m:0.6,l:0.8}};
const NOMETA={fz:{},extra:{}};
const ING0=new WeakMap();
let genMeta=null, lastCarry=0, tripMemo=null, cookState=null, cookWake=null, cookTick=null;
const LIVE={ws:null,room:null,role:null,data:null,retry:0,pend:[],putT:null};

function todayISO(){ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function randId(n){ const a=crypto.getRandomValues(new Uint8Array(n)); return btoa(String.fromCharCode(...a)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
const lang=()=>PI()?'lt-LT':'en-GB';
const dayLbl=(d,short)=>{ const dd=dayDate(d); return dd.toLocaleDateString(lang(),{weekday:short?'short':'long'})+' '+dd.toLocaleDateString(lang(),{month:'numeric',day:'numeric'}); };

/* ---------- household members ---------- */
function membersOn(){ return Array.isArray(state.members)&&state.members.length>0; }
function memberServings(){ return state.members.reduce((a,m)=>a+((MF[m.kind]||MF.adult)[m.size]||1),0); }
function allRestrict(){ return [...new Set([...state.restrict,...(membersOn()?state.members.flatMap(m=>m.restrict||[]):[])])]; }
function allAllergies(){ return [...new Set([...state.allergies,...(membersOn()?state.members.flatMap(m=>m.allergies||[]):[])])]; }
function syncMemberCounts(){ if(!membersOn()) return; state.adults=state.members.filter(m=>m.kind!=='kid').length; state.kids=state.members.filter(m=>m.kind==='kid').length;
  ['adults','kids'].forEach(k=>{ const el=$('#'+k); if(el) el.value=state[k]; }); }
function renderMembers(){
  const box=$('#members'); if(!box) return; const ms=state.members||[];
  const row=$('#adults').closest('.row'); row.hidden=ms.length>0; $('[data-t=kidsHint]').hidden=ms.length>0;
  const opt=(v,cur,lbl)=>`<option value="${v}" ${v===cur?'selected':''}>${lbl}</option>`;
  let h=`<label class="f">${t('membersLbl')}</label>${ms.length?'':`<p class="hint" style="margin-top:0">${t('membersHint')}</p>`}`;
  ms.forEach((m,i)=>{ const diet=[...(m.restrict||[]).map(r=>L(RESTRICT[r])),...(m.allergies||[]).map(a=>t('noX',L(ALLERGENS[a]).split(' ')[0].toLowerCase()))].join(', ')||t('mDietNone');
    h+=`<div class="member" data-mi="${i}"><div class="mrow"><input type="text" maxlength="24" data-mname value="${esc(m.name||'')}" placeholder="${esc(t('memberN',i+1))}" aria-label="${esc(t('memberName'))}">
      <select data-mkind aria-label="${esc(t('memberName'))}">${opt('adult',m.kind,t('mAdult'))}${opt('kid',m.kind,t('mKid'))}</select>
      <select data-msize>${opt('s',m.size,t('mSmall'))}${opt('m',m.size,t('mNormal'))}${opt('l',m.size,t('mLarge'))}</select>
      <button type="button" class="x" data-mdel title="${esc(t('memberRemove'))}" aria-label="${esc(t('memberRemove'))}">✕</button></div>
      <details><summary>${t('mDiet')}: <span class="sum">${esc(diet)}</span></summary>
      <div class="chips">${Object.entries(RESTRICT).map(([k,v])=>chip(L(v),(m.restrict||[]).includes(k),`data-mr="${k}"`)).join('')}</div>
      <div class="chips">${Object.entries(ALLERGENS).map(([k,v])=>chip(L(v),(m.allergies||[]).includes(k),`data-ma="${k}"`,'bad')).join('')}</div></details></div>`; });
  h+=`<button type="button" class="btn small ghost" id="mAdd">${ico('plus')} ${t('memberAdd')}</button>
    <label class="f">${t('monthLbl')}</label><input type="number" id="monthBudget" min="0" step="10" value="${state.monthBudget||''}" placeholder="0"><p class="hint">${t('monthHint')}</p>`;
  const open=[...box.querySelectorAll('.member details')].map(d=>d.open);
  box.innerHTML=h; box.querySelectorAll('.member details').forEach((d,i)=>{ if(open[i]) d.open=true; });
}
function membersChanged(){ syncMemberCounts(); save(); renderSettings(); renderSummaries(); }

/* ---------- swaps ---------- */
function swapOk(k){ const it=I[k]; if(!it) return false;
  if(state.dislikes.includes(k)||it.al.some(a=>allAllergies().includes(a))) return false;
  return !allRestrict().some(rs=>it.kind.some(x=>RESTRICT_KINDS[rs].includes(x))); }
function swapAlts(k){ return (SWAPS[k]||[]).filter(([to])=>I[to]&&I[to].unit===I[k].unit&&swapOk(to)); }
function applySwaps(){ const sw=state.swaps||{};
  for(const r of RECIPES){ if(!ING0.has(r)) ING0.set(r,{...r.ing}); const base=ING0.get(r), ing={};
    for(const k in base){ const to=sw[k], alt=to&&(SWAPS[k]||[]).find(x=>x[0]===to);
      if(alt&&I[to]&&I[to].unit===I[k].unit) ing[to]=(ing[to]||0)+base[k]*alt[1]; else ing[k]=(ing[k]||0)+base[k]; }
    r.ing=ing; } }
function setSwap(from,to){ const old={...(state.swaps||{})}; state.swaps=state.swaps||{}; if(to) state.swaps[from]=to; else delete state.swaps[from];
  applySwaps(); save(); afterKitchenChange();
  if(to) toast(t('swapDone',esc(iName(I[from])),esc(iName(I[to]))),t('undoBtn'),()=>{ state.swaps=old; applySwaps(); save(); afterKitchenChange(); }); }
function afterKitchenChange(){ renderSettings(); if(state.plan) renderResults(); if($('#modalBg').classList.contains('show')) closeModal(); }
function swapsHtml(r){ // shown under a recipe's ingredients
  const base=ING0.get(r)||r.ing, sw=state.swaps||{}, out=[];
  for(const k in base){ if(sw[k]&&r.ing[sw[k]]) out.push(`${esc(iName(I[sw[k]]))} <span class="q">(${t('swapInstead',esc(iName(I[k])))})</span> <button class="linkbtn" data-unswap="${k}">${t('undoBtn')}</button>`);
    else { const a=swapAlts(k)[0]; if(a) out.push(`${t('swapNo',esc(iName(I[k]).toLowerCase()),esc(iName(I[a[0]]).toLowerCase()))} <button class="linkbtn" data-swapfrom="${k}" data-swapto="${a[0]}">${t('swapEverywhere')}</button>`); } }
  return out.length?`<div class="swaps">${ico('swap')} ${out.join(' · ')}</div>`:''; }
function swapSuggest(l){ // a clearly cheaper substitute for one shopping-list line
  if((state.swaps||{})[l.k]) return ''; let best=null;
  const cur=l.need*bestStore(l.k,state.stores).p/I[l.k].pack;
  for(const [to,ratio] of swapAlts(l.k)){ const c=l.need*ratio*bestStore(to,state.stores).p/I[to].pack, save=cur-c; if(save>=0.3&&save>=cur*0.15&&(!best||save>best.save)) best={to,save}; }
  return best?` <button class="linkbtn swapbtn" data-swapfrom="${l.k}" data-swapto="${best.to}">${t('swapCheaper',esc(iName(I[best.to]).toLowerCase()),eur(best.save))}</button>`:''; }
function activeSwapsHtml(){ const sw=state.swaps||{}, ks=Object.keys(sw).filter(k=>I[k]&&I[sw[k]]); if(!ks.length) return '';
  return `<p class="swaps">${ico('swap')} ${t('swapActive')} ${ks.map(k=>`<span class="chip on small">${esc(iName(I[k]))} → ${esc(iName(I[sw[k]]))} <button class="x" data-unswap="${k}" aria-label="${esc(t('undoBtn'))}">✕</button></span>`).join(' ')}</p>`; }

/* ---------- freezer and leftovers ---------- */
function curMeta(){ const m=genMeta||(state.plan&&state.plan.meta); return m&&m.fz&&m.extra?m:NOMETA; }
function placeFreezer(slots,days,twice){ const out={}, fr=(state.freezer||[]).filter(x=>R[x.id]);
  fr.slice(0,Math.max(1,Math.floor(days/2))).forEach((x,i)=>{ const r=R[x.id], pref=r.slots.includes('l')?['l','d']:['d','l'];
    for(let k=0;k<days;k++){ const day=(1+i*2+k)%days;
      for(const s of pref){ if(!slots.includes(s)||(twice&&s==='d'&&day<days-1)) continue;
        const c=day+'|'+s; if(!out[c]){ out[c]=x.id; return; } } } });
  return out; }
function kitchenSnap(){ return {have:[...state.have],haveQty:{...state.haveQty},freezer:JSON.parse(JSON.stringify(state.freezer||[]))}; }
function restoreKitchen(k){ state.have=k.have; state.haveQty=k.haveQty; state.freezer=k.freezer; save(); }
// How many days a part-used pack keeps (opened cans and jars, fresh food in the fridge); by aisle unless listed.
// A plan's leftovers move into "I have" only while they still keep, so last week's milk or minced meat isn't counted on.
const LIFE_CAT={'Grains & pasta':365,'Pantry':60,'Snacks & nuts':120,'Frozen':90,'Bakery':5,'Vegetables & fruit':10,'Dairy & eggs':5,'Meat & fish':2};
const LIFE={potatoes:30,onions:30,garlic:60,carrots:21,cabbage:21,beets:30,apples:21,oranges:14,cucumbers:5,tomatoes:6,zucchini:7,pepper:7,mushrooms:4,dill:4,bananas:5,cranberries:7,
  eggs:21,cheese:14,butter:30,surelis:7,sourcream:7,condmilk:14,crispbread:60,tortillas:14,bread:4,passata:5,beans:3,chickpeas:3,corn:3,tofu:3,pickles:30,sauerkraut:14,
  mayo:60,jam:30,honey:365,sugar:365,starch:365,yeast:60,gelatin:365,cocoa:365,poppy:180,sausages:5,ham:4,bacon:7,herring:4,mackerel:4,tuna:2,sprats:2,crisps:7,cornsticks:14,biscuits:60,halva:60,chocolate:180};
const lifeOf=k=>LIFE[k]??LIFE_CAT[I[k].cat]??7;
const planAge=P=>Math.max(0,Math.round((Date.now()-new Date(P.start+'T12:00:00').getTime())/864e5));
// shopping-list lines whose leftovers are worth keeping: more than a crumb, and still good
function leftoverLines(P,ev){ const age=planAge(P);
  return ev.lines.filter(l=>{ const it=I[l.k]; return l.left>0.5&&!(it.unit!=='pcs'&&l.left<it.pack*0.05)&&lifeOf(l.k)>age+1&&!(state.have.includes(l.k)&&!(state.haveQty[l.k]>0)); }); }
function carryLeftovers(P){ // a plan is over: leftovers into "I have", double-cooked meals into the freezer
  const before=kitchenSnap(), ev=evaluate(P.grid), keep=new Set(leftoverLines(P,ev)); let n=0;
  for(const x of ev.have) if(x.partial){ const rest=(state.haveQty[x.k]||0)-x.need; if(rest>0) state.haveQty[x.k]=+rest.toFixed(1); else { delete state.haveQty[x.k]; state.have=state.have.filter(k=>k!==x.k); } }
  for(const l of ev.lines) if(keep.has(l)){
    const left=+l.left.toFixed(1);
    if(!state.have.includes(l.k)) state.have.push(l.k);
    state.haveQty[l.k]=+((state.haveQty[l.k]||0)+left).toFixed(1); n++;
  }
  const M=P.meta||NOMETA; state.freezer=state.freezer||[];
  for(const c in M.fz){ const i=state.freezer.findIndex(x=>x.id===M.fz[c]); if(i>=0) state.freezer.splice(i,1); }
  for(const c in M.extra){ const [d,s]=c.split('|'), id=P.grid[+d]&&P.grid[+d][s]; if(id) state.freezer.push({id,date:todayISO()}); }
  P.finished=true; save(); return {n,before}; }
function shoppedEnough(P){ const ev=P&&P.ev; if(!ev||!ev.lines.length||P.finished) return false;
  return ev.lines.filter(l=>state.checked.has(l.k)).length>=Math.max(1,ev.lines.length*0.5); }
function freezerHtml(){ const fr=(state.freezer||[]).filter(x=>R[x.id]);
  return `<label class="f">${ico('snow')} ${t('freezerLbl')}</label><p class="hint" style="margin-top:0">${t('freezerHint')}</p>`+(fr.length?`<div class="chips">${fr.map((x,i)=>`<span class="chip on">${esc(rNamePlain(R[x.id]))} <button type="button" class="x" data-fzdel="${i}" aria-label="${esc(t('memberRemove'))}">✕</button></span>`).join('')}</div>`:`<p class="hint">${t('freezerEmpty')}</p>`); }

/* ---------- price alerts ---------- */
function watchAlerts(){ const out=[];
  for(const k of state.watch||[]){ if(!I[k]) continue; let best=null;
    for(const s of state.stores){ const inf=priceInfo(k,s); if(inf.src!=='scraped') continue; const d=dealInfo(k,s), low=isLow30(inf.rec); if(!d&&!low) continue;
      if(!best||inf.p<best.p) best={k,s,p:inf.p,d,low}; }
    if(best) out.push(best); }
  return out; }
function alertsHtml(){ const a=watchAlerts(); if(!a.length) return ''; const sig=todayISO()+':'+a.map(x=>x.k+x.s+x.p).join(',');
  if(localStorage.getItem('sd_alertsHide')===sig) return '';
  const canBg='serviceWorker' in navigator&&'Notification' in window;
  return `<div class="alerts" id="alertsBox"><b>${ico('bell')} ${t('alertsTitle')}</b><ul>${a.map(x=>`<li><span class="n">${esc(iName(I[x.k]))}</span> <span class="tag low">${[x.low?t('alertLow'):'',x.d?t('alertOffer',x.d.pct):''].filter(Boolean).join(' · ')}</span> <b>${eur(x.p)}</b> <span class="q">${S[x.s].name}</span></li>`).join('')}</ul>
    <div class="arow">${canBg&&Notification.permission!=='granted'?`<button class="linkbtn" id="alertsNotify">${t('alertNotify')}</button>`:''}<button class="linkbtn" id="alertsHide" data-sig="${esc(sig)}">${t('alertDismiss')}</button></div></div>`; }
function watchBtn(id){ const on=(state.watch||[]).includes(id); return `<button class="histbtn watch ${on?'on':''}" data-watch="${id}" aria-pressed="${on}" title="${esc(t(on?'watchOn':'watchAdd'))}" aria-label="${esc(t(on?'watchOn':'watchAdd'))}">${ico('bell')}</button>`; }
// the service worker checks watched prices once a day (installed app with periodic background sync)
async function syncWatch(){ try{
  const c=await caches.open('sd-meta'), names=Object.fromEntries((state.watch||[]).filter(k=>I[k]).map(k=>[k,iName(I[k])]));
  await c.put('/__watch',new Response(JSON.stringify({watch:Object.keys(names),names,stores:state.stores,cards:state.cards,title:t('alertsTitle')}),{headers:{'content-type':'application/json'}}));
  if(Notification.permission!=='granted') return false;
  const reg=await navigator.serviceWorker.ready; if(!reg.periodicSync) return false;
  const st=await navigator.permissions.query({name:'periodic-background-sync'}).catch(()=>({state:'denied'})); if(st.state!=='granted') return false;
  await reg.periodicSync.register('sd-prices',{minInterval:12*3600e3}); return true; }catch(e){ return false; } }

/* ---------- money: one-shop trip, monthly budget ---------- */
function tripNow(){ const tr=LS('sd_trip',null); return tr&&tr.d===todayISO()&&state.stores.includes(tr.s)?tr.s:null; }
function shopEv(){ const P=state.plan; if(!P) return null; const ev=P.ev||evaluate(P.grid), st=tripNow(); if(!st) return ev;
  const key=JSON.stringify([st,ev.total,ev.lines.map(l=>l.k+l.packs),[...state.checked].length]);
  if(tripMemo&&tripMemo.k===key) return tripMemo.v;
  const v=costFor(needs(P.grid),[st]); v.set=[st]; v.trip=st; v.base=ev; applyPackAdj(v,P); tripMemo={k:key,v}; return v; }
function tripHtml(ev){ const P=state.plan; if(!P||state.stores.length<2) return ''; const st=ev.trip;
  let h=`<div class="trip"><span class="lbl">${ico('store')} ${t('tripLbl')}</span><div class="chips">${chip(t('tripAll'),!st,'data-trip=""')}${state.stores.map(s=>chip(S[s].name,st===s,`data-trip="${s}"`)).join('')}</div>`;
  if(st){ const d=ev.total-ev.base.total; h+=`<p class="hint">${Math.abs(d)<0.005?t('tripSame',S[st].name,eur(ev.total)):t('tripMore',S[st].name,`<b>${eur(ev.total)}</b>`,`<b>${eur(d)}</b>`)}</p>`;
    const cheaper=ev.lines.map(l=>{ const b=ev.base.lines.find(x=>x.k===l.k); return b&&b.store!==st&&l.cost-b.cost>0.2?`${esc(iName(I[l.k]).toLowerCase())} ${S[b.store].name} −${eur(l.cost-b.cost)}`:null; }).filter(Boolean);
    if(cheaper.length) h+=`<p class="hint">${t('tripElse',cheaper.join(', '))}</p>`; }
  return h+'</div>'; }
function recordSpend(){ const P=state.plan, ev=P&&shopEv(); if(!ev) return; if(!P.sid){ P.sid=Date.now().toString(36); persistPlan(); } const log=LS('sd_spend',{}), key=P.sid;
  // the receipt total where you entered one, otherwise the planned price of what you ticked
  const paid=P.paid||{}, a=Object.keys(paid).reduce((s,k)=>s+paid[k],0)+ev.lines.filter(l=>!(paid[l.store]>0)&&state.checked.has(l.k)).reduce((s,l)=>s+l.cost,0);
  if(a>0) log[key]={d:todayISO(),a:+a.toFixed(2)}; else delete log[key];
  localStorage.setItem('sd_spend',JSON.stringify(log)); }
function monthCardHtml(ev){ const mb=+state.monthBudget; if(!(mb>0)) return '';
  const ym=todayISO().slice(0,7), spent=Object.values(LS('sd_spend',{})).filter(x=>x&&x.d&&x.d.startsWith(ym)).reduce((a,x)=>a+x.a,0);
  const paid=(state.plan&&state.plan.paid)||{}, need=ev.lines.filter(l=>!state.checked.has(l.k)&&!(paid[l.store]>0)).reduce((a,l)=>a+l.cost,0), left=mb-spent;
  const m=new Date().toLocaleDateString(lang(),{month:'long'}), mn=m.charAt(0).toUpperCase()+m.slice(1);
  return `<div class="mcard"><div class="mrow"><b>${t('monthCard',mn,eur(spent),eur(mb))}</b><span class="${left<need?'warn':''}">${left>=0?t('monthLeft',eur(left),eur(need)):t('monthOver',eur(-left))}</span></div>
    <div class="bar ${spent+need>mb?'over':''}" role="img" aria-label="${esc(eur(spent)+' / '+eur(mb))}"><i style="width:${Math.min(100,spent/mb*100)}%"></i><i class="plan" style="width:${Math.max(0,Math.min(100-spent/mb*100,need/mb*100))}%"></i></div></div>`; }

/* ---------- aisles: the shopping list in the order you walk through the shop ---------- */
// A typical Lithuanian supermarket: fruit and vegetables by the entrance, then bread, meat and fish, dairy, dry goods, frozen.
const AISLES=['Vegetables & fruit','Bakery','Meat & fish','Dairy & eggs','Grains & pasta','Pantry','Snacks & nuts','Frozen'];
function aisleOrder(st){ const own=((state.aisles||{})[st]||[]).filter(c=>AISLES.includes(c)); return [...own,...AISLES.filter(c=>!own.includes(c))]; }
function aisleIdx(st,c){ const i=aisleOrder(st).indexOf(c); return i<0?99:i; }
let aisleOpen=false;
function aisleEditHtml(st){
  if(!aisleOpen) return `<p class="sm-aedit"><button class="linkbtn" id="smAisles">${ico('sliders')} ${t('aisleEdit',S[st].name)}</button></p>`;
  const o=aisleOrder(st);
  return `<div class="sm-aisles"><b>${t('aisleTitle',S[st].name)}</b><p class="hint">${t('aisleHint')}</p><ol>${o.map((c,i)=>`<li><span>${esc(cat(c))}</span>
    <button class="pkb" data-amove="${i}" data-adir="-1" ${i?'':'disabled'} aria-label="${esc(t('aisleUp',cat(c)))}">↑</button><button class="pkb" data-amove="${i}" data-adir="1" ${i<o.length-1?'':'disabled'} aria-label="${esc(t('aisleDown',cat(c)))}">↓</button></li>`).join('')}</ol>
    <p><button class="btn small" id="smAislesDone">${t('aisleDone')}</button> <button class="linkbtn" id="smAislesReset">${t('aisleReset')}</button></p></div>`; }
document.addEventListener('click',e=>{
  const st=()=>{ const lines=shopEv().lines, ss=[...new Set(lines.map(l=>l.store))]; return smStore||(ss.length===1?ss[0]:''); };
  if(e.target.closest('#smAisles')){ aisleOpen=true; renderShopMode(); const f=$('#shopMode [data-amove]'); if(f) f.focus(); return; }
  if(e.target.closest('#smAislesDone')){ aisleOpen=false; renderShopMode(); return; }
  if(e.target.closest('#smAislesReset')){ const s=st(); if(s&&state.aisles) delete state.aisles[s]; save(); renderShopMode(); return; }
  const mv=e.target.closest('[data-amove]'); if(!mv) return; const s=st(); if(!s) return;
  const o=aisleOrder(s), i=+mv.dataset.amove, j=i+(+mv.dataset.adir); if(j<0||j>=o.length) return;
  [o[i],o[j]]=[o[j],o[i]]; state.aisles=state.aisles||{}; state.aisles[s]=o; save(); renderShopMode();
  const b=$(`#shopMode [data-amove="${j}"][data-adir="${mv.dataset.adir}"]`)||$(`#shopMode [data-amove="${j}"]`); if(b) b.focus(); });

/* ---------- what you paid at the till, from the receipt ---------- */
function paidHtml(ev){ const P=state.plan; if(!P||!ev||!ev.lines.length) return ''; const paid=P.paid||{}, by={};
  for(const l of ev.lines) by[l.store]=(by[l.store]||0)+l.cost;
  const sts=Object.keys(by).sort((a,b)=>by[b]-by[a]), got=sts.filter(s=>paid[s]>0);
  const pl=got.reduce((a,s)=>a+by[s],0), pd=got.reduce((a,s)=>a+paid[s],0), more=pd>pl+0.005;
  return `<details class="paidbox" ${got.length?'open':''}><summary>${ico('cart')} ${t('paidTitle')}</summary><p class="hint">${t('paidHint')}</p>
    <div class="paidrows">${sts.map(s=>`<label><span>${esc(S[s].name)}</span><input type="number" inputmode="decimal" min="0" step="0.01" data-paid="${s}" value="${paid[s]>0?paid[s]:''}" placeholder="${by[s].toFixed(2)}" aria-label="${esc(t('paidFor',S[s].name))}"> €</label>`).join('')}</div>
    ${got.length?`<p class="${more?'alert':'ok'} paidres" role="status">${t(more?'paidMore':'paidLess',eur(pd),eur(pl),eur(Math.abs(pd-pl)))}</p>`:''}</details>`; }
document.addEventListener('change',e=>{ const i=e.target.closest('[data-paid]'); if(!i||!state.plan) return;
  const P=state.plan, st=i.dataset.paid, v=parseFloat(String(i.value).replace(',','.'));
  P.paid=P.paid||{}; if(v>0) P.paid[st]=Math.round(v*100)/100; else delete P.paid[st];
  if(v>0){ P.paidSent=P.paidSent||{}; if(!P.paidSent[st]){ P.paidSent[st]=1; const pl=shopEv().lines.filter(l=>l.store===st).reduce((a,l)=>a+l.cost,0), r=v/Math.max(pl,0.01); hit('paid',(r<0.9?'under':r>1.1?'over':'close')+':'+st); } }
  persistPlan(); recordSpend(); const sm=$('#shopMode').classList.contains('show');
  if(sm) renderShopMode(); else { renderResults(); const b=$('#shopCard .paidbox'); if(b) b.scrollIntoView({block:'nearest'}); } });

/* ---------- shelf price → planner pack ---------- */
function openKg(key){ const [st,k]=key.split('|'), it=I[k], u=it.unit, units=u==='pcs'?[['pcs',PI()?'vnt.':'pcs']]:u==='ml'?[['ml','ml'],['l','l']]:[['g','g'],['kg','kg']];
  $('#modal').innerHTML=`<h3>${t('kgBtn')}</h3><p class="sub">${esc(iName(it))} · ${S[st].name}</p>
    <div class="row"><div><label class="f">${t('kgPrice')}</label><input type="number" id="kgP" min="0" step="0.01" inputmode="decimal"></div>
    <div><label class="f">${t('kgSize')}</label><div style="display:flex;gap:6px"><input type="number" id="kgS" min="0" step="any" inputmode="decimal"><select id="kgU">${units.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></div></div></div>
    <p class="ok" id="kgR" style="min-height:1.5em"></p>
    <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn ghost" id="mClose">${t('close')}</button><button class="btn" id="kgOk" disabled>${t('kgSave')}</button></div>`;
  $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal; let val=null;
  const calc=()=>{ const p=+$('#kgP').value, s=+$('#kgS').value*(/^(kg|l)$/.test($('#kgU').value)?1000:1); val=p>0&&s>0?Math.round(p/s*it.pack*100)/100:null;
    $('#kgR').innerHTML=val?t('kgResult',qty(it.pack,u),`<b>${eur(val)}</b>`)+' · '+unitPrice(k,val):''; $('#kgOk').disabled=!val; };
  ['kgP','kgS','kgU'].forEach(id=>$('#'+id).oninput=calc);
  $('#kgOk').onclick=()=>{ if(!val) return; overrides[key]=val; localStorage.setItem('sd_prices',JSON.stringify(overrides)); closeModal(); renderPrices(); if(state.plan) renderResults(); }; }

/* ---------- cook mode ---------- */
function cookSteps(r){ const en=asSteps(r.steps), lt=asSteps(r.steps_lt); return PI()?(lt.length?lt:en):(en.length?en:lt); }
function openCook(id){ const r=R[id]; if(!r||!textsIn(()=>openCook(id))) return; closeModal(); watchVoices();
  cookState={id,i:0,steps:cookSteps(r),timers:cookState&&cookState.id===id?cookState.timers:[]};
  let el=$('#cookMode'); if(!el){ el=document.createElement('div'); el.id='cookMode'; el.className='shopmode cookmode'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); document.body.appendChild(el); watchLayer(el,'show'); }
  renderCook(); el.classList.add('show'); document.body.style.overflow='hidden';
  if('wakeLock' in navigator) navigator.wakeLock.request('screen').then(w=>cookWake=w).catch(()=>{});
  history.pushState({ck:1},''); if(!cookTick) cookTick=setInterval(cookTimers,1000); }
function closeCook(fromPop){ const el=$('#cookMode'); if(!el||!el.classList.contains('show')) return; el.classList.remove('show'); document.body.style.overflow='';
  if(cookWake){ cookWake.release().catch(()=>{}); cookWake=null; } if(!fromPop&&history.state&&history.state.ck) history.back();
  if('speechSynthesis' in window) speechSynthesis.cancel();
  if(!cookState||!cookState.timers.some(x=>x.end>Date.now())){ clearInterval(cookTick); cookTick=null; } }
// Read aloud: the browser's own speech, only when it has a Lithuanian (or English) voice; once on, each new step is read
function cookVoice(){ if(!('speechSynthesis' in window)) return null; const want=PI()?'lt':'en';
  return speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().replace('_','-').startsWith(want))||null; }
function cookSay(){ const c=cookState, v=cookVoice(); if(!c||!c.speak||!v) return; speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(c.steps[c.i]||''); u.voice=v; u.lang=v.lang; u.rate=0.95; speechSynthesis.speak(u); }
let cookVoices=false;
function watchVoices(){ if(cookVoices||!('speechSynthesis' in window)) return; cookVoices=true;
  speechSynthesis.addEventListener('voiceschanged',()=>{ const el=$('#cookMode'); if(el&&el.classList.contains('show')) renderCook(); }); }
function renderCook(){ const c=cookState, r=R[c.id], sv=servings()||1, n=c.steps.length, step=c.steps[c.i]||'';
  const mins=[...new Set([...step.matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?\s*min/gi)].map(m=>+(m[2]||m[1])).filter(x=>x>0&&x<=240))];
  $('#cookMode').innerHTML=`<div class="sm-hd"><div class="r"><button id="ckBack">${t('smBack')}</button><span>${t('cookStep',c.i+1,n)}</span></div><h2>${rName(r)}</h2>
    ${'wakeLock' in navigator?`<small class="sm-awake">${ico('sparkle')} ${t('cookAwake')}</small>`:''}<div class="sm-prog"><i style="width:${(c.i+1)/n*100}%"></i></div></div>
    <div class="sm-body ck-body"><details class="ck-ing"><summary>${t('cookIng')} · ${esc(peopleText())}</summary><ul>${Object.keys(r.ing).map(k=>`<li>${esc(iName(I[k]))} — ${qty(r.ing[k]*sv,I[k].unit)}</li>`).join('')}</ul></details>
    <div id="ckTimers" class="ck-timers" aria-live="polite"></div>
    <p class="ck-step">${esc(step)}</p>${cookVoice()?`<button class="btn ghost ck-start" id="ckSpeak" aria-pressed="${c.speak?'true':'false'}">${ico(c.speak?'check':'play')} ${t(c.speak?'cookReadOn':'cookRead')}</button> `:''}${mins.map(m=>`<button class="btn ghost ck-start" data-ckmin="${m}">${ico('clock')} ${t('cookTimer',m)}</button>`).join(' ')}</div>
    <div class="ck-nav"><button class="btn ghost" id="ckPrev" ${c.i===0?'disabled':''}>← ${t('cookPrev')}</button>${c.i<n-1?`<button class="btn" id="ckNext">${t('cookNext')} →</button>`:`<button class="btn" id="ckEnd">${ico('check')} ${t('cookDone')}</button>`}</div>`;
  $('#ckBack').onclick=()=>closeCook(); $('#ckPrev').onclick=()=>{ if(c.i>0){ c.i--; renderCook(); cookSay(); } };
  if($('#ckNext')) $('#ckNext').onclick=()=>{ c.i++; renderCook(); cookSay(); };
  if($('#ckSpeak')) $('#ckSpeak').onclick=()=>{ c.speak=!c.speak; if(c.speak) cookSay(); else speechSynthesis.cancel(); renderCook(); const b=$('#ckSpeak'); if(b) b.focus(); }; if($('#ckEnd')) $('#ckEnd').onclick=()=>closeCook();
  $('#cookMode').querySelectorAll('[data-ckmin]').forEach(b=>b.onclick=()=>{ const m=+b.dataset.ckmin; c.timers.push({end:Date.now()+m*60e3,label:`${t('cookStep',c.i+1,n)} · ${m} min`,done:false}); cookTimers(); });
  cookTimers(); }
function beep(){ try{ const a=new (window.AudioContext||window.webkitAudioContext)(); [0,0.35,0.7].forEach(s=>{ const o=a.createOscillator(), g=a.createGain(); o.frequency.value=880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(0.25,a.currentTime+s); g.gain.exponentialRampToValueAtTime(0.001,a.currentTime+s+0.3); o.start(a.currentTime+s); o.stop(a.currentTime+s+0.3); }); }catch(e){} if(navigator.vibrate) navigator.vibrate([300,150,300]); }
function cookTimers(){ const c=cookState; if(!c) return; const box=$('#ckTimers'), now=Date.now();
  for(const x of c.timers) if(!x.done&&x.end<=now){ x.done=true; beep(); toast(`${ico('clock')} ${t('cookTimeUp')}: ${esc(x.label)}`); }
  c.timers=c.timers.filter(x=>!x.done||now-x.end<60e3);
  if(box) box.innerHTML=c.timers.map((x,i)=>{ const s=Math.max(0,Math.round((x.end-now)/1000)); return `<span class="ck-timer ${x.done?'done':''}">${ico('clock')} <b>${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</b> ${esc(x.label)} <button class="x" data-ckstop="${i}" aria-label="${esc(t('cookStop'))}">✕</button></span>`; }).join('');
  if(box) box.querySelectorAll('[data-ckstop]').forEach(b=>b.onclick=()=>{ c.timers.splice(+b.dataset.ckstop,1); cookTimers(); });
  if(!c.timers.length&&!($('#cookMode')||{classList:{contains:()=>false}}).classList.contains('show')){ clearInterval(cookTick); cookTick=null; } }

/* ---------- cook ahead ---------- */
function batchCells(){ const P=state.plan, M=curMeta(), out=[];
  P.grid.forEach((row,d)=>{ for(const s of ['l','d']){ if(!(s in row)||isLeftoverLunch(P,d,s)||M.fz[d+'|'+s]) continue; const r=R[row[s]]; if(r.keeps===false) continue; out.push({d,s,id:row[s]}); } });
  return out; }
function openBatch(sel){ const P=state.plan; if(!P||!textsIn(()=>openBatch(sel))) return; const cells=batchCells();
  if(!sel) sel=new Set(cells.filter(c=>c.d<=3).map(c=>c.d+'|'+c.s));
  let h=`<h3>${ico('stew')} ${t('batchTitle')}</h3><p class="hint" style="margin-top:4px">${t('batchHint')}</p>`;
  if(!cells.length){ $('#modal').innerHTML=h+`<p>${t('batchNone')}</p><div style="text-align:right"><button class="btn" id="mClose">${t('close')}</button></div>`; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal; return; }
  const wd=d=>dayLbl(d,true);
  h+=`<div class="checks bsel">${cells.map(c=>`<label><input type="checkbox" data-bc="${c.d}|${c.s}" ${sel.has(c.d+'|'+c.s)?'checked':''}> ${esc(wd(c.d))} · ${L(SLOTS[c.s]).toLowerCase()}: <b>${rName(R[c.id])}</b>${FREEZE.has(c.id)?` <span class="q">${ico('snow')} ${t('freezesWell')}</span>`:''}</label>`).join('')}</div>`;
  const chosen=cells.filter(c=>sel.has(c.d+'|'+c.s));
  if(chosen.length){ const sv=servings()||1, M=curMeta(), veg={}, meat={};
    for(const c of chosen){ const r=R[c.id], f=sv*(1+(M.extra[c.d+'|'+c.s]||0))*portionsOf(P,c.d,c.s); for(const k in r.ing){ const ct=I[k].cat; if(ct==='Vegetables & fruit') veg[k]=(veg[k]||0)+r.ing[k]*f; else if(ct==='Meat & fish') meat[k]=(meat[k]||0)+r.ing[k]*f; } }
    const ls=o=>Object.keys(o).map(k=>`${esc(iName(I[k]))} ${qty(o[k],I[k].unit)}`).join(', ');
    h+=`<h4>${t('batchPrep')}</h4><ul>${Object.keys(veg).length?`<li><b>${t('batchVeg')}:</b> ${ls(veg)}</li>`:''}${Object.keys(meat).length?`<li><b>${t('batchMeat')}:</b> ${ls(meat)}</li>`:''}</ul>`;
    const uniq=[...new Map(chosen.map(c=>[c.id,c])).values()].sort((a,b)=>R[b.id].time-R[a.id].time);
    h+=`<h4>${t('batchOrder')}</h4><ol class="border">`+uniq.map((c,i)=>{ const r=R[c.id]; return `<li><details ${i===0?'open':''}><summary><b>${rName(r)}</b> · ${r.time} min ${i===0?`<span class="tag">${t('batchFirst')}</span>`:i===1?`<span class="tag">${t('batchThen')}</span>`:''}</summary><ol class="steps">${cookSteps(r).map(s=>`<li>${esc(s)}</li>`).join('')}</ol></details></li>`; }).join('')+'</ol>';
    const times=uniq.map(c=>R[c.id].time), sum=times.reduce((a,b)=>a+b,0), mx=Math.max(...times), tog=Math.ceil((mx+0.35*(sum-mx))/5)*5;
    if(uniq.length>1) h+=`<p class="ok">${t('batchTime',tog,sum)}</p>`;
    const lastDay=c=>{ let x=c.d; P.grid.forEach((row,dd)=>{ for(const ss in row){ const h=loSource(P,dd,ss); if(h&&h[0]===c.d&&h[1]===c.s) x=Math.max(x,dd); } }); return x; };
    h+=`<h4>${t('batchStore')}</h4><ul>${chosen.map(c=>{ const end=lastDay(c), n=portionsOf(P,c.d,c.s), late=(n>1?end-c.d>=3:c.d>=3)&&FREEZE.has(c.id), day=wd(end);
      return `<li>${n>1?'':esc(wd(c.d))+' · '}<b>${rName(R[c.id])}</b>${n>1?' · '+t('nPortions',n):''}: ${late?ico('snow')+' '+t('batchFreeze',esc(day)):t('batchFridge',esc(day))}</li>`; }).join('')}</ul>`; }
  h+=`<div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px"><button class="btn ghost" id="bPrint">${ico('print')} ${t('print')}</button><button class="btn" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#bPrint').onclick=()=>printSheet(`<div class="ps-page">${$('#modal').innerHTML.replace(/<div style="display:flex;justify-content:flex-end[\s\S]*$/,'')}</div>`);
  $('#modal').querySelectorAll('[data-bc]').forEach(b=>b.onchange=()=>{ b.checked?sel.add(b.dataset.bc):sel.delete(b.dataset.bc); const y=$('#modal').scrollTop; openBatch(sel); $('#modal').scrollTop=y; }); }

/* ---------- fridge printout ---------- */
function printSheet(html){ hit('print'); let el=$('#printSheet'); if(!el){ el=document.createElement('div'); el.id='printSheet'; document.body.appendChild(el); }
  el.innerHTML=html; el.querySelectorAll('details').forEach(d=>d.open=true); document.body.classList.add('printsheet'); window.print(); }
window.addEventListener('afterprint',()=>document.body.classList.remove('printsheet'));
function printWeek(){ const P=state.plan; if(!P) return; const ev=shopEv(), slots=planSlots(P), M=curMeta();
  let h=`<div class="ps-page"><h1>${t('planFor',peopleText())}</h1><table class="ps-week"><thead><tr><th></th>${slots.map(s=>`<th>${L(SLOTS[s])}</th>`).join('')}</tr></thead><tbody>`;
  P.grid.forEach((row,d)=>{ const dd=dayDate(d); h+=`<tr><th>${esc(dd.toLocaleDateString(lang(),{weekday:'long'}))}<small>${esc(dd.toLocaleDateString(lang(),{month:'numeric',day:'numeric'}))}</small></th>${slots.map(s=>{ const r=R[row[s]]; if(!r) return '<td></td>';
    return `<td>${esc(rNamePlain(r))}<small>${isLeftoverLunch(P,d,s)?loLabel(P,d,s):M.fz[d+'|'+s]?t('fromFreezer'):r.time+' min'}${M.extra[d+'|'+s]?' · '+t('freezeTag'):''}</small></td>`; }).join('')}</tr>`; });
  h+=`</tbody></table><p class="ps-foot">${t('stTotal')}: ${eur(ev.total)} · 7dienos.eimantask.com</p></div><div class="ps-page"><h1>${t('printList')}</h1><div class="ps-cols">`;
  const by={}; for(const l of ev.lines)(by[l.store]=by[l.store]||[]).push(l);
  for(const st of Object.keys(by).sort((a,b)=>by[b].length-by[a].length)){ h+=`<h2>${S[st].name} · ${eur(by[st].reduce((a,l)=>a+l.cost,0))}</h2><ul>`;
    for(const l of by[st].sort((a,b)=>aisleIdx(st,I[a.k].cat)-aisleIdx(st,I[b.k].cat))) h+=`<li><span class="ps-box"></span>${esc(shelfName(I[l.k]))} <small>${l.packs} × ${qty(l.size,I[l.k].unit)} · ${eur(l.cost)}</small></li>`; h+='</ul>'; }
  const own=(state.ownItems||[]).filter(o=>!state.checked.has('o:'+o.id)); if(own.length) h+=`<h2>${t('ownTitle')}</h2><ul>${own.map(o=>`<li><span class="ps-box"></span>${esc(o.n)}${o.q?` <small>${esc(o.q)}</small>`:''}</li>`).join('')}</ul>`;
  printSheet(h+'</div></div>'); }

/* ---------- add a recipe from its page (?add=id) ---------- */
function openAdd(id){ const r=R[id], P=state.plan; if(!r||!P) return; const slots=planSlots(P); let ok=r.slots.filter(s=>slots.includes(s)); if(!ok.length) ok=slots.filter(s=>s!=='s');
  const opts=[]; P.grid.forEach((row,d)=>ok.forEach(s=>{ if(!(s in row)||isLeftoverLunch(P,d,s)) return; opts.push(`<option value="${d}|${s}">${esc(dayLbl(d))} · ${L(SLOTS[s]).toLowerCase()}: ${esc(rNamePlain(R[row[s]]))}</option>`); }));
  $('#modal').innerHTML=recipeHead(r,slotText(r))+`<label class="f">${t('addWhere')}</label><select id="addCell">${opts.join('')}</select>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"><button class="btn ghost" id="mClose">${t('close')}</button><button class="btn" id="addOk">${ico('plus')} ${t('addBtn')}</button></div>`;
  $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#addOk').onclick=()=>{ const [d,s]=$('#addCell').value.split('|'); snapPlan(); setMeal(P.grid,+d,s,id); syncLeftovers(P); closeModal(); renderResults(); toast(t('addDone',esc(rNamePlain(r))),t('undoBtn'),()=>{ const snap=undoSnap; state.plan=JSON.parse(snap.P); state.checked=new Set(snap.c); renderResults(); }); }; }

/* ---------- live shared list ---------- */
// plain-text product name for lists: in English also the Lithuanian name on the shelf
const shelfName=it=>PI()?it.lt:`${it.name} · ${it.lt}`;
// tell screen readers what changed in a shared list (someone else ticked or added something)
function say(msg){ const el=$('#srLive'); if(!el) return; el.textContent=''; setTimeout(()=>{ el.textContent=msg; },60); }
function liveName(k){ const x=LIVE.data&&LIVE.data.items.find(i=>i.k===k); return x?x.n:(I[k]?iName(I[k]):''); }
const liveInfo=()=>LS('sd_live',null);
function liveBody(){ const ev=shopEv(), own=(state.ownItems||[]).map(o=>({k:'o:'+o.id,n:o.n,q:o.q||'',s:'',p:0,c:t('ownTitle')}));
  const items=ev.lines.map(l=>({k:l.k,n:shelfName(I[l.k]),q:`${l.packs} × ${qty(l.size,I[l.k].unit)}`,s:S[l.store].name,p:+l.cost.toFixed(2),c:cat(I[l.k].cat)})).concat(own);
  return {title:t('shopList'),items,checked:[...state.checked].filter(k=>items.some(x=>x.k===k))}; }
const liveSig=b=>JSON.stringify(b.items.map(x=>[x.k,x.q,x.s]));
async function livePut(info,body){ const r=await fetch('/api/list/'+info.room,{method:'PUT',headers:{'content-type':'application/json','x-list-key':info.key},body:JSON.stringify(body)}); if(!r.ok) throw new Error(r.status); }
async function liveStart(){ let info=liveInfo()||{room:randId(16),key:randId(16)}; const body=liveBody();
  try{ await livePut(info,body); }catch(e){ toast(t('liveErr')); return; }
  info.sig=liveSig(body); hit('share','live'); localStorage.setItem('sd_live',JSON.stringify(info)); liveConnect(info.room,'owner'); openLiveModal(info); if(state.plan) renderResults(); }
function liveUrl(info){ return location.origin+'/?list='+info.room; }
function openLiveModal(info){ const url=liveUrl(info); let svg=''; try{ svg=qrSvg(url,{label:t('liveTitle')}); }catch(e){}
  $('#modal').innerHTML=`<div class="qrbox"><h3 style="margin:0">${t('liveTitle')}</h3>${svg}<p class="hint" style="margin:0;max-width:360px">${t('liveHint')}</p>
    <input type="text" readonly value="${esc(url)}" style="width:100%;max-width:360px" id="liveUrl" aria-label="${esc(t('liveTitle'))}">
    <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><button class="btn" id="liveCopy">${ico('link')} ${t('liveCopy')}</button><button class="btn ghost" id="liveStop">${t('liveStop')}</button><button class="btn ghost" id="mClose">${t('close')}</button></div></div>`;
  $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#liveCopy').onclick=async()=>{ if(navigator.share&&matchMedia('(hover:none)').matches){ try{ await navigator.share({title:t('liveTitle'),url}); return; }catch(e){ if(e.name==='AbortError') return; } } if(await copyText(url)) toast(t('shareCopied')); };
  $('#liveStop').onclick=()=>{ fetch('/api/list/'+info.room,{method:'DELETE',headers:{'x-list-key':info.key}}).catch(()=>{}); localStorage.removeItem('sd_live'); if(LIVE.ws){ LIVE.room=null; LIVE.ws.close(); } closeModal(); if(state.plan) renderResults(); toast(t('liveStopped')); }; }
function liveConnect(room,role){ if(LIVE.ws&&LIVE.room===room) return; if(LIVE.ws){ const o=LIVE.ws; LIVE.ws=null; o.close(); }
  LIVE.room=room; LIVE.role=role; let ws;
  try{ ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/api/list/'+room+'/ws'); }catch(e){ return; }
  LIVE.ws=ws;
  ws.onopen=()=>{ LIVE.retry=0; const p=LIVE.pend.splice(0); for(const m of p) ws.send(JSON.stringify(m)); liveStatus(); };
  ws.onmessage=e=>{ let m; try{ m=JSON.parse(e.data); }catch(err){ return; } liveApply(m); };
  ws.onclose=()=>{ if(LIVE.ws!==ws) return; LIVE.ws=null; liveStatus(); if(LIVE.room===room){ LIVE.retry=Math.min(LIVE.retry+1,6); setTimeout(()=>{ if(LIVE.room===room&&!LIVE.ws) liveConnect(room,role); },1000*LIVE.retry*2); } }; }
function liveApply(m){
  if(m.t==='gone'){ if(LIVE.role==='owner'){ localStorage.removeItem('sd_live'); LIVE.room=null; } LIVE.data=null; if(LIVE.role==='viewer'){ LIVE.gone=true; LIVE.room=null; if(LIVE.ws){ const w=LIVE.ws; LIVE.ws=null; w.close(); } renderLiveView(t('liveGone')); } return; }
  if(m.t==='state'&&m.list){ const before=LIVE.data?LIVE.data.items.length:null; LIVE.data=m.list; if(before!=null&&m.list.items.length>before) say(t('liveAddedSr',m.list.items.length-before)); if(LIVE.role==='owner'){ if(importViewerItems(m.list.items)) liveMaybeUpdate(); const ks=new Set(m.list.items.map(x=>x.k)); for(const k of ks){ m.list.checked.includes(k)?state.checked.add(k):state.checked.delete(k); } liveRefreshOwner(); } else renderLiveView(); return; }
  if(m.t==='check'){ if(LIVE.data){ const c=new Set(LIVE.data.checked); m.on?c.add(m.k):c.delete(m.k); LIVE.data.checked=[...c]; }
    if(!m.self){ const n=liveName(m.k); if(n) say(t(m.on?'liveTicked':'liveUnticked',n)); }
    if(LIVE.role==='owner'){ m.on?state.checked.add(m.k):state.checked.delete(m.k); liveRefreshOwner(); } else renderLiveView(); } }
function liveRefreshOwner(){ persistPlan(); recordSpend();
  document.querySelectorAll('#results .shop input[type=checkbox][data-k]').forEach(c=>{ c.checked=state.checked.has(c.dataset.k); c.closest('li').classList.toggle('done',c.checked); });
  if($('#shopMode').classList.contains('show')) renderShopMode(); }
function liveSend(k,on){ const info=liveInfo(); const room=LIVE.role==='viewer'?LIVE.room:info&&info.room; if(!room) return; const m={t:'check',k,on:!!on};
  if(LIVE.ws&&LIVE.ws.readyState===1) LIVE.ws.send(JSON.stringify(m)); else { LIVE.pend.push(m); if(!LIVE.ws) liveConnect(room,LIVE.role||'owner'); } }
function liveStatus(){ const el=$('#liveState'); if(el) el.textContent=LIVE.ws&&LIVE.ws.readyState===1?'':t('liveOffline'); }
function liveMaybeUpdate(){ const info=liveInfo(); if(!info||!state.plan) return; clearTimeout(LIVE.putT);
  LIVE.putT=setTimeout(async()=>{ const b=liveBody(), sig=liveSig(b); if(sig===info.sig) return; try{ await livePut(info,b); info.sig=sig; localStorage.setItem('sd_live',JSON.stringify(info)); }catch(e){} },800); }
function openLiveView(room){ let el=$('#liveView'); if(!el){ el=document.createElement('div'); el.id='liveView'; el.className='shopmode'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); document.body.appendChild(el); watchLayer(el,'show'); }
  el.classList.add('show'); document.body.style.overflow='hidden'; LIVE.data=null; renderLiveView(t('liveLoading'));
  fetch('/api/list/'+room).then(r=>r.status===404?{gone:1}:r.json()).then(d=>{ if(d.gone) return liveApply({t:'gone'}); if(d.items){ LIVE.data=d; renderLiveView(); } }).catch(()=>{ if(!LIVE.data) renderLiveView(t('liveErr')); });
  liveConnect(room,'viewer'); }
function renderLiveView(msg){ const el=$('#liveView'); if(!el) return; const d=LIVE.data;
  let h=`<div class="sm-hd"><div class="r"><button id="lvBack">${t('liveOwn')}</button><span>${d?`${d.checked.length} / ${d.items.length} ✓`:''}</span></div><h2>${esc(d?d.title:t('liveTitle'))}</h2>${LIVE.gone?'':`<small class="sm-awake">${ico('users')} ${t('liveOn')} <span id="liveState"></span></small>`}
    ${d?`<div class="sm-prog"><i style="width:${d.items.length?d.checked.length/d.items.length*100:0}%"></i></div>`:''}</div><div class="sm-body">`;
  if(!d) h+=`<p class="sm-done" style="font-size:16px">${esc(msg||'')}</p>`;
  else { const on=new Set(d.checked), item=x=>`<div class="sm-it ${on.has(x.k)?'done':''}" data-lvk="${esc(x.k)}"><span class="sm-ck">${on.has(x.k)?'✓':''}</span><span class="t">${esc(x.n)}<small>${esc([x.q,x.s].filter(Boolean).join(' · '))}</small></span><span class="p">${x.p?eur(x.p):''}</span></div>`;
    const todo=d.items.filter(x=>!on.has(x.k)), got=d.items.filter(x=>on.has(x.k)); let c='';
    for(const x of todo.sort((a,b)=>a.s.localeCompare(b.s)||a.c.localeCompare(b.c))){ const g=[x.s,x.c].filter(Boolean).join(' · '); if(g!==c){ c=g; h+=`<div class="sm-aisle">${esc(g)}</div>`; } h+=item(x); }
    if(!todo.length) h+=`<div class="sm-done">${ico('check')} ${t('smDone')}</div>`;
    if(got.length){ h+=`<div class="sm-div">— ${t('smBought')} —</div>`+got.map(item).join(''); }
    h+=`<form class="ownadd" id="lvAdd"><input type="text" id="lvN" maxlength="80" placeholder="${esc(t('ownName'))}" aria-label="${esc(t('ownName'))}" required><input type="text" id="lvQ" maxlength="30" placeholder="${esc(t('ownQty'))}" aria-label="${esc(t('ownQty'))}"><button class="btn small">${t('ownAdd')}</button></form>`; }
  el.innerHTML=h+'</div>'; liveStatus();
  if($('#lvAdd')) $('#lvAdd').onsubmit=e=>{ e.preventDefault(); const n=$('#lvN').value.trim(), q=$('#lvQ').value.trim(); if(!n) return; const m={t:'add',n,q};
    if(LIVE.ws&&LIVE.ws.readyState===1) LIVE.ws.send(JSON.stringify(m)); else LIVE.pend.push(m); $('#lvN').value=''; $('#lvQ').value=''; toast(t('ownAdded',esc(n))); };
  $('#lvBack').onclick=()=>{ el.classList.remove('show'); document.body.style.overflow=''; LIVE.room=null; if(LIVE.ws) LIVE.ws.close(); history.replaceState(null,'','/'); if(!state.plan) run(); };
  el.querySelectorAll('[data-lvk]').forEach(x=>x.onclick=()=>{ const k=x.dataset.lvk, on=!d.checked.includes(k); liveApply({t:'check',k,on,self:1}); liveSend(k,on); }); }

/* ---------- wiring ---------- */
function onCheck(k,on){ recordSpend(); if(liveInfo()) liveSend(k,on); }
function initFeatures(){
  document.addEventListener('click',e=>{
    const w=e.target.closest('[data-watch]'); if(w){ const k=w.dataset.watch; state.watch=state.watch||[]; const i=state.watch.indexOf(k); i>=0?state.watch.splice(i,1):state.watch.push(k); save(); syncWatch();
      document.querySelectorAll(`[data-watch="${k}"]`).forEach(b=>b.outerHTML=watchBtn(k)); renderPricesAlerts(); if(state.plan) renderResults(); return; }
    const tr=e.target.closest('[data-trip]'); if(tr){ const s=tr.dataset.trip; if(s) localStorage.setItem('sd_trip',JSON.stringify({s,d:todayISO()})); else localStorage.removeItem('sd_trip'); tripMemo=null; renderResults(); liveMaybeUpdate(); return; }
    const sf=e.target.closest('[data-swapfrom]'); if(sf){ setSwap(sf.dataset.swapfrom,sf.dataset.swapto); return; }
    const us=e.target.closest('[data-unswap]'); if(us){ setSwap(us.dataset.unswap,null); return; }
    const kg=e.target.closest('[data-kg]'); if(kg){ openKg(kg.dataset.kg); return; }
    const fd=e.target.closest('[data-fzdel]'); if(fd){ state.freezer.splice(+fd.dataset.fzdel,1); save(); renderSettings(); return; }
    const ck=e.target.closest('[data-cook]'); if(ck){ openCook(ck.dataset.cook); return; }
    if(e.target.closest('#alertsHide')){ localStorage.setItem('sd_alertsHide',e.target.closest('#alertsHide').dataset.sig); $('#alertsBox').remove(); return; }
    if(e.target.closest('#alertsNotify')){ Notification.requestPermission().then(async p=>{ if(p!=='granted') return; hit('notify'); const ok=await syncWatch(); toast(t(ok?'alertNotifyOn':'alertNotifyNo')); if(state.plan) renderResults(); }); return; }
    if(e.target.closest('#liveBtn')){ const info=liveInfo(); info?openLiveModal(info):liveStart(); return; }
    if(e.target.closest('#mAdd')){ state.members=state.members||[]; const mk=kind=>({name:'',kind,size:'m',restrict:[],allergies:[]});
      if(!state.members.length){ for(let i=0;i<Math.max(1,state.adults);i++) state.members.push(mk('adult')); for(let i=0;i<state.kids;i++) state.members.push(mk('kid')); }
      else state.members.push(mk('adult')); membersChanged(); return; }
    const mb=e.target.closest('.member'); if(mb){ const m=state.members[+mb.dataset.mi];
      if(e.target.closest('[data-mdel]')){ state.members.splice(+mb.dataset.mi,1); if(!state.members.length){ save(); renderSettings(); return; } membersChanged(); return; }
      const r=e.target.closest('[data-mr]'), a=e.target.closest('[data-ma]');
      if(r){ const v=r.dataset.mr; m.restrict=m.restrict||[]; const i=m.restrict.indexOf(v); i>=0?m.restrict.splice(i,1):m.restrict.push(v); membersChanged(); return; }
      if(a){ const v=a.dataset.ma; m.allergies=m.allergies||[]; const i=m.allergies.indexOf(v); i>=0?m.allergies.splice(i,1):m.allergies.push(v); membersChanged(); return; } }
  });
  document.addEventListener('change',e=>{ const mb=e.target.closest('.member');
    if(mb){ const m=state.members[+mb.dataset.mi]; if(e.target.matches('[data-mname]')) m.name=e.target.value.trim(); if(e.target.matches('[data-mkind]')) m.kind=e.target.value; if(e.target.matches('[data-msize]')) m.size=e.target.value;
      if(e.target.matches('[data-mname]')){ save(); return; } membersChanged(); return; }
    if(e.target.id==='monthBudget'){ state.monthBudget=Math.max(0,+e.target.value||0); save(); if(state.plan) renderResults(); } });
  document.addEventListener('keydown',e=>{ const el=$('#cookMode'); if(!el||!el.classList.contains('show')||!cookState) return;
    if(e.key==='ArrowRight'&&cookState.i<cookState.steps.length-1){ cookState.i++; renderCook(); cookSay(); } else if(e.key==='ArrowLeft'&&cookState.i>0){ cookState.i--; renderCook(); cookSay(); } else if(e.key==='Escape') closeCook(); });
  window.addEventListener('popstate',()=>closeCook(true));
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState!=='visible') return; const el=$('#cookMode'); if(el&&el.classList.contains('show')&&'wakeLock' in navigator) navigator.wakeLock.request('screen').then(w=>cookWake=w).catch(()=>{});
    if(LIVE.room&&!LIVE.ws) liveConnect(LIVE.room,LIVE.role); });
  const q=new URLSearchParams(location.search);
  if(/^[\w-]{16,32}$/.test(q.get('list')||'')) setTimeout(()=>openLiveView(q.get('list')),50);
  else if(liveInfo()) setTimeout(()=>liveConnect(liveInfo().room,'owner'),500);
  if(q.get('add')){ const id=q.get('add'); history.replaceState(null,'',location.pathname); const go=(n)=>{ if(state.plan&&R[id]) openAdd(id); else if(state.plan&&!R[id]) toast(t('addMissing')); else if(n>0) setTimeout(()=>go(n-1),200); }; setTimeout(()=>go(30),100); }
  if(q.has('inbox')){ history.replaceState(null,'',location.pathname); setTimeout(openInbox,300); }
  // the installed app's "Pirkinių sąrašas" shortcut (manifest.webmanifest): straight to the shopping list
  if(q.get('go')==='list'){ history.replaceState(null,'',location.pathname); setTimeout(()=>{ if(state.plan&&state.plan.ev) openShopMode(); },300); }
  if(q.get('tab')){ const b=document.querySelector(`nav button[data-tab="${q.get('tab')}"]`); history.replaceState(null,'',location.pathname); if(b) setTimeout(()=>b.click(),0); }
  if((state.watch||[]).length&&'caches' in window) setTimeout(syncWatch,2000);
}
function renderPricesAlerts(){ const el=$('#pricesAlerts'); if(!el) return; const n=(state.watch||[]).length;
  el.innerHTML=`<p class="hint">${ico('bell')} ${t('watchHint')}${n?' '+t('watchCount',n)+'.':''}</p>`; }

/* ---------- email choices (no reliance on a desktop mail app) ---------- */
function mailChoices(subject,body,label){ const to=FEEDBACK_EMAIL, enc=encodeURIComponent, long=enc(body).length>6000, b=long?t('sendLong'):body;
  const gm=`https://mail.google.com/mail/?view=cm&fs=1&to=${enc(to)}&su=${enc(subject)}&body=${enc(b)}`;
  const ol=`https://outlook.live.com/mail/0/deeplink/compose?to=${enc(to)}&subject=${enc(subject)}&body=${enc(b)}`;
  const mt=`mailto:${to}?subject=${enc(subject)}&body=${enc(long?b:body.slice(0,1500))}`;
  const lg=long?' data-long="1"':'';
  return `<div class="mailpick"><span>${label||t('mailOr')}</span><a class="btn small" data-mailgo${lg} href="${esc(gm)}" target="_blank" rel="noopener">Gmail</a><a class="btn small" data-mailgo${lg} href="${esc(ol)}" target="_blank" rel="noopener">Outlook</a><a class="btn small ghost" data-mailgo${lg} href="${esc(mt)}">${t('mailOther')}</a></div>
    <p class="hint" style="margin:6px 0 0">${t('mailAddr',`<b>${esc(to)}</b>`)} <button class="linkbtn" id="sAddr">${t('mailAddrCopy')}</button></p>`; }

/* ---------- quick links: cheapest recipes, Kūčios, all recipes ---------- */
function renderQuick(){ const box=$('#quickLinks'); if(!box) return;
  const main=RECIPES.filter(r=>!r.xmas&&!isCustom(r.id)&&r.slots.length), cost=r=>servingCost(r);
  const minOf=s=>Math.min(...main.filter(r=>r.slots.includes(s)).map(cost));
  const minAll=Math.min(minOf('b'),minOf('l'),minOf('d')), day=minOf('b')+minOf('l')+minOf('d');
  let cards=`<a class="qcard qcheap" href="/pigus-maistas"><span class="qi">${ico('tag')}</span><span><b>${t('qCheapT')}</b><small>${t('qCheapS',eur(minAll),eur(day))}</small></span><span class="qa">→</span></a>`;
  if(xSeason()){ let tot=''; try{ tot=eur(xEvaluate('kucios').total); }catch(e){}
    cards+=`<a class="qcard qxmas" href="/kucios"><span class="qi">${ico('tree')}</span><span><b>${t('qXmasT')}</b><small>${t('qXmasS',xOn('kucios').length,xGuests(),tot)}</small></span><span class="qa">→</span></a>`; }
  else cards+=`<a class="qcard" href="/receptai/"><span class="qi">${ico('plate')}</span><span><b>${t('qRecT')}</b><small>${t('qRecS',main.length)}</small></span><span class="qa">→</span></a>`;
  box.innerHTML=cards;
  const fs=$('#fSupport'); if(fs) fs.innerHTML=SUPPORT_URL?`<a class="kofi" href="${esc(SUPPORT_URL)}" target="_blank" rel="noopener">${ico('cup')} ${t('donBtn')}</a>`:'';
}

/* ---------- suggestions go straight to the site's inbox ---------- */
async function sendDirect(subject,body){ const btn=$('#sDirect'), msg=$('#sendMsg'), reply=($('#sReply')||{}).value||'';
  if(reply&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(reply)){ $('#sReply').focus(); return; }
  btn.disabled=true;
  try{ const r=await fetch('/api/feedback',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({subject,body,reply,lang:PI()?'lt':'en'})});
    if(!r.ok) throw new Error(r.status); hit('report'); msg.textContent='✓ '+t('sendSent'); btn.innerHTML=ico('check')+' '+t('sendSent'); toast(t('sendSent')); setTimeout(()=>{ if($('#sDirect')===btn) closeModal(); },1500); }
  catch(e){ btn.disabled=false; msg.textContent=t('sendFail'); } }
async function openInbox(tab){ const key=localStorage.getItem('sd_inbox')||(prompt(t('inboxKey'))||'').trim(); if(!key) return;
  let list; try{ const r=await fetch('/api/feedback',{headers:{'x-inbox-key':key}}); if(r.status===403){ localStorage.removeItem('sd_inbox'); alert(t('inboxBad')); return; } list=await r.json(); }catch(e){ alert(t('liveErr')); return; }
  localStorage.setItem('sd_inbox',key);
  const fmt=s=>new Date(s).toLocaleString(lang(),{dateStyle:'medium',timeStyle:'short'});
  const tabs=`<div class="sm-tabs in-tabs" role="tablist"><button role="tab" data-intab="msgs" aria-selected="${tab!=='stats'}" class="${tab!=='stats'?'on':''}">${t('inboxTitle')} · ${list.length}</button><button role="tab" data-intab="stats" aria-selected="${tab==='stats'}" class="${tab==='stats'?'on':''}">${t('stTitle')}</button></div>`;
  const msgs=`${list.length?list.map(m=>`<details class="inmsg"><summary><b>${esc(m.subject||'—')}</b> <span class="q">${esc(fmt(m.at))}</span></summary>
    ${m.reply?`<p>${t('inboxReply')}: <a href="mailto:${esc(m.reply)}">${esc(m.reply)}</a></p>`:''}<pre class="sendtxt">${esc(m.body)}</pre>
    <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn small ghost" data-incopy="${esc(m.id)}">${t('sendCopy')}</button><button class="btn small ghost" data-indel="${esc(m.id)}" style="color:var(--bad)">${t('inboxDel')}</button></div></details>`).join(''):`<p>${t('inboxEmpty')}</p>`}
    <p class="hint">${t('inboxOld')}</p><div class="pushrow" id="inPushRow"></div>`;
  $('#modal').innerHTML=`<h3>${t('inboxTitle')}</h3>${tabs}<div id="inBody">${tab==='stats'?`<p class="hint">${t('liveLoading')}</p>`:msgs}</div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">${list.length&&tab!=='stats'?`<button class="btn ghost" id="inExport">${t('inboxExport')}</button>`:''}<button class="btn" id="mClose">${t('close')}</button></div>`;
  $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#modal').querySelectorAll('[data-intab]').forEach(b=>b.onclick=()=>openInbox(b.dataset.intab));
  if(tab==='stats'){ try{ const r=await fetch('/api/stats',{headers:{'x-inbox-key':key}}); if(!r.ok) throw new Error(r.status); $('#inBody').innerHTML=statsHtml(await r.json()); }
    catch(e){ $('#inBody').innerHTML=`<p class="alert">${t('liveErr')}</p>`; } return; }
  if($('#inExport')) $('#inExport').onclick=()=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([JSON.stringify(list,null,1)],{type:'application/json'})); a.download='pasiulymai-'+todayISO()+'.json'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),5000); };
  $('#modal').querySelectorAll('[data-incopy]').forEach(b=>b.onclick=async()=>{ const m=list.find(x=>x.id===b.dataset.incopy); if(await copyText(m.subject+'\n\n'+m.body)) toast(t('sendCopied')); });
  $('#modal').querySelectorAll('[data-indel]').forEach(b=>b.onclick=async()=>{ if(!confirm(t('inboxDel')+'?')) return; await fetch('/api/feedback/'+b.dataset.indel,{method:'DELETE',headers:{'x-inbox-key':key}}); openInbox(); });
  pushRow(key); }

/* ---------- the owner's notifications about new suggestions (Web Push, sent by worker.js) ---------- */
const pushOk=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const b64bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
async function pushSub(){ try{ const reg=await navigator.serviceWorker.ready; return await reg.pushManager.getSubscription(); }catch(e){ return null; } }
// What the service worker shows for a push (it carries no text): it asks /api/feedback/note with the owner's key, kept
// here on the owner's own device next to the texts in their language.
async function pushCfg(key){ try{ await (await caches.open('sd-meta')).put('/__inbox',new Response(JSON.stringify({title:t('pushTitle'),body:t('pushBody'),key,weekTitle:t('pushWeekTitle'),week:t('pushWeek')}),{headers:{'content-type':'application/json'}})); }catch(e){ /* no notes, only the plain text */ } }
async function pushRow(key){ const el=$('#inPushRow'); if(!el) return;
  if(!pushOk()){ el.innerHTML=`<p class="hint">${ico('bell')} ${t('pushNo')}</p>`; return; }
  const on=!!(await pushSub()); if(!$('#inPushRow')) return; if(on) pushCfg(key);
  el.innerHTML=on?`<p class="hint">${ico('bell')} ${t('pushOn')} <button class="linkbtn" id="inPush">${t('pushOff')}</button></p>`
    :`<button class="btn small ghost" id="inPush">${ico('bell')} ${t('pushBtn')}</button> <span class="hint">${t('pushHint')}</span>`;
  $('#inPush').onclick=async()=>{ const b=$('#inPush'); b.disabled=true;
    try{ const reg=await navigator.serviceWorker.ready, hd={'x-inbox-key':key,'content-type':'application/json'};
      if(on){ const s=await reg.pushManager.getSubscription(); if(s){ await fetch('/api/feedback/push',{method:'DELETE',headers:hd,body:JSON.stringify({endpoint:s.endpoint})}); await s.unsubscribe(); } await (await caches.open('sd-meta')).delete('/__inbox'); }
      else { if(await Notification.requestPermission()!=='granted'){ toast(t('pushDenied')); b.disabled=false; return; }
        const {key:pub}=await (await fetch('/api/feedback/push-key',{headers:{'x-inbox-key':key}})).json();
        const s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64bytes(pub)});
        const r=await fetch('/api/feedback/push',{method:'POST',headers:hd,body:JSON.stringify({endpoint:s.endpoint})}); if(!r.ok) throw new Error(r.status);
        await pushCfg(key);
        toast(t('pushOn')); }
    }catch(e){ toast(t('liveErr')); }
    pushRow(key); }; }

/* ---------- visit counters for the owner (worker.js keeps daily totals; no cookies, nothing about visitors) ---------- */
const ST_LBL={'in:direct':['Direct or bookmark','Tiesiogiai ar iš žymės'],'in:search':['Search engines','Paieškos sistemos'],'in:social':['Social networks','Socialiniai tinklai'],'in:site':['Other websites','Kitos svetainės'],
  'd:mobile':['Phone or tablet','Telefonas ar planšetė'],'d:desktop':['Computer','Kompiuteris'],
  'l:lt':['Lithuanian','Lietuvių'],'l:en':['English','Anglų'],'l:ru':['Russian','Rusų'],'l:pl':['Polish','Lenkų'],'l:uk':['Ukrainian','Ukrainiečių'],'l:de':['German','Vokiečių'],'l:other':['Other','Kitos'],
  'v:planner':['Planner','Planuoklis'],'v:recipe':['Recipe pages','Receptų puslapiai'],'v:recipes':['List of recipes','Receptų sąrašas'],'v:produktai':['All products','Visi produktai'],'v:pigus-maistas':['Cheap food','Pigus maistas'],
  'v:kucios':['Kūčios','Kūčios'],'v:naujieji-metai':['New Year','Naujieji metai'],'v:recipe-en':['Recipe pages in English','Receptai angliškai'],'v:recipes-en':['List of recipes in English','Receptų sąrašas angliškai'],'v:uzgavenes':['Užgavėnės','Užgavėnės'],'v:velykos':['Easter','Velykos'],'v:privatumas':['Privacy','Privatumas'],'v:apie':['About','Apie'],'v:kainu-rinkimas':['Price collection log','Kainų rinkimo žurnalas'],'v:price-log-en':['Price collection log in English','Kainų rinkimo žurnalas angliškai'],'v:other':['Other pages','Kiti puslapiai'],
  'e:plan':['Plan made','Sudarytas planas'],'e:cheap':['Cheapest week','Pigiausia savaitė'],'e:shop':['Shopping mode opened','Atidarytas apsipirkimo režimas'],'e:share:plan':['Plan link shared','Pasidalinta plano nuoroda'],
  'e:share:qr':['QR code opened','Atidarytas QR kodas'],'e:share:list':['List sent','Išsiųstas sąrašas'],'e:share:live':['Shared list started','Pradėtas bendras sąrašas'],'e:print':['Printed','Atspausdinta'],
  'e:paid:under':['Paid less than planned','Kasoje mažiau nei planuota'],'e:paid:close':['Paid about as planned','Kasoje beveik kaip planuota'],'e:paid:over':['Paid more than planned','Kasoje daugiau nei planuota'],
  'e:install':['App installed','Įdiegta programėlė'],'e:report':['Suggestion sent','Išsiųstas pasiūlymas'],'e:notify':['Price alerts turned on','Įjungti kainų pranešimai']};
function statsHtml(rows){
  if(!rows.length) return `<p>${t('stNone')}</p>`;
  const sumOf=(o,pre)=>Object.entries(o).filter(([k])=>k.startsWith(pre)).reduce((a,[,v])=>a+v,0);
  const last=rows.slice(0,30), tot={}; for(const r of last) for(const k in r) if(k!=='day') tot[k]=(tot[k]||0)+r[k];
  const plans=sumOf(tot,'e:plan')+sumOf(tot,'e:cheap'), shop=tot['e:shop']||0, shares=sumOf(tot,'e:share');
  const big=(n,l)=>`<div class="stat"><div class="k">${l}</div><div class="v">${fmtInt(n)}</div></div>`;
  let h=`<p class="hint" style="margin-top:0">${t('stHint',last.length)}</p><div class="keys st-keys">${big(sumOf(tot,'in:'),t('stVisits'))}${big(plans,t('stPlans'))}${big(shop,t('stShop'))}${big(shares,t('stShares'))}</div>`;
  if(plans) h+=`<p class="ok">${t('stMain',`<b>${Math.round(shop/plans*100)} %</b>`)}</p><p class="hint">${t('stTreatBatch',fmtInt(sumOf(tot,'e:plan:treat')+sumOf(tot,'e:cheap:treat')),fmtInt(sumOf(tot,'e:plan:batch')+sumOf(tot,'e:plan:treat+batch')))}</p>`;
  const KIND={treat:['with treats','su skanėstais'],batch:['cooking twice a week','gaminant du kartus per savaitę'],'treat+batch':['with treats, cooking twice a week','su skanėstais, gaminant du kartus per savaitę']};
  const lbl=k=>{ if(ST_LBL[k]) return L(ST_LBL[k]); const m=k.match(/^(e:(?:plan|cheap|paid:\w+)):(.+)$/);
    if(m&&ST_LBL[m[1]]) return L(ST_LBL[m[1]])+' · '+(KIND[m[2]]?L(KIND[m[2]]):S[m[2]]?S[m[2]].name:m[2]); return k.replace(/^[a-z]+:/,''); };
  // receipts by shop: which shop's prices to fix first
  const paid=STORES.map(s=>({s,n:['under','close','over'].map(x=>tot['e:paid:'+x+':'+s.id]||0)})).filter(x=>x.n.some(Boolean));
  if(paid.length) h+=`<h4>${t('stPaidShops')}</h4><table class="st-days"><thead><tr><th scope="col">${t('stShopCol')}</th><th scope="col">${t('stLess')}</th><th scope="col">${t('stSame')}</th><th scope="col">${t('stMore')}</th></tr></thead><tbody>`
    +paid.map(x=>`<tr><th scope="row">${esc(x.s.name)}</th>${x.n.map(v=>`<td>${fmtInt(v)}</td>`).join('')}</tr>`).join('')+`</tbody></table><p class="hint">${t('stPaidHint')}</p>`;
  const group=(title,pre,limit)=>{ const it=Object.entries(tot).filter(([k])=>k.startsWith(pre)&&!/^e:paid:\w+:/.test(k)).sort((a,b)=>b[1]-a[1]).slice(0,limit||12); if(!it.length) return '';
    const max=it[0][1]; return `<h4>${title}</h4><table class="st-bars"><tbody>${it.map(([k,n])=>`<tr><th scope="row">${esc(lbl(k))}</th><td><span class="sb" style="width:${Math.max(2,n/max*100)}%"></span></td><td class="n">${fmtInt(n)}</td></tr>`).join('')}</tbody></table>`; };
  h+=`<h4>${t('stDays')}</h4><div class="st-scroll"><table class="st-days"><thead><tr><th scope="col">${t('stDay')}</th><th scope="col">${t('stVisits')}</th><th scope="col">${t('stViews')}</th><th scope="col">${t('stPlans')}</th><th scope="col">${t('stShop')}</th></tr></thead><tbody>`
    +rows.slice(0,14).map(r=>`<tr><th scope="row">${esc(r.day)}</th><td>${fmtInt(sumOf(r,'in:'))}</td><td>${fmtInt(sumOf(r,'v:'))}</td><td>${fmtInt(sumOf(r,'e:plan')+sumOf(r,'e:cheap'))}</td><td>${fmtInt(r['e:shop']||0)}</td></tr>`).join('')+'</tbody></table></div>';
  h+=group(t('stFrom'),'in:')+group(t('stSites'),'s:',8)+group(t('stPages'),'v:')+group(t('stUse'),'e:',20)+group(t('stDevices'),'d:')+group(t('stLangs'),'l:');
  return h+`<p class="hint">${t('stPrivacy')}</p>`; }

/* ---------- plan is over? (leftovers move into the kitchen only then) ---------- */
function planOver(P){ if(!P||!P.start||!P.grid) return false; const e=new Date(P.start+'T12:00:00'); e.setDate(e.getDate()+P.grid.length);
  const iso=e.getFullYear()+'-'+String(e.getMonth()+1).padStart(2,'0')+'-'+String(e.getDate()).padStart(2,'0'); return todayISO()>=iso; }

/* ---------- "Daugiau" menu and the one-time "what's new" note ---------- */
function moreMenu(list){ return `<details class="more pmore"><summary class="btn ghost ib" title="${esc(t('moreActions'))}" aria-label="${esc(t('moreActions'))}">${ico('more')}<span class="lbl">${t('more')}</span></summary><div class="menu">${list.map(([id,ic,k])=>`<button id="${id}">${ico(ic)} ${t(k)}</button>`).join('')}</div></details>`; }
document.addEventListener('click',e=>{ const b=e.target.closest('details.more .menu button'); if(b){ const d=b.closest('details'); setTimeout(()=>d.removeAttribute('open'),0); return; }
  for(const d of document.querySelectorAll('details.more[open]')) if(!d.contains(e.target)) d.removeAttribute('open'); });
function whatsNewHtml(){ return `<div class="intro" id="newCard">${ico('sparkle')}<span><b>${t('newTitle')}</b><ul class="nl">${t('newText').split(/(?=<b>)/).map(x=>`<li>${x.trim()}</li>`).join('')}</ul></span><button class="x" id="newX" aria-label="${esc(t('dismiss'))}">✕</button></div>`; }
document.addEventListener('click',e=>{ if(e.target.closest('#heroMore')){ $('#heroChips').classList.add('open'); const n=$('#heroChips .hx'); if(n) n.focus(); return; }
  if(e.target.closest('#heroLess')){ $('#heroChips').classList.remove('open'); const m=$('#heroMore'); if(m) m.focus(); return; }
  if(e.target.closest('#newX')){ localStorage.setItem('sd_new2','1'); $('#newCard').remove(); } });

/* ---------- shopping list: change pack counts, add your own items ---------- */
let shopCtl=false;
function applyPackAdj(ev,P){ const adj=P&&P.adj; if(!adj) return ev;
  if(!ev.trip) for(const k in adj) if(!ev.lines.some(l=>l.k===k)) delete adj[k];
  for(const l of ev.lines){ const a=adj[l.k]; if(!a||l.base!=null) continue; const np=Math.max(1,l.packs+a); l.base=l.packs; if(np===l.packs) continue;
    const c=lineCost(l,np); l.baseCost=l.cost; ev.total+=c-l.cost; l.left=(l.left||0)+(np-l.packs)*l.size; l.cost=c; l.packs=np; l.unit=c/np; }
  return ev; }
function packCtl(l){ const ch=l.base!=null&&l.base!==l.packs, nm=iName(I[l.k]);
  return `<span class="pk ${ch?'ch':''}">${l.packs>1?`<button type="button" class="pkb" data-pk="${l.k}" data-d="-1" aria-label="${esc(t('pkLess')+': '+nm)}">−</button>`:''}<b title="${ch?esc(t('pkChanged')):''}">${l.packs}</b><button type="button" class="pkb" data-pk="${l.k}" data-d="1" aria-label="${esc(t('pkMore')+': '+nm)}">+</button></span>`; }
function packNoteHtml(ev){ const ch=ev.lines.filter(l=>l.base!=null&&l.base!==l.packs); if(!ch.length) return '';
  const d=ch.reduce((a,l)=>a+l.cost-l.baseCost,0);
  return `<p class="pknote">${t('pkNote',ch.length,(d>=0?'+':'−')+eur(Math.abs(d)))} <button class="linkbtn" id="pkReset">${t('pkReset')}</button></p>`; }
function ownItemsHtml(){ const own=state.ownItems||[];
  return `<h3>${t('ownTitle')}</h3>`+(own.length?`<ul>${own.map(o=>{ const k='o:'+o.id, done=state.checked.has(k); return `<li class="${done?'done':''}"><input type="checkbox" data-k="${esc(k)}" ${done?'checked':''} aria-label="${esc(o.n)}"><span class="n"><span class="nm">${esc(o.n)}</span>${o.q?`<small>${esc(o.q)}</small>`:''}</span><span class="ownact"><button class="linkbtn ${o.keep?'on':''}" data-ownkeep="${esc(o.id)}" aria-pressed="${!!o.keep}" title="${esc(t('ownKeepTip'))}">${ico(o.keep?'check':'refresh')} ${t('ownKeep')}</button><button class="linkbtn" data-owndel="${esc(o.id)}" aria-label="${esc(t('ownDel')+': '+o.n)}">${t('ownDel')}</button></span></li>`; }).join('')}</ul>`:'')
    +`<form class="ownadd" id="ownAdd"><input type="text" id="ownN" maxlength="80" placeholder="${esc(t('ownName'))}" aria-label="${esc(t('ownName'))}" required><input type="text" id="ownQ" maxlength="30" placeholder="${esc(t('ownQty'))}" aria-label="${esc(t('ownQty'))}"><button class="btn small">${ico('plus')} ${t('ownAdd')}</button></form>`; }
function importViewerItems(items){ state.ownItems=state.ownItems||[]; const mine=new Set(state.ownItems.map(o=>'o:'+o.id)); let n=0;
  for(const x of items) if(x.k.startsWith('o:')&&!mine.has(x.k)){ state.ownItems.push({id:x.k.slice(2),n:x.n,q:x.q||''}); n++; }
  if(n){ save(); if(state.plan) renderResults(); } return n; }
document.addEventListener('submit',e=>{ if(e.target.id!=='ownAdd') return; e.preventDefault(); const n=$('#ownN').value.trim(), q=$('#ownQ').value.trim(); if(!n) return;
  state.ownItems=state.ownItems||[]; state.ownItems.push({id:randId(6),n,q}); save(); renderResults(); liveMaybeUpdate(); toast(t('ownAdded',esc(n))); setTimeout(()=>{ const i=$('#ownN'); if(i) i.focus(); },0); });
document.addEventListener('click',e=>{
  const d=e.target.closest('[data-owndel]'); if(d){ const id=d.dataset.owndel, before=[...(state.ownItems||[])]; state.ownItems=(state.ownItems||[]).filter(o=>o.id!==id); state.checked.delete('o:'+id); save(); persistPlan(); renderResults(); liveMaybeUpdate();
    toast(t('ownDel'),t('undoBtn'),()=>{ state.ownItems=before; save(); renderResults(); liveMaybeUpdate(); }); return; }
  const p=e.target.closest('[data-pk]'); if(p&&state.plan){ const P=state.plan, k=p.dataset.pk, l=(P.ev||{lines:[]}).lines.find(x=>x.k===k); if(!l) return;
    const base=l.base!=null?l.base:l.packs, np=Math.max(1,l.packs+(+p.dataset.d)); P.adj=P.adj||{}; if(np===base) delete P.adj[k]; else P.adj[k]=np-base;
    tripMemo=null; persistPlan(); renderResults(); liveMaybeUpdate(); const b=document.querySelector(`[data-pk="${k}"][data-d="${p.dataset.d}"]`); if(b&&!b.disabled) b.focus(); } });

/* ---------- other products for each item load only when needed ---------- */
let altsP=null;
function loadAlts(){ if(window.SCRAPED_ALTS_DONE) return Promise.resolve(); if(altsP) return altsP;
  altsP=new Promise(res=>{ const sc=document.createElement('script'); sc.src='/prices-alts.js?v='+encodeURIComponent((SMETA&&SMETA.generated)||''); sc.onload=sc.onerror=()=>res(); document.head.appendChild(sc); })
    .then(()=>{ const A=window.SCRAPED_ALTS||{}; for(const k in A) for(const s in A[k]){ const b=(SCRAPED[k]||{})[s]; if(b) b.alts=A[k][s]; } window.SCRAPED_ALTS_DONE=true; });
  return altsP; }
function needAltsNow(){ return Object.keys(corr.reject||{}).length+Object.keys(corr.confirm||{}).length>0; }

/* ---------- photos of dishes visitors made (by email, so they can attach the picture) ---------- */
function openPhoto(id){ const r=id&&R[id], name=r?rNamePlain(r):t('photoAny'), subject=t('photoSubj',name), body=t('photoBody',r?name+' ('+r.id+')':'');
  $('#modal').innerHTML=`<h3>${ico('camera')} ${t('photoTitle')}</h3><p>${t('photoText')}</p>${mailChoices(subject,body,t('photoVia'))}<p class="hint">${t('photoNote')}</p><p class="ok" id="sendMsg" role="status"></p>
    <div style="text-align:right;margin-top:10px"><button class="btn ghost" id="mClose">${t('close')}</button></div>`;
  $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  if($('#sAddr')) $('#sAddr').onclick=async()=>{ if(await copyText(FEEDBACK_EMAIL)) $('#sendMsg').textContent=t('mailAddrCopied'); }; }
document.addEventListener('click',e=>{ const p=e.target.closest('[data-photo]'); if(p){ openPhoto(p.dataset.photo); } });

/* ---------- visitors' photos of a dish (site/photos.js, made by build_pages.py) ---------- */
function photosHtml(r){ const ph=(window.PHOTOS||{})[r.id]; if(!ph||!ph.length) return '';
  return `<p style="margin:12px 0 4px"><b>${t('photosTitle')}</b></p><div class="gal">${ph.map(p=>`<figure><a href="/foto/${esc(p.f)}.jpg" target="_blank" rel="noopener"><img src="/foto/${esc(p.f)}-s.jpg" width="${+p.w}" height="${+p.h}" loading="lazy" alt="${esc(rNamePlain(r)+' – '+t('photoVisitor'))}"></a><figcaption>${p.n?esc(t('photoBy',p.n)):t('photoVisitor')}</figcaption></figure>`).join('')}</div>`; }

/* ---------- a new week: bought own items leave the list, "every week" ones come back unticked ---------- */
function newWeekOwnItems(){ const own=state.ownItems||[]; if(!own.length) return; state.ownItems=own.filter(o=>o.keep||!state.checked.has('o:'+o.id)); save(); }
document.addEventListener('click',e=>{ const k=e.target.closest('[data-ownkeep]'); if(k){ const o=(state.ownItems||[]).find(x=>x.id===k.dataset.ownkeep); if(o){ o.keep=!o.keep; save(); renderResults(); toast(t(o.keep?'ownKeepTip':'ownKeep')+(o.keep?'':' ✕')); } return; }
  if(e.target.closest('#pkReset')&&state.plan){ const before={...(state.plan.adj||{})}; delete state.plan.adj; tripMemo=null; persistPlan(); renderResults(); liveMaybeUpdate(); toast(t('pkReset'),t('undoBtn'),()=>{ state.plan.adj=before; tripMemo=null; persistPlan(); renderResults(); liveMaybeUpdate(); }); } });

/* ---------- returning visitors: the FAQ folds into one line ---------- */
(()=>{ const f=document.querySelector('section.faq'); if(!f||(+localStorage.getItem('sd_visits')||0)<3) return; const h=f.querySelector('h2');
  f.classList.add('fold'); h.setAttribute('role','button'); h.tabIndex=0; h.setAttribute('aria-expanded','false');
  const tg=()=>{ const o=f.classList.toggle('open'); h.setAttribute('aria-expanded',String(o)); };
  h.addEventListener('click',tg); h.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); tg(); } }); })();
