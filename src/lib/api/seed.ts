import type { Agent, ApiKey, Conversation, Settings, Source, Usage } from "./types";

const day = 86_400_000;
const agent = (a: Partial<Agent> & Pick<Agent, "id" | "name" | "description">): Agent => ({
  model: "Claude", instructions: "Answer only from the knowledge base. If the answer is not there, say so and offer a contact.",
  language: "English", enabled: true, color: "#2f4be0", logoUrl: "", welcome: "Hello! Ask me anything about us.",
  suggestions: ["What are your opening hours?", "How do I contact you?"], domains: [], ...a,
});

export function seed() {
  const now = Date.now();
  const agents: Agent[] = [
    agent({ id: "agt_snr", name: "SNR Electronics assistant", description: "Pump starters, control panels, controllers, timers and company details.", color: "#164568", welcome: "Hello! I can help with SNR Electronics products, offices and contact details.", suggestions: ["Show water level controllers", "Starter for 1.5 HP single phase", "Tell me about CPT-16", "Pune office address"], instructions: "Answer only from the SNR knowledge base. Never guess ratings, price, stock or warranty. Refer wiring and fault questions to a qualified technician.", domains: ["snrelectronics.in"] }),
    agent({ id: "agt_admissions", name: "Admissions assistant", description: "Fees, courses and admission dates for the college website.", welcome: "Hello! Ask me about courses, fees or admissions.", suggestions: ["What is the B.Tech fee?", "When do admissions close?", "Is there a hostel?"], domains: ["college.example"] }),
    agent({ id: "agt_catalogue", name: "Product catalogue agent", description: "Specifications and lead times for industrial pumps.", model: "GPT", color: "#0b7a60", suggestions: ["Which pump handles 40 m head?", "What is the lead time?"] }),
    agent({ id: "agt_support", name: "Store support", description: "Orders, returns and delivery questions.", model: "Gemini", enabled: false, color: "#93600a" }),
  ];
  const src = (id: string, agentId: string, name: string, type: Source["type"], size: number, chunks: number, age: number, status: Source["status"] = "indexed"): Source =>
    ({ id, agentId, name, type, size, chunks, status, addedAt: now - age * day });
  const sources: Source[] = [
    src("src_snr", "agt_snr", "SNR_Electronics_Knowledge_Base_with_Product_Images.html", "html", 42_000, 50, 0),
    src("src_1", "agt_admissions", "Admission brochure 2027.pdf", "pdf", 4_200_000, 214, 12),
    src("src_2", "agt_admissions", "Fee structure.docx", "docx", 180_000, 18, 10),
    src("src_3", "agt_admissions", "https://college.example/hostel", "url", 0, 9, 6),
    src("src_4", "agt_catalogue", "Pump catalogue.pdf", "pdf", 9_800_000, 402, 20),
    src("src_5", "agt_catalogue", "Impeller photos.png", "image", 2_100_000, 6, 3),
    src("src_6", "agt_support", "Returns policy.html", "html", 42_000, 0, 2, "failed"),
  ];
  const convo = (id: string, agentId: string, visitor: string, q: string, a: string, source: string, ago: number, resolved = true): Conversation => ({
    id, agentId, visitor, channel: "Website widget", resolved, startedAt: new Date(now - ago * 3_600_000).toISOString(),
    messages: [{ id: id + "q", role: "user", content: q }, { id: id + "a", role: "assistant", content: a, source: source || undefined }],
  });
  const conversations = [
    convo("cnv_1", "agt_admissions", "Visitor from Pune", "What is the B.Tech fee?", "The B.Tech tuition fee is ₹1,20,000 per year.", "Fee structure.docx", 2),
    convo("cnv_2", "agt_admissions", "Visitor from Nashik", "Do you offer a pilot training course?", "I couldn't find that in the college information. Please contact the admissions office.", "", 5, false),
    convo("cnv_3", "agt_catalogue", "Purchase team", "Which pump handles 40 m head?", "The CX-50 is rated for up to 45 m head.", "Pump catalogue.pdf", 26),
    convo("cnv_4", "agt_support", "Guest shopper", "Can I return an opened item?", "Opened items can be returned within 7 days if damaged.", "Returns policy.html", 50),
  ];
  const usage: Usage = {
    months: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    messages: [6200, 7900, 9100, 11800, 13400, 14250],
    conversations: [1400, 1750, 2010, 2600, 2980, 3120],
    tokens: [3_100_000, 4_000_000, 4_700_000, 6_200_000, 7_000_000, 7_450_000],
    apiCalls: 18420, costInr: 2685,
  };
  const keys: ApiKey[] = [{ id: "key_1", name: "Production website", preview: "cw_live_••••7f3a", createdAt: new Date(now - 30 * day).toISOString() }];
  const settings: Settings = { orgName: "Demo Institute of Technology", email: "admin@college.example", alerts: true, retentionDays: 90 };
  return { agents, sources, conversations, usage, keys, settings };
}
export type Db = ReturnType<typeof seed>;
