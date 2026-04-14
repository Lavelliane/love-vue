import { normalizeVueComponentCode } from "@/src/utils/sfcToApp";

/**
 * Builds a self-contained HTML document that runs Vue 3 (CDN) with user Options API code.
 * Accepts either `const App = { ... }` or `<script>` + `<template>` SFC-style challenges.
 */
export function buildSandbox(vueComponentCode: string): string {
  const merged = normalizeVueComponentCode(vueComponentCode.trim());
  const escaped = merged.replace(/<\/script>/gi, "<\\/script>");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://unpkg.com/vue@3/dist/vue.global.prod.js"><\/script>
  <style>
    body { margin: 0; padding: 16px; font-family: system-ui, sans-serif; background: #0f0f14; color: #f0f0f5; }
  </style>
</head>
<body>
  <div id="app"></div>
  <script>
    (function () {
      function send(type, payload) {
        try {
          parent.postMessage(Object.assign({ type: type, source: "love-vue-preview" }, payload || {}), "*");
        } catch (e) {}
      }
      window.addEventListener("error", function (e) {
        send("vue-preview-error", { message: e.message || "Script error" });
      });
      window.addEventListener("unhandledrejection", function (e) {
        send("vue-preview-error", { message: (e.reason && e.reason.message) || "Promise error" });
      });
      try {
        var Vue = window.Vue;
        if (!Vue) {
          send("vue-preview-error", { message: "Vue failed to load" });
          return;
        }
        var createApp = Vue.createApp;
        ${escaped}
        if (typeof App === "undefined") {
          send("vue-preview-error", { message: "Expected const App = { ... } in your code" });
          return;
        }
        var app = createApp(App);
        app.mount("#app");
        send("vue-preview-ready", {});
      } catch (err) {
        send("vue-preview-error", { message: err && err.message ? err.message : String(err) });
      }
    })();
  <\/script>
</body>
</html>`;
}
