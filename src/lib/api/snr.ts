/**
 * Demo-mode answers for SNR Electronics, built only from snr.json (extracted from the client's HTML
 * knowledge base). This is keyword search, not an AI model. The backend replaces it.
 */
import data from "./snr.json";

export type MenuItem = { label: string; ask: string; image?: string };
export type Reply = { text: string; source?: string; image?: string; items?: MenuItem[] };
type Product = (typeof data.products)[number];

const F = data.facts as Record<string, string>;
const PHONE = F["Phone"], MOBILE = F["Mobile"], EMAIL = F["Email"];
const CONTACT = `Phone: ${PHONE}\nMobile: ${MOBILE}\nEmail: ${EMAIL}`;
const SRC = "SNR knowledge base";

/** Menu shown to customers: friendly label -> category name in the knowledge base. */
const menu: [string, string][] = [
  ["Pump starters", "Single Ph Openwell & Sub Starters"],
  ["Three-phase control panels", "3 Phase Control Panels"],
  ["Auto switches", "Auto Switch & Mobile Auto"],
  ["Water-level controllers", "Water Level Controller"],
  ["Timers and meters", "Timers and Meters"],
];

const productMenu = (): Reply => ({
  text: "SNR product range. Tap a category to see its products:",
  items: menu.map(([label], i) => ({ label: `${i + 1}. ${label}`, ask: label })),
  source: SRC,
});

function productList(category: string): Reply {
  const list = data.products.filter((p) => p.category === category);
  const label = menu.find(([, c]) => c === category)?.[0] ?? category;
  return {
    text: `${label} (${list.length}). Tap a product to see its details:`,
    items: list.map((p, i) => ({ label: `${i + 1}. ${p.name}`, ask: p.name, image: p.image })),
    source: `${SRC}: ${category}`,
  };
}

const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Model codes customers are likely to type, mapped to the start of the product name. */
const aliases: [string, string][] = [
  ["ip20hp", "Snr /IP/20HP"], ["alt2", "SNR/3PH/ALT-2"], ["ip2007", "Snr/IP 2007"], ["ipdms", "Snr/IP/dms"],
  ["owidmc", "(Snr/owidmc"], ["mkbch2ph", "Snr /mk/bch"], ["ep2007dmc", "SNR/EP/2007/DMC"], ["ep2007", "SNR/EP2007"],
  ["mcbdg", "Snr/MCB/DG"], ["bchdg", "SNR/MK/BCH/DG"], ["9000a", "Snr /as/ 9000A"], ["9001", "Snr /as/ 9001"],
  ["2001r", "SNR/AS/2001R"], ["9005", "SNR/AS/9005"], ["pg4g", "SNR/MSU/PG/4G"], ["msupg", "Snr/msu/PG"],
  ["wlca", "Snr /WLC/-A"], ["wli22", "Snr WLI/22"], ["rdma", "Snr/as/rdma"], ["mpuow", "Snr/mpu"],
  ["wlcfs", "SNR/WLC-FS"], ["cpt16", "Snr /cpt"], ["dgav", "SNR/DGAV3"], ["dolstarter", "Snr/dol"],
  ["novolt", "Snr/nvc"], ["nvc", "Snr/nvc"], ["robot2010", "SNR/ROBOT/2010"], ["robot2", "SNR/ROBOT-2"],
];

const categories: [RegExp, string][] = [
  [/water.?level|tank|\bwlc\b/, "Water Level Controller"],
  [/timer|meter|changeover/, "Timers and Meters"],
  [/auto.?switch|mobile.?auto/, "Auto Switch & Mobile Auto"],
  [/control.?panel/, "3 Phase Control Panels"],
  [/starter|openwell|submersible/, "Single Ph Openwell & Sub Starters"],
];

const show = (p: Product, extra = ""): Reply => ({
  text: `${p.name}\n${p.details}${extra}`, image: p.image, source: `${SRC}: ${p.category}`,
});

function byName(q: string) {
  const s = squash(q);
  const hit = aliases.find(([a]) => s.includes(a));
  return data.products.find((p) => (hit ? p.name.startsWith(hit[1]) : s.includes(squash(p.name))));
}

