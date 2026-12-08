import {
  existsSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';

import type { Config } from '@react-router/dev/config';

import { routePaths, sitemapXml } from './app/lib/sitemap';

// Dev-only routes that should never be prerendered or indexed.
const EXCLUDED_PRERENDER_PATHS = ['/dev/error'];

/**
 * Deployment roots.
 *
 * GitHub Pages serves project sites under `/<repo>/`, so `BASE_PATH` drives
 * both Vite's asset base (see vite.config.ts) and the router basename, while
 * `SITE_URL` (which already includes the base path) feeds canonical, Open
 * Graph, sitemap, and robots.txt URLs. Defaults keep the upstream Cloudflare
 * deployment at the domain root.
 */
const DEFAULT_SITE_URL = 'https://reca.lc';
const SITE_URL = (process.env.SITE_URL ?? DEFAULT_SITE_URL).replace(/\/$/, '');
const BASE_PATH = process.env.BASE_PATH ?? '/';
/**
 * React Router requires `basename` to begin with the Vite `base` and to be a
 * string, so a project deployment keeps the trailing slash (`/recalc-cn/`);
 * the router normalizes it when building links.
 */
const BASENAME = BASE_PATH === '/' ? '/' : BASE_PATH;

/** Resolve a route path (e.g. "/flywheel") to an absolute deployment URL. */
function absoluteUrl(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

export default {
  ssr: false,
  basename: BASENAME,
  async prerender({ getStaticPaths }) {
    // Bake every real route to static HTML at build time so its meta tags,
    // canonical link, and JSON-LD are present in the initial response for
    // crawlers and social scrapers (SPA Mode alone only renders them after
    // client JS executes).
    return getStaticPaths().filter(
      (path) => !EXCLUDED_PRERENDER_PATHS.includes(path),
    );
  },
  buildEnd({ reactRouterConfig }) {
    const clientDirectory = join(reactRouterConfig.buildDirectory, 'client');

    // Hosts without SPA fallback (GitHub Pages) serve 404.html for unknown
    // paths. A tiny standalone page avoids hydrating the SPA against the wrong
    // prerendered tree while still pointing visitors back to the app.
    writeFileSync(
      join(clientDirectory, '404.html'),
      `<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <title>404 未找到页面 | ReCalc</title>
    <style>
      :root { color-scheme: light dark; }
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f8f9fa; color: #0b0c0e; font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
      main { max-width: 32rem; padding: 2rem; text-align: center; }
      h1 { font-size: 3.5rem; margin: 0 0 .5rem; letter-spacing: -.03em; }
      p { color: #5b6167; line-height: 1.7; margin: .25rem 0; }
      a { display: inline-block; margin-top: 1.5rem; padding: .6rem 1.1rem; border-radius: .5rem; background: #006eb6; color: #fff; font-weight: 600; text-decoration: none; }
      a:hover { background: #005590; }
      .en { font-size: .85rem; color: #8a9096; }
      @media (prefers-color-scheme: dark) {
        body { background: #050607; color: #edeff0; }
        p { color: #a8adb1; }
        .en { color: #7b8085; }
      }
    </style>
  </head>
  <body>
    <main>
      <h1>404</h1>
      <p>页面不存在或已被移动。</p>
      <p class="en">This page could not be found.</p>
      <a href="${SITE_URL}/">返回首页 Back to home</a>
    </main>
  </body>
</html>
`,
    );

    // With a basename, React Router prerenders the pages under
    // `build/client/<basename>/`; GitHub Pages already serves the artifact at
    // `/<repo>/`, so flatten that directory back to the artifact root to avoid
    // a duplicated prefix.
    if (BASENAME !== '/') {
      const prefixedDirectory = join(
        clientDirectory,
        BASENAME.replace(/^\/+|\/+$/g, ''),
      );
      if (existsSync(prefixedDirectory)) {
        for (const entry of readdirSync(prefixedDirectory)) {
          const target = join(clientDirectory, entry);
          rmSync(target, { recursive: true, force: true });
          renameSync(join(prefixedDirectory, entry), target);
        }
        rmSync(prefixedDirectory, { recursive: true, force: true });
      }
    }

    const files = readdirSync(clientDirectory, {
      recursive: true,
      encoding: 'utf8',
    });
    const paths = routePaths(files);

    writeFileSync(
      join(clientDirectory, 'sitemap.xml'),
      sitemapXml(paths.map(absoluteUrl)),
    );

    // `public/robots.txt` is the upstream default; rewrite the sitemap URL so
    // the file always points at the deployment it was built for.
    writeFileSync(
      join(clientDirectory, 'robots.txt'),
      [
        'User-agent: *',
        'Allow: /',
        '',
        `Sitemap: ${absoluteUrl('/sitemap.xml')}`,
        '',
      ].join('\n'),
    );
  },
} satisfies Config;
