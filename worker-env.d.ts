/// <reference types="@cloudflare/workers-types" />

declare module "cloudflare:workers" {
  export interface Env {
    DB: D1Database;
  }
  export const env: Env;
}
