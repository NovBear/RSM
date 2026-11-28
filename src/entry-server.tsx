import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App";

/**
 * Server entry — used by scripts/ssr-render.mjs to pre-render every route to
 * static HTML so crawlers (and the first paint) get real content, real titles
 * and real JSON-LD without waiting for JavaScript.
 */
export function render(path: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html };
}
