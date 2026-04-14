/**
 * Converts a minimal Vue SFC (only <script> + <template>) into
 * `const App = { ... , template: \`...\` };` for the preview sandbox.
 * If the code has no <script>/<template> pair, returns the string unchanged.
 */

function escapeTemplateLiteral(s: string): string {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");
}

/** Remove legacy `template: `...`` from options object source. */
function stripTemplateProperty(inner: string): string {
  return inner.replace(/\btemplate\s*:\s*`[\s\S]*?`/m, "").trim();
}

/**
 * Find index of `}` that closes `{` at `openIdx`.
 * Skips braces inside single-quoted, double-quoted, and backtick strings (basic).
 */
function findMatchingBrace(s: string, openIdx: number): number {
  let depth = 1;
  let i = openIdx + 1;
  let state: "code" | "line" | "block" | "str" = "code";
  let quote: '"' | "'" | "`" | null = null;

  while (i < s.length) {
    const c = s[i];
    const n = s[i + 1];

    if (state === "line") {
      if (c === "\n" || c === "\r") state = "code";
      i++;
      continue;
    }
    if (state === "block") {
      if (c === "*" && n === "/") {
        state = "code";
        i += 2;
        continue;
      }
      i++;
      continue;
    }
    if (state === "str") {
      if (c === "\\") {
        i += 2;
        continue;
      }
      if (quote && c === quote) {
        state = "code";
        quote = null;
        i++;
        continue;
      }
      i++;
      continue;
    }

    if (c === "/" && n === "/") {
      state = "line";
      i += 2;
      continue;
    }
    if (c === "/" && n === "*") {
      state = "block";
      i += 2;
      continue;
    }
    if (c === '"' || c === "'" || c === "`") {
      state = "str";
      quote = c;
      i++;
      continue;
    }
    if (c === "{") depth++;
    else if (c === "}") {
      depth--;
      if (depth === 0) return i;
    }
    i++;
  }
  return -1;
}

export function normalizeVueComponentCode(code: string): string {
  const scriptMatch = code.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
  const templateMatch = code.match(/<template[^>]*>([\s\S]*?)<\/template>/i);
  if (!scriptMatch || !templateMatch) return code;

  const scriptBody = scriptMatch[1].trim();
  const templateHtml = templateMatch[1].trim();

  const appMatch = scriptBody.match(/const\s+App\s*=\s*\{/);
  if (!appMatch || appMatch.index === undefined) return code;

  const braceStart = scriptBody.indexOf("{", appMatch.index);
  if (braceStart === -1) return code;

  const closeBrace = findMatchingBrace(scriptBody, braceStart);
  if (closeBrace === -1) return code;

  let inner = scriptBody.slice(braceStart + 1, closeBrace);
  inner = stripTemplateProperty(inner);
  inner = inner.replace(/,\s*$/, "").trim();

  const escaped = escapeTemplateLiteral(templateHtml);
  const comma = inner.length ? "," : "";
  return `const App = {${inner}${comma} template: \`${escaped}\` };`;
}
