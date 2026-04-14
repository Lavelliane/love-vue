import type { LineRange } from "./lessons";

export type ChallengeType = "spot-the-bug" | "fill-blank" | "build-spec";

export type Challenge = {
  id: string;
  type: ChallengeType;
  title: string;
  description: string;
  /** Bullets aligned with the automated success check. */
  acceptanceCriteria: string[];
  /** Short story beat after a correct submit (dojo cutscene). */
  victoryCutscene: string;
  designAnalogy: string;
  brokenCode?: string;
  starterCode?: string;
  /** Wireframe description for build-spec */
  specDescription?: string;
  specChecklist?: string[];
  hints: [string, string, string];
  successCondition: (code: string) => boolean;
  bugExplanation?: string;
  solutionCode?: string;
  editableLineRanges: LineRange[];
};

/** Enough lines for full-file edit in SFC challenges */
const FULL: LineRange[] = [{ startLine: 1, endLine: 220 }];

export const challenges: Challenge[] = [
  {
    id: "bug-01",
    type: "spot-the-bug",
    title: "The Counter Doesn't Count",
    description:
      "This counter should increment on click, but it doesn't. Find and fix the bug.",
    acceptanceCriteria: [
      "`data` is a function `data() { return { ... } }` (per-instance state).",
      "Clicking the button increments `count` and updates the label.",
    ],
    victoryCutscene:
      "The gate clicks. Somewhere a clock you do not remember resets. You fixed the tiniest hinge, and the whole city remembers how to count again.",
    designAnalogy:
      "It’s like a component whose variants are hardcoded instead of using properties: each instance needs its own state function.",
    brokenCode: `<script>
const App = {
  data: {
    count: 0
  },
  methods: {
    increment() {
      this.count++;
    }
  },
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;">
    <button type="button" @click="increment" style="padding:10px 16px;border-radius:8px;border:1px solid #2a2a38;background:#1a1a24;color:#f0f0f5;cursor:pointer;">
      Count: {{ count }}
    </button>
  </div>
</template>`,
    bugExplanation:
      "data must be a function that returns an object so each component instance gets its own state, not a plain object on `data`.",
    hints: [
      "In the Options API, how does Vue know what belongs to one instance versus another?",
      "Look at how `data` is declared. Is it the shape Vue expects in a component?",
      "Change `data` to `data() { return { ... } }`.",
    ],
    successCondition: (code) =>
      /data\s*\(\s*\)\s*\{/.test(code) && code.includes("count"),
    editableLineRanges: FULL,
    solutionCode: `<script>
const App = {
  data() {
    return {
      count: 0
    };
  },
  methods: {
    increment() {
      this.count++;
    }
  },
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;">
    <button type="button" @click="increment" style="padding:10px 16px;border-radius:8px;border:1px solid #2a2a38;background:#1a1a24;color:#f0f0f5;cursor:pointer;">
      Count: {{ count }}
    </button>
  </div>
</template>`,
  },
  {
    id: "bug-02",
    type: "spot-the-bug",
    title: "List Without Keys",
    description:
      "This list renders, but Vue warns about keys, and reordering may behave oddly. Fix it.",
    acceptanceCriteria: [
      "The repeated `<li>` (or row) uses `v-for` with `item in items`.",
      "Each repeated node has `:key` bound to a stable id (e.g. `item.id`).",
    ],
    victoryCutscene:
      "Names find their place in the line. Order returns without a word. You teach the stones to recognize each other again.",
    designAnalogy:
      "Keys are like stable layer IDs in a repeat grid: they tell the system which row is which.",
    brokenCode: `<script>
const App = {
  data() {
    return {
      items: [
        { id: 1, label: 'Alpha' },
        { id: 2, label: 'Bravo' },
        { id: 3, label: 'Charlie' }
      ]
    };
  },
};
</script>
<template>
  <ul style="padding:20px;font-family:system-ui,sans-serif;list-style:none;margin:0;">
    <li v-for="item in items" style="padding:8px 0;border-bottom:1px solid #2a2a38;color:#f0f0f5;">
      {{ item.label }}
    </li>
  </ul>
</template>`,
    bugExplanation:
      "Always provide `:key` on `v-for` elements with a stable unique value (often `item.id`).",
    hints: [
      "What does Vue need to track identity when a list changes?",
      "The directive that repeats elements can take a key on the repeated node.",
      "Write \`v-for=\"item in items\" :key=\"item.id\"\` on the \`<li>\`.",
    ],
    successCondition: (code) =>
      code.includes("v-for") && code.includes(":key"),
    editableLineRanges: FULL,
    solutionCode: `<script>
const App = {
  data() {
    return {
      items: [
        { id: 1, label: 'Alpha' },
        { id: 2, label: 'Bravo' },
        { id: 3, label: 'Charlie' }
      ]
    };
  },
};
</script>
<template>
  <ul style="padding:20px;font-family:system-ui,sans-serif;list-style:none;margin:0;">
    <li v-for="item in items" :key="item.id" style="padding:8px 0;border-bottom:1px solid #2a2a38;color:#f0f0f5;">
      {{ item.label }}
    </li>
  </ul>
</template>`,
  },
  {
    id: "blank-01",
    type: "fill-blank",
    title: "Wire Up the Greeter",
    description:
      "The template is ready. Add a `data()` function that returns a `name` string used in the heading.",
    acceptanceCriteria: [
      "`data()` returns an object that includes `name`.",
      "The heading greets `{{ name }}` (or equivalent).",
    ],
    victoryCutscene:
      "A name spoken aloud. The mirror shows it because you said it. The city writes your voice into the ledger.",
    designAnalogy:
      "You drew the frame; now connect the text layer to a property so it isn’t static.",
    starterCode: `<script>
const App = {
  // ← your code goes here (add data() with name)
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;">
    <h2 style="margin:0 0 8px;color:#f0f0f5;">Hi, {{ name }}!</h2>
    <p style="margin:0;color:#6b6b80;">Thanks for learning Vue.</p>
  </div>
</template>`,
    hints: [
      "data needs to be a function that returns an object containing `name`.",
      "Something like `data() { return { name: '...' }; }` between the opening brace and the closing of the options object.",
      "Insert:\n  data() {\n    return { name: 'Jordan' };\n  },",
    ],
    successCondition: (code) =>
      /data\s*\(\s*\)\s*\{/.test(code) &&
      code.includes("name") &&
      code.includes("return"),
    editableLineRanges: FULL,
    solutionCode: `<script>
const App = {
  data() {
    return {
      name: 'Jordan'
    };
  },
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;">
    <h2 style="margin:0 0 8px;color:#f0f0f5;">Hi, {{ name }}!</h2>
    <p style="margin:0;color:#6b6b80;">Thanks for learning Vue.</p>
  </div>
</template>`,
  },
  {
    id: "blank-02",
    type: "fill-blank",
    title: "Compute the Total",
    description:
      "`prices` is in `data`, but the total is missing. Add a `computed` property named `total`.",
    acceptanceCriteria: [
      "A `computed` option defines `total`.",
      "`total` derives from the `prices` array (sum or equivalent).",
      "The template shows `{{ total }}` where required.",
    ],
    victoryCutscene:
      "Numbers add up the way you promised. The ledger smiles. You are not guessing anymore. You are summing.",
    designAnalogy:
      "Subtotal fields that follow line items: that’s computed territory.",
    starterCode: `<script>
const App = {
  data() {
    return {
      prices: [12, 8, 15]
    };
  },
  // ← your code goes here (add computed.total summing prices)
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;color:#f0f0f5;">
    <p style="margin:0;">Total: $ {{ total }}</p>
  </div>
</template>`,
    hints: [
      "Computed properties live next to data and methods on the component options object.",
      "You can reduce the `prices` array to sum values.",
      "Add `computed: { total() { return this.prices.reduce((s,n)=>s+n,0); } },`",
    ],
    successCondition: (code) =>
      code.includes("computed") && code.includes("total"),
    editableLineRanges: FULL,
    solutionCode: `<script>
const App = {
  data() {
    return {
      prices: [12, 8, 15]
    };
  },
  computed: {
    total() {
      return this.prices.reduce((sum, n) => sum + n, 0);
    }
  },
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;color:#f0f0f5;">
    <p style="margin:0;">Total: $ {{ total }}</p>
  </div>
</template>`,
  },
  {
    id: "spec-01",
    type: "build-spec",
    title: "Toggle with Labels",
    description:
      "Build a toggle that shows “On” or “Off” next to it and flips state when clicked.",
    acceptanceCriteria: [
      "`data()` holds a boolean (e.g. `on`).",
      "Clicking toggles that boolean (`@click` / method).",
      "The UI shows On vs Off (or equivalent) based on state.",
    ],
    victoryCutscene:
      "On. Off. A breath between them. You gave the world a switch that obeys the hand.",
    designAnalogy:
      "Like a boolean component variant: click swaps between two labeled states.",
    specDescription: `Wireframe:
[  ]  Off    ← unchecked, label reads "Off"
(click)

[●]  On     ← checked styling, label reads "On"

Use a boolean in data() (e.g. \`on\`) and a button or clickable pill. Styles can be simple (border-radius pill, accent green when on).`,
    specChecklist: [
      "Has `data()` with a boolean (e.g. on)",
      "Clicking toggles the boolean",
      "Visible text shows On/Off (or similar) based on state",
    ],
    starterCode: `<script>
const App = {
  data() {
    return {
      on: false
    };
  },
  methods: {
    toggle() {
      this.on = !this.on;
    }
  },
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;display:flex;align-items:center;gap:12px;color:#f0f0f5;">
    <!-- build your toggle UI here -->
  </div>
</template>`,
    hints: [
      "Put a \`<button @click=\"toggle\">\` with \`:style\` based on \`on\`.",
      "Show \`{{ on ? 'On' : 'Off' }}\` next to the control.",
      "Give the pill a green background when \`on\` is true using conditional styles or classes.",
    ],
    successCondition: (code) =>
      /\bon\s*:\s*(false|true)/.test(code) &&
      (code.includes("v-if") || code.includes("?")) &&
      code.includes("@click") &&
      /On|Off/i.test(code),
    editableLineRanges: FULL,
    solutionCode: `<script>
const App = {
  data() {
    return { on: false };
  },
  methods: {
    toggle() {
      this.on = !this.on;
    }
  },
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;color:#f0f0f5;display:flex;align-items:center;gap:12px;">
    <button
      type="button"
      @click="toggle"
      :style="{
        padding: '10px 18px',
        borderRadius: '999px',
        border: '1px solid #444',
        background: on ? '#3a7d44' : '#2a2a38',
        color: '#f0f0f5',
        cursor: 'pointer'
      }"
    >
      {{ on ? 'On' : 'Off' }}
    </button>
    <span>{{ on ? 'On' : 'Off' }}</span>
  </div>
</template>`,
  },
  {
    id: "spec-02",
    type: "build-spec",
    title: "Star Rating Row",
    description:
      "Create a 1-5 star rating: five clickable stars; clicking star N sets rating to N.",
    acceptanceCriteria: [
      "Five stars (or five controls) appear in a row (`v-for` is typical).",
      "Clicking star N sets `rating` to N.",
      "Filled vs empty reflects `rating` (e.g. ★ vs ☆).",
    ],
    victoryCutscene:
      "Five small suns. You chose how bright the night gets. The map remembers your rating.",
    designAnalogy:
      "Like five variant states in a single control: each star is a selectable step.",
    specDescription: `Wireframe:
☆ ☆ ☆ ☆ ☆   (default)
Click 3rd star →
★ ★ ★ ☆ ☆

Use \`rating\` in data (1-5) and \`v-for\` over \`[1,2,3,4,5]\` with click handlers.`,
    specChecklist: [
      "Shows five stars in a row",
      "Clicking a star sets `rating` appropriately",
      "Filled vs empty reflects `rating` (unicode ★/☆ or styled spans is fine)",
    ],
    starterCode: `<script>
const App = {
  data() {
    return {
      rating: 0,
      stars: [1, 2, 3, 4, 5]
    };
  },
  methods: {
    setRating(n) {
      this.rating = n;
    }
  },
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;color:#f5a623;font-size:22px;">
    <!-- render stars with v-for; @click on each star -->
  </div>
</template>`,
    hints: [
      "Loop `stars` with `v-for` and `:key`.",
      "Compare `star <= rating` to pick ★ vs ☆.",
      "Use `@click=\"setRating(star)\"` on each item.",
    ],
    successCondition: (code) =>
      code.includes("v-for") &&
      code.includes("rating") &&
      code.includes("@click") &&
      (code.includes("★") || code.includes("☆") || code.includes("setRating")),
    editableLineRanges: FULL,
    solutionCode: `<script>
const App = {
  data() {
    return {
      rating: 0,
      stars: [1, 2, 3, 4, 5]
    };
  },
  methods: {
    setRating(n) {
      this.rating = n;
    }
  },
};
</script>
<template>
  <div style="padding:24px;font-family:system-ui,sans-serif;color:#f5a623;font-size:22px;display:flex;gap:6px;">
    <span
      v-for="star in stars"
      :key="star"
      @click="setRating(star)"
      style="cursor:pointer;user-select:none;"
    >{{ star <= rating ? '★' : '☆' }}</span>
  </div>
</template>`,
  },
];

export const challengeIds = challenges.map((c) => c.id);

export function getChallengeById(id: string): Challenge | undefined {
  return challenges.find((c) => c.id === id);
}
