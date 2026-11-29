import React from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import "./index.css";
// Legacy hash links (e.g. /#/services/color) -> real URLs (/services/color).
// Also drop a trailing slash (GitHub Pages serves /services/ for /services).
{
  const { hash, pathname, search } = window.location;
  if (hash.startsWith("#/")) {
    window.history.replaceState(null, "", hash.slice(1) || "/");
  } else if (pathname.length > 1 && pathname.endsWith("/")) {
    window.history.replaceState(null, "", pathname.replace(/\/+$/, "") + search + hash);
  }
}

// Make React available globally for any code that expects a global React
// @ts-ignore
(window as any).React = React;

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
