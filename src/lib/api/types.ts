/** Shapes shared with the backend. Mirror these in Pydantic models (see docs/API_CONTRACT.md). */
export type Agent = {
  id: string; name: string; description: string; model: string; instructions: string; language: string;
  enabled: boolean; color: string; logoUrl: string; welcome: string; suggestions: string[]; domains: string[];
};
export type SourceType = "pdf" | "docx" | "html" | "txt" | "image" | "url";
export type SourceStatus = "queued" | "processing" | "indexed" | "failed";
export type Source = { id: string; agentId: string; name: string; type: SourceType; size: number; status: SourceStatus; chunks: number; addedAt: number };
export type MenuItem = { label: string; ask: string; image?: string };
export type Message = { id: string; role: "user" | "assistant"; content: string; source?: string; image?: string; items?: MenuItem[] };
export type Conversation = { id: string; agentId: string; visitor: string; channel: string; startedAt: string; resolved: boolean; messages: Message[] };
export type ApiKey = { id: string; name: string; preview: string; createdAt: string };
export type Usage = { months: string[]; messages: number[]; conversations: number[]; tokens: number[]; apiCalls: number; costInr: number };
export type Settings = { orgName: string; email: string; alerts: boolean; retentionDays: number };
export type ContactInput = { name: string; email: string; organisation: string; message: string };
