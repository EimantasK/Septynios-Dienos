// What the site's data files hold, for editors: hover a name in site/*.js to see its shape.
// The site itself is plain JavaScript; these types are never loaded by the browser.

/** An ingredient of the planner (site/planner-data.js). Amounts in recipes are in its unit: g, ml or pieces. */
interface Item {
  id: string; name: string; lt: string;
  unit: 'g' | 'ml' | 'pcs'; pack: number; est: number;
  cat: 'Bakery' | 'Dairy & eggs' | 'Frozen' | 'Grains & pasta' | 'Meat & fish' | 'Pantry' | 'Snacks & nuts' | 'Vegetables & fruit';
  /** allergens it always has (EU list: gluten, milk, egg, fish, nuts, peanuts, soy, mustard, celery, sesame, sulphites) */ al: string[];
  /** allergens that depend on the brand ("check the label") */ may?: string[];
  /** pork, beef, poultry, fish, dairy, egg, honey */ kind: string[];
  /** per 100 g / 100 ml, or per piece */ kcal?: number; prot?: number;
  search: { q: string; inc: string[][]; exc: string[] };
}
/** A recipe: ingredient id → amount for one adult portion. */
interface Recipe {
  id: string; lt: string; en: string; ing: Record<string, number>;
  slots: Array<'b' | 'l' | 'd' | 's' | 't'>; time: number; diff: 1 | 2 | 3; weight: 'light' | 'medium' | 'heavy';
  /** groups of equipment, one of each group needed */ eq: string[][];
  /** from site/recipe-texts.js, merged in once that file has loaded */ steps?: string[] | string; steps_lt?: string[] | string; tip?: string; tip_lt?: string;
  keeps?: boolean; xmas?: 'kucios' | 'kaledos';
  /** the steps start the day before (Christmas planner) */ ahead?: boolean; alias?: string;
}
/** A shop's product chosen for an ingredient (site/prices.js), prices for the planner's pack. */
interface PriceRec {
  product: string; url: string; price: number; shelf?: number; size?: number; regular?: number; loyalty?: number; cardShelf?: number;
  discount?: number; until?: string; kg?: 1; seen?: string; conf?: 'confirmed' | 'check' | string; reason?: string;
  /** multi-buy: n packs for t €, or each for e € from n packs; c = needs the card; x = the shop's wording */
  offer?: { n: number; t?: number; e?: number; c?: 1; x: string };
  hist?: Array<[string, number]>; low30?: number; alts?: PriceRec[]; more?: PriceRec[];
}
/** One line of the shopping list, as costFor() works it out. */
interface ShopLine { k: string; store: string; need: number; packs: number; size: number; f: number; unit: number; cost: number; left: number; fromHave: number; info: any; }
/** A plan: one row per day, slot → recipe id. */
interface Plan { grid: Array<Record<string, string>>; start: string; sid: string; cookTwice?: boolean; cheap?: boolean; fits?: boolean;
  /** cooked in sessions: each lunch and dinner after a session's first day is from that session */ batch?: boolean;
  meta: { fz: Record<string, string>; extra: Record<string, number> }; paid?: Record<string, number>; finished?: boolean; ev?: any; }

interface Window {
  PLANNER_DATA: { items: Item[]; recipes: Recipe[]; xmas?: { kucios: string[]; kaledos: string[] } } | null;
  SCRAPED_PRICES: { meta: any; items: Record<string, Record<string, PriceRec>> } | null;
  SCRAPED_ALTS?: Record<string, Record<string, PriceRec[]>>; SCRAPED_ALTS_DONE?: boolean;
  /** site/recipe-texts.js, loaded on demand */ RECIPE_TEXTS?: Record<string, { steps: string[]; steps_lt: string[]; tip?: string; tip_lt?: string }>; RECIPE_TEXTS_DONE?: boolean;
  ICONS: Record<string, string>; MEAL_TONE: Record<string, string>;
  PHOTOS: Record<string, Array<{ f: string; n: string; w: number; h: number }>>;
  /** site/qr.js */ qrMatrix(text: string): boolean[][];
  /** site/qr.js */ qrSvg(text: string, opts?: { label?: string }): string;
}
