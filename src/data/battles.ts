import type { LineRange } from "./lessons";

export type BattleTask = { label: string; test: (code: string) => boolean };

export type BattleDef = {
  id: string;
  type: "miniboss" | "boss";
  name: string;
  narrative: string;
  timeLimit: number;
  starterCode: string;
  tasks: BattleTask[];
  successCondition: (code: string) => boolean;
  elderHintCost: number;
  maxElderCalls: number;
  journalOnSuccess: string;
  retreatNarrative: string;
  victoryNarrative: string;
  editableLineRanges: LineRange[];
  districtKey: string;
  /** Passing code for dev-only instant complete */
  solutionCode: string;
};

export const battles: BattleDef[] = [
  {
    id: "miniboss-01",
    type: "miniboss",
    name: "The Frozen Gate",
    narrative:
      "The gate to the Market refuses to open. Its inscription is wrong: rules carved as a plain object instead of a living covenant. The merchants are leaving. You have five minutes.",
    timeLimit: 300,
    districtKey: "market",
    starterCode: `const App = {
  data: {
    gateOpen: false,
    lanternColor: '#42B883'
  },
  methods: {
    knock() {
      this.gateOpen = true;
    }
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;text-align:center;">
      <p style="color:#e8e8f0;margin-bottom:12px;">The Market Gate</p>
      <button
        type="button"
        @click="knock"
        style="padding:12px 20px;border-radius:8px;border:none;cursor:pointer;background:#444;color:#e8e8f0;font-weight:600;"
      >
        Knock
      </button>
      <p v-if="gateOpen" style="margin-top:16px;color:#42B883;">The gate yields.</p>
    </div>
  \`
};`,
    tasks: [
      {
        label: "Replace mistaken data object with data() { return { ... } }",
        test: (c) =>
          /data\s*\(\s*\)\s*\s*\{/.test(c) &&
          !/^\s*data\s*:\s*\{/m.test(c),
      },
      {
        label: "Keep lanternColor bound to the button (dynamic :style)",
        test: (c) =>
          c.includes("lanternColor") &&
          (c.includes(":style") || c.includes("v-bind:style")),
      },
    ],
    successCondition: (code) =>
      /data\s*\(\s*\)\s*\{/.test(code) &&
      !/data\s*:\s*\{/.test(code) &&
      code.includes("lanternColor") &&
      (code.includes(":style") || code.includes("v-bind:style")) &&
      code.includes("gateOpen"),
    elderHintCost: 30,
    maxElderCalls: 3,
    journalOnSuccess:
      "You fixed the Market gate alone. The merchants stayed, and the city drew breath again.",
    retreatNarrative:
      "The fog swallows the merchants' carts. The gate stays cold, but stone remembers those who return.",
    victoryNarrative:
      "The gate shudders. Then, slowly, it opens.\n\nLantern light spills across the stones.",
    editableLineRanges: [{ startLine: 1, endLine: 40 }],
    solutionCode: `const App = {
  data() {
    return {
      gateOpen: false,
      lanternColor: '#42B883'
    };
  },
  methods: {
    knock() {
      this.gateOpen = true;
    }
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;text-align:center;">
      <p style="color:#e8e8f0;margin-bottom:12px;">The Market Gate</p>
      <button
        type="button"
        @click="knock"
        :style="{ background: lanternColor, color: '#0f0f14', padding: '12px 20px', borderRadius: '8px', border: 'none', cursor: 'pointer', fontWeight: 600 }"
      >
        Knock
      </button>
      <p v-if="gateOpen" style="margin-top:16px;color:#42B883;">The gate yields.</p>
    </div>
  \`
};`,
  },
  {
    id: "miniboss-02",
    type: "miniboss",
    name: "The Broken Clock Tower",
    narrative:
      "The clock was left half-built. The city has no true hours, only hunger for rhythm. You have six minutes to finish the mechanism.",
    timeLimit: 360,
    districtKey: "clocktower",
    starterCode: `const App = {
  data() {
    return {
      hours: [9, 12, 15, 18],
      label: 'Vuetopia Standard Time'
    };
  },
  // ← Finish computed: totalHours should sum the hours array
  computed: {
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;color:#e8e8f0;">
      <p>{{ label }}</p>
      <p style="margin-top:8px;font-size:24px;color:#42B883;">Sum of hours: {{ totalHours }}</p>
    </div>
  \`
};`,
    tasks: [
      {
        label: "Declare totalHours in computed",
        test: (c) => c.includes("totalHours") && c.includes("computed"),
      },
      {
        label: "Sum the hours array with reduce or loop",
        test: (c) =>
          c.includes("totalHours") &&
          (c.includes("reduce") || c.includes("this.hours")),
      },
    ],
    successCondition: (code) =>
      code.includes("totalHours") &&
      code.includes("computed") &&
      code.includes("hours") &&
      (code.includes("reduce") || code.includes("+")),
    elderHintCost: 30,
    maxElderCalls: 3,
    journalOnSuccess:
      "You wound the Clock Tower. For the first time in years, the city knew the hour.",
    retreatNarrative:
      "The gears still. Time waits, patient as stone.",
    victoryNarrative:
      "Gears catch.\n\nA single chime rings out across the roofs.",
    editableLineRanges: [{ startLine: 1, endLine: 35 }],
    solutionCode: `const App = {
  data() {
    return {
      hours: [9, 12, 15, 18],
      label: 'Vuetopia Standard Time'
    };
  },
  computed: {
    totalHours() {
      return this.hours.reduce((sum, h) => sum + h, 0);
    }
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;color:#e8e8f0;">
      <p>{{ label }}</p>
      <p style="margin-top:8px;font-size:24px;color:#42B883;">Sum of hours: {{ totalHours }}</p>
    </div>
  \`
};`,
  },
  {
    id: "boss-01",
    type: "boss",
    name: "The Architect's Trial",
    narrative:
      "The First Architect left one blueprint: a command center with tabs, a living counter, and a channel for words. Build it all. Fifteen minutes.",
    timeLimit: 900,
    districtKey: "architect",
    starterCode: `const App = {
  data() {
    return {
      tab: 'home',
      count: 0,
      note: ''
    };
  },
  methods: {
    inc() { this.count++; },
    setTab(t) { this.tab = t; }
  },
  computed: {
    charCount() {
      return this.note.length;
    }
  },
  template: \`
    <div style="padding:16px;font-family:system-ui,sans-serif;max-width:420px;color:#e8e8f0;">
      <p style="margin-bottom:12px;">Architect's spec: two tabs (Home / Work), a counter on Home, a v-model field on Work with live length.</p>
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <button type="button" @click="setTab('home')">Home</button>
        <button type="button" @click="setTab('work')">Work</button>
      </div>
      <div v-if="tab === 'home'" style="padding:12px;border:1px solid #2a2a38;border-radius:8px;">
        <button type="button" @click="inc">Count {{ count }}</button>
      </div>
      <div v-if="tab === 'work'" style="padding:12px;border:1px solid #2a2a38;border-radius:8px;">
        <input placeholder="Log" />
        <p>{{ charCount }} chars</p>
      </div>
    </div>
  \`
};`,
    tasks: [
      { label: "Tabs switch content", test: (c) => c.includes("v-if") && c.includes("tab") },
      { label: "Counter increments", test: (c) => c.includes("count") && c.includes("inc") },
      { label: "Input bound with v-model", test: (c) => c.includes("v-model") && c.includes("note") },
      { label: "Dynamic tab styling", test: (c) => c.includes("tabStyle") || c.includes("computed") },
    ],
    successCondition: (code) =>
      code.includes("v-if") &&
      code.includes("v-model") &&
      code.includes("methods") &&
      code.includes("computed") &&
      code.includes("count") &&
      code.includes("note"),
    elderHintCost: 30,
    maxElderCalls: 3,
    journalOnSuccess:
      "You passed the Architect's Trial. The city finally had a heart you could name.",
    retreatNarrative:
      "The blueprint flickers: not yet. The Architect waits.",
    victoryNarrative:
      "Light floods every district. Vuetopia stands complete.\n\nYou were always the difference.",
    editableLineRanges: [{ startLine: 1, endLine: 120 }],
    solutionCode: `const App = {
  data() {
    return {
      tab: 'home',
      count: 0,
      note: ''
    };
  },
  methods: {
    inc() { this.count++; },
    setTab(t) { this.tab = t; }
  },
  computed: {
    charCount() {
      return this.note.length;
    },
    tabStyle() {
      return (t) => ({
        fontWeight: this.tab === t ? 700 : 400,
        borderBottom: this.tab === t ? '2px solid #42B883' : '2px solid transparent',
        padding: '4px 8px',
        background: 'transparent',
        color: '#e8e8f0',
        cursor: 'pointer'
      });
    }
  },
  template: \`
    <div style="padding:16px;font-family:system-ui,sans-serif;max-width:420px;color:#e8e8f0;">
      <p style="margin-bottom:12px;">Architect's spec: two tabs (Home / Work), a counter on Home, a v-model field on Work with live length.</p>
      <div style="display:flex;gap:8px;margin-bottom:12px;">
        <button type="button" @click="setTab('home')" :style="tabStyle('home')">Home</button>
        <button type="button" @click="setTab('work')" :style="tabStyle('work')">Work</button>
      </div>
      <div v-if="tab === 'home'" style="padding:12px;border:1px solid #2a2a38;border-radius:8px;">
        <button type="button" @click="inc">Count {{ count }}</button>
      </div>
      <div v-if="tab === 'work'" style="padding:12px;border:1px solid #2a2a38;border-radius:8px;">
        <input v-model="note" placeholder="Log" />
        <p>{{ charCount }} chars</p>
      </div>
    </div>
  \`
};`,
  },
];

export function getBattleById(id: string): BattleDef | undefined {
  return battles.find((b) => b.id === id);
}