/** Only HP ratings that the file states. Nothing is inferred. */
function forPower(hp: number, q: string): Reply {
  const single = /single|1.?ph/.test(q), three = /three|3.?ph/.test(q), two = /two|2.?ph/.test(q);
  const rated: { start: string; phase: number; min: number; max: number; note: string }[] = [
    { start: "(Snr/owidmc", phase: 1, min: 0.5, max: 2, note: "1-phase openwell submersible, 0.5–2 HP" },
    { start: "Snr /mk/bch", phase: 2, min: 0, max: 7.5, note: "2-phase submersible, up to 7.5 HP" },
    { start: "SNR/AS/2001R", phase: 3, min: 1, max: 7.5, note: "3-phase auto switch, 1–7.5 HP DOL" },
    { start: "Snr /as/ 9000A", phase: 3, min: 3, max: 30, note: "3-phase auto switch; published range conflicts (3–30 HP and 3–7.5 HP), confirm with SNR" },
  ];
  const wanted = single ? 1 : two ? 2 : three ? 3 : 0;
  const fits = rated.filter((r) => hp >= r.min && hp <= r.max && (!wanted || r.phase === wanted));
  if (!fits.length) return { text: `The catalogue doesn't publish a matching rating for ${hp} HP${wanted ? `, ${wanted}-phase` : ""}. Please confirm with SNR.\n${CONTACT}`, source: SRC };
  const lines = fits.map((r) => `• ${data.products.find((p) => p.name.startsWith(r.start))!.name} (${r.note})`).join("\n");
  return { text: `Published options for ${hp} HP:\n${lines}\n\nBefore selecting, please confirm: phase, pump type (openwell, submersible or monoblock), supply voltage and the functions you need.`, source: SRC };
}

export function snrAnswer(question: string): Reply {
  const q = question.toLowerCase();

  // Menu taps send the exact category or product name.
  const tapped = menu.find(([label]) => label.toLowerCase() === q);
  if (tapped) return productList(tapped[1]);
  const exact = data.products.find((p) => p.name.toLowerCase() === q);
  if (exact) return show(exact);

  const product = byName(q);

  if (/wiring|\bwire\b|install|repair|fault|not (working|starting)|problem|shock|spark|burn|trip(ping|s)\b|how to connect/.test(q))
    return { text: `For installation, wiring or fault finding, please contact a qualified electrician or SNR. Don't work on live electrical equipment.\n${CONTACT}`, source: SRC };

  if (/price|cost|rate\b|quot|buy|order|stock|warranty|guarantee|deliver|discount/.test(q))
    return { text: `Price, stock, warranty and delivery details aren't published${product ? ` for ${product.name}` : ""}. For a quotation, send SNR: model, quantity, application, your name, phone or email, and location.\n${CONTACT}`, source: SRC, image: product?.image };

  if (product) return show(product);

  if (/pune/.test(q)) return { text: F["Pune office"], source: SRC };
  if (/sangli office/.test(q)) return { text: F["Sangli office"], source: SRC };
  if (/address|where|location|factory/.test(q)) return { text: `${F["Main manufacturing / registered contact address"]}\n\nPune office: ${F["Pune office"]}`, source: SRC };
  if (/contact|phone|mobile|call|e-?mail|number|fax/.test(q)) return { text: `${CONTACT}\nFax: ${F["Fax"]}`, source: SRC };
  if (/gst/.test(q)) return { text: `GSTIN: ${F["GSTIN"]}`, source: SRC };
  if (/website/.test(q)) return { text: F["Website"], source: SRC };
  if (/establish|since|founded|started in|how old/.test(q)) return { text: `SNR Electronics was established in ${F["Established"]}.`, source: SRC };
  if (/owner|partner|who runs|contact person/.test(q)) return { text: `Partners / contact persons: ${F["Partners / contact persons"]}.`, source: SRC };
  if (/employee|staff/.test(q)) return { text: `Employee range: ${F["Employee range"]}.`, source: SRC };
  if (/about|company|who are you|what (is|does) snr/.test(q))
    return { text: `SNR Electronics, established ${F["Established"]}. ${F["Business nature"]}.\nMain products: ${F["Main product families"]}.`, source: SRC };

  const hp = q.match(/(\d+(?:\.\d+)?)\s*hp/);
  if (hp) return forPower(Number(hp[1]), q);

  const category = categories.find(([re]) => re.test(q))?.[1];
  if (category) return productList(category);
  if (/product|catalogue|catalog|what do you (sell|make)/.test(q)) return productMenu();

  return { text: `I couldn't find that in SNR's knowledge base. Try a model name or a product type, or contact SNR.\n${CONTACT}` };
}
