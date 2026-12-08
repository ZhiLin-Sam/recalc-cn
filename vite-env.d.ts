/// <reference types="vite-plugin-comlink/client" />

/**
 * Absolute site URL injected by vite.config.ts (canonical / OG / JSON-LD).
 * Defaults to the upstream deployment at https://reca.lc.
 */
declare const __SITE_URL__: string;

declare module '*?raw' {
  const content: string;
  export default content;
}

declare module '*?worker&url' {
  const src: string;
  export default src;
}
