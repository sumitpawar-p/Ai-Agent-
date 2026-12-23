/**
 * The only file the UI imports for data. With NEXT_PUBLIC_API_URL unset it uses an in-browser mock;
 * otherwise it calls your FastAPI service with the same function signatures.
 */
import { http, httpStream } from "./http";
import { mock, mockStream } from "./mock";
import type { Agent, ApiKey, ContactInput, Conversation, Settings, Source, Usage } from "./types";

export const usingMock = !process.env.NEXT_PUBLIC_API_URL;

export type Api = {
  listAgents(): Promise<Agent[]>;
  saveAgent(agent: Agent): Promise<Agent>;
  deleteAgent(id: string): Promise<void>;
  listSources(): Promise<Source[]>;
  uploadFile(agentId: string, file: File): Promise<void>;
  addUrl(agentId: string, url: string): Promise<void>;
  deleteSource(id: string): Promise<void>;
  reprocessSource(id: string): Promise<void>;
  listConversations(): Promise<Conversation[]>;
  getUsage(): Promise<Usage>;
  listKeys(): Promise<ApiKey[]>;
  createKey(name: string): Promise<{ key: ApiKey; secret: string }>;
  revokeKey(id: string): Promise<void>;
  getSettings(): Promise<Settings>;
  saveSettings(s: Settings): Promise<void>;
  sendContact(input: ContactInput): Promise<void>;
};

export const api: Api = usingMock ? mock : http;
export const streamReply: (agentId: string, question: string, signal?: AbortSignal) => AsyncGenerator<{ text?: string; source?: string; image?: string; items?: import("./types").MenuItem[] }> =
  usingMock ? mockStream : httpStream;
export * from "./types";
