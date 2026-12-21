// The few Cloudflare Workers pieces worker.js uses, so editors (and `tsc -p jsconfig.json`) can check it
// without installing @cloudflare/workers-types.
declare module 'cloudflare:workers' {
  export class DurableObject<Env = any> {
    constructor(ctx: DurableObjectState, env: Env);
    ctx: DurableObjectState;
    env: Env;
  }
}
interface DurableObjectStorage {
  get<T = any>(key: string): Promise<T | undefined>;
  put(key: string, value: any): Promise<void>;
  /** up to 128 keys at once */ put(entries: Record<string, any>): Promise<void>;
  delete(keys: string | string[]): Promise<boolean | number>;
  deleteAll(): Promise<void>;
  list<T = any>(options?: { prefix?: string; reverse?: boolean; limit?: number; start?: string; startAfter?: string; end?: string }): Promise<Map<string, T>>;
  getAlarm(): Promise<number | null>;
  setAlarm(time: number | Date): Promise<void>;
  deleteAlarm(): Promise<void>;
}
interface DurableObjectState {
  storage: DurableObjectStorage;
  acceptWebSocket(ws: WebSocket): void;
  getWebSockets(): WebSocket[];
  waitUntil(p: Promise<any>): void;
  /** no other event reaches the object until fn has finished */ blockConcurrencyWhile<T>(fn: () => Promise<T>): Promise<T>;
}
interface DurableObjectNamespace {
  idFromName(name: string): any;
  get(id: any): any;
  /** the same namespace, with objects that are only ever stored and run in that jurisdiction */ jurisdiction(name: 'eu' | 'fedramp' | 'us'): DurableObjectNamespace;
}
interface ExecutionContext { waitUntil(p: Promise<any>): void; passThroughOnException(): void; }
interface ScheduledEvent { cron: string; scheduledTime: number; }
declare class WebSocketPair { 0: WebSocket; 1: WebSocket; }
interface ResponseInit { webSocket?: WebSocket | null; }
interface HTMLRewriterElement { getAttribute(name: string): string | null; setAttribute(name: string, value: string): void; }
declare class HTMLRewriter {
  on(selector: string, handlers: { element?(el: HTMLRewriterElement): void | Promise<void> }): HTMLRewriter;
  transform(response: Response): Response;
}
/** The worker's bindings and secrets (wrangler.jsonc, and Settings → Variables and secrets in Cloudflare). */
interface Env {
  ASSETS: { fetch(request: Request | string): Promise<Response> };
  LISTS?: DurableObjectNamespace;
  INBOX?: DurableObjectNamespace;
  STATS?: DurableObjectNamespace;
  GH_TOKEN?: string;
  INBOX_KEY?: string;
}
