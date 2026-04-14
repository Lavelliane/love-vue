export type LineRange = { startLine: number; endLine: number };

export type Lesson = {
  id: string;
  title: string;
  concept: string;
  designAnalogy: string;
  unlocked: string[];
  /** 1-based inclusive lines the learner may edit */
  editableLineRanges: LineRange[];
  starterCode: string;
  /** Passing code for dev-only “complete” in sanctum when `starterCode` does not satisfy checks. */
  solutionCode?: string;
  goalDescription: string;
  /** Bullets aligned with the automated success check. */
  acceptanceCriteria: string[];
  successCondition: (code: string) => boolean;
  realWorldContext: string;
};

export const lessons: Lesson[] = [
  {
    id: "lesson-01-data",
    title: "Your Component's Properties",
    concept: "data()",
    designAnalogy:
      "Think of data() like the properties panel in Figma: it holds the current values of your component.",
    unlocked: ["data"],
    editableLineRanges: [{ startLine: 4, endLine: 7 }],
    starterCode: `const App = {
  data() {
    return {
      // Add name and jobTitle (string properties) here
    };
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;background:#1a1a24;border-radius:12px;max-width:340px;border:1px solid #2a2a38">
      <p style="margin:0 0 6px;color:#f0f0f5;font-size:18px;font-weight:600">{{ name }}</p>
      <p style="margin:0;color:#6b6b80">{{ jobTitle }}</p>
    </div>
  \`
};`,
    solutionCode: `const App = {
  data() {
    return {
      name: 'Alex Rivera',
      jobTitle: 'Product Designer'
    };
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;background:#1a1a24;border-radius:12px;max-width:340px;border:1px solid #2a2a38">
      <p style="margin:0 0 6px;color:#f0f0f5;font-size:18px;font-weight:600">{{ name }}</p>
      <p style="margin:0;color:#6b6b80">{{ jobTitle }}</p>
    </div>
  \`
};`,
    goalDescription:
      "Add or change `name` and `jobTitle` in `data()` and see them in the card.",
    acceptanceCriteria: [
      "`data()` is a function returning an object.",
      "That object defines `name` and `jobTitle`.",
      "The card template renders both values.",
    ],
    successCondition: (code) =>
      /name\s*:/.test(code) &&
      /jobTitle\s*:/.test(code) &&
      code.includes("data()"),
    realWorldContext:
      "Every card, modal, or button you build will have data properties like this.",
  },
  {
    id: "lesson-02-vbind",
    title: "Bind Style to Data",
    concept: "v-bind / :",
    designAnalogy:
      "Binding is like linking a layer’s fill to a design token: the UI updates when the value changes.",
    unlocked: ["template bindings"],
    editableLineRanges: [
      { startLine: 4, endLine: 7 },
      { startLine: 11, endLine: 18 },
    ],
    starterCode: `const App = {
  data() {
    return {
      // Add buttonLabel and buttonColor here
    };
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;">
      <button
        type="button"
        style="background:#2a2a38;color:#f0f0f5;border:none;padding:10px 18px;border-radius:8px;font-weight:600;cursor:pointer"
      >
        (bind label from data)
      </button>
    </div>
  \`
};`,
    solutionCode: `const App = {
  data() {
    return {
      buttonLabel: 'Save changes',
      buttonColor: '#42B883'
    };
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;">
      <button
        type="button"
        :style="{ background: buttonColor, color: '#0F0F14', border: 'none', padding: '10px 18px', borderRadius: '8px', fontWeight: 600, cursor: 'pointer' }"
      >
        {{ buttonLabel }}
      </button>
    </div>
  \`
};`,
    goalDescription:
      "Keep `buttonLabel` and `buttonColor` in `data()` and bind them to the button text and background.",
    acceptanceCriteria: [
      "`buttonLabel` and `buttonColor` live in `data()`.",
      "The button label is bound (e.g. `{{ buttonLabel }}`).",
      "The button background uses `buttonColor` (e.g. via `:style`).",
    ],
    successCondition: (code) =>
      code.includes(":style") && code.includes("buttonColor") && code.includes("buttonLabel"),
    realWorldContext:
      "Buttons and badges often pull colors and labels from design tokens mapped to data.",
  },
  {
    id: "lesson-03-methods",
    title: "Clicks and Handlers",
    concept: "methods + v-on",
    designAnalogy:
      "A prototype hotspot triggers an interaction; methods are what runs when someone acts.",
    unlocked: ["methods", "@click"],
    editableLineRanges: [
      { startLine: 9, endLine: 16 },
      { startLine: 18, endLine: 22 },
    ],
    starterCode: `const App = {
  data() {
    return {
      likes: 0,
      liked: false
    };
  },
  methods: {
    toggleLike() {
      this.liked = !this.liked;
      this.likes += this.liked ? 1 : -1;
    }
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;display:flex;align-items:center;gap:12px;">
      <button type="button" style="padding:10px 16px;border-radius:999px;border:1px solid #2a2a38;background:#1a1a24;color:#f0f0f5;cursor:pointer;">
        {{ liked ? '♥ Liked' : '♡ Like' }}
      </button>
      <span style="color:#6b6b80">{{ likes }} likes</span>
    </div>
  \`
};`,
    solutionCode: `const App = {
  data() {
    return {
      likes: 0,
      liked: false
    };
  },
  methods: {
    toggleLike() {
      this.liked = !this.liked;
      this.likes += this.liked ? 1 : -1;
    }
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;display:flex;align-items:center;gap:12px;">
      <button type="button" @click="toggleLike" style="padding:10px 16px;border-radius:999px;border:1px solid #2a2a38;background:#1a1a24;color:#f0f0f5;cursor:pointer;">
        {{ liked ? '♥ Liked' : '♡ Like' }}
      </button>
      <span style="color:#6b6b80">{{ likes }} likes</span>
    </div>
  \`
};`,
    goalDescription:
      "Use `toggleLike` on the button’s click event and update `likes` / `liked` in methods.",
    acceptanceCriteria: [
      "A `methods` object defines `toggleLike`.",
      "The like button uses `@click` (or `v-on:click`) with `toggleLike`.",
      "`likes` and `liked` update when toggling.",
    ],
    successCondition: (code) =>
      code.includes("toggleLike") && code.includes("@click") && code.includes("methods"),
    realWorldContext:
      "Counters, toggles, and menus all hang off event handlers like this.",
  },
  {
    id: "lesson-04-vmodel",
    title: "Stay in Sync",
    concept: "v-model",
    designAnalogy:
      "It’s like binding a text field to a component property so the canvas and panel never disagree.",
    unlocked: ["v-model", "data"],
    editableLineRanges: [
      { startLine: 4, endLine: 6 },
      { startLine: 10, endLine: 10 },
    ],
    starterCode: `const App = {
  data() {
    return {
      message: ''
    };
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;max-width:400px;">
      <textarea rows="3" style="width:100%;padding:12px;border-radius:8px;border:1px solid #2a2a38;background:#12121a;color:#f0f0f5;resize:vertical;"></textarea>
      <p style="margin-top:12px;color:#6b6b80;font-size:13px;">{{ message.length }} characters</p>
    </div>
  \`
};`,
    solutionCode: `const App = {
  data() {
    return {
      message: 'Design is clarity.'
    };
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;max-width:400px;">
      <textarea v-model="message" rows="3" style="width:100%;padding:12px;border-radius:8px;border:1px solid #2a2a38;background:#12121a;color:#f0f0f5;resize:vertical;"></textarea>
      <p style="margin-top:12px;color:#6b6b80;font-size:13px;">{{ message.length }} characters</p>
    </div>
  \`
};`,
    goalDescription:
      "Bind the textarea with `v-model` to `message` and show a live character count.",
    acceptanceCriteria: [
      "The textarea uses `v-model=\"message\"` (or equivalent).",
      "`message` is defined in `data()`.",
      "The UI shows a live character count tied to `message`.",
    ],
    successCondition: (code) =>
      code.includes("v-model") && code.includes("message"),
    realWorldContext:
      "Composers, comment boxes, and search fields lean on two-way binding.",
  },
  {
    id: "lesson-05-computed",
    title: "Auto Totals",
    concept: "computed",
    designAnalogy:
      "Like a subtotal that updates when line items change: computed values stay correct automatically.",
    unlocked: ["computed"],
    editableLineRanges: [{ startLine: 10, endLine: 15 }],
    starterCode: `const App = {
  data() {
    return {
      items: [
        { name: 'Sticker pack', price: 12 },
        { name: 'Template', price: 24 }
      ]
    };
  },
  // Add computed: { totalPrice() { ... } } summing items[].price
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;max-width:360px;">
      <ul style="list-style:none;padding:0;margin:0 0 12px;">
        <li v-for="(item, idx) in items" :key="idx" style="display:flex;justify-content:space-between;color:#f0f0f5;padding:6px 0;border-bottom:1px solid #2a2a38;">
          <span>{{ item.name }}</span><span>$ {{ item.price }}</span>
        </li>
      </ul>
      <p style="margin:0;color:#42B883;font-weight:600;">Subtotal: $ {{ totalPrice }}</p>
    </div>
  \`
};`,
    solutionCode: `const App = {
  data() {
    return {
      items: [
        { name: 'Sticker pack', price: 12 },
        { name: 'Template', price: 24 }
      ]
    };
  },
  computed: {
    totalPrice() {
      return this.items.reduce((sum, i) => sum + i.price, 0);
    }
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;max-width:360px;">
      <ul style="list-style:none;padding:0;margin:0 0 12px;">
        <li v-for="(item, idx) in items" :key="idx" style="display:flex;justify-content:space-between;color:#f0f0f5;padding:6px 0;border-bottom:1px solid #2a2a38;">
          <span>{{ item.name }}</span><span>$ {{ item.price }}</span>
        </li>
      </ul>
      <p style="margin:0;color:#42B883;font-weight:600;">Subtotal: $ {{ totalPrice }}</p>
    </div>
  \`
};`,
    goalDescription:
      "Write a `totalPrice` computed that sums `items[].price`.",
    acceptanceCriteria: [
      "A `computed` section defines `totalPrice`.",
      "`totalPrice` sums `items` prices (e.g. with `reduce`).",
      "The template displays `totalPrice` for the subtotal.",
    ],
    successCondition: (code) =>
      code.includes("totalPrice") && code.includes("computed"),
    realWorldContext:
      "Carts, invoices, and dashboards lean on computed values for derived numbers.",
  },
  {
    id: "lesson-06-vif",
    title: "Show and Hide",
    concept: "v-if / v-show",
    designAnalogy:
      "Like layer visibility: toggle whether something exists in the layout or is tucked away.",
    unlocked: ["template"],
    editableLineRanges: [{ startLine: 13, endLine: 22 }],
    starterCode: `const App = {
  data() {
    return {
      hasNotification: true
    };
  },
  methods: {
    dismiss() {
      this.hasNotification = false;
    }
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;">
      <div v-if="hasNotification" style="padding:12px 16px;border-radius:8px;background:#2a2418;border:1px solid #f5a623;color:#f0f0f5;display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <span>You have 3 unread comments.</span>
        <button type="button" @click="dismiss" style="background:transparent;border:none;color:#f5a623;cursor:pointer;">Dismiss</button>
      </div>
    </div>
  \`
};`,
    solutionCode: `const App = {
  data() {
    return {
      hasNotification: true
    };
  },
  methods: {
    dismiss() {
      this.hasNotification = false;
    }
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;">
      <div v-if="hasNotification" style="padding:12px 16px;border-radius:8px;background:#2a2418;border:1px solid #f5a623;color:#f0f0f5;display:flex;justify-content:space-between;align-items:center;gap:12px;">
        <span>You have 3 unread comments.</span>
        <button type="button" @click="dismiss" style="background:transparent;border:none;color:#f5a623;cursor:pointer;">Dismiss</button>
      </div>
      <p v-else style="color:#6b6b80;margin-top:12px;">No notifications, nice and calm.</p>
    </div>
  \`
};`,
    goalDescription:
      "Use `v-if` so the banner shows only when `hasNotification` is true (add `v-else` for the calm state).",
    acceptanceCriteria: [
      "`v-if` controls the notification banner using `hasNotification`.",
      "A complementary branch (e.g. `v-else`) covers the calm / empty state.",
      "`dismiss` (or equivalent) sets `hasNotification` to false.",
    ],
    successCondition: (code) =>
      code.includes("v-if") &&
      code.includes("hasNotification") &&
      code.includes("v-else"),
    realWorldContext:
      "Banners, toasts, and empty states are everyday conditional visibility.",
  },
  {
    id: "lesson-07-vfor",
    title: "Repeat on Purpose",
    concept: "v-for",
    designAnalogy:
      "A repeat grid fed by data: same row pattern, many items.",
    unlocked: ["template"],
    editableLineRanges: [{ startLine: 13, endLine: 22 }],
    starterCode: `const App = {
  data() {
    return {
      navItems: [
        { label: 'Home', href: '#' },
        { label: 'Work', href: '#' },
        { label: 'About', href: '#' }
      ]
    };
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;">
      <nav>
        <ul style="list-style:none;display:flex;gap:20px;padding:0;margin:0;">
          <li><a href="#" style="color:#42B883;text-decoration:none;font-weight:500;">Home</a></li>
          <li><a href="#" style="color:#42B883;text-decoration:none;font-weight:500;">Work</a></li>
          <li><a href="#" style="color:#42B883;text-decoration:none;font-weight:500;">About</a></li>
        </ul>
      </nav>
    </div>
  \`
};`,
    solutionCode: `const App = {
  data() {
    return {
      navItems: [
        { label: 'Home', href: '#' },
        { label: 'Work', href: '#' },
        { label: 'About', href: '#' }
      ]
    };
  },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;">
      <nav>
        <ul style="list-style:none;display:flex;gap:20px;padding:0;margin:0;">
          <li v-for="(item, index) in navItems" :key="index">
            <a :href="item.href" style="color:#42B883;text-decoration:none;font-weight:500;">{{ item.label }}</a>
          </li>
        </ul>
      </nav>
    </div>
  \`
};`,
    goalDescription:
      "Use `v-for` to render each `navItems` entry as a list item with a link.",
    acceptanceCriteria: [
      "`v-for` iterates over `navItems`.",
      "Each row has a `:key` (stable identity).",
      "Each item shows `label` and uses `href` on the link.",
    ],
    successCondition: (code) =>
      code.includes("v-for") && code.includes("navItems") && code.includes(":key"),
    realWorldContext:
      "Navs, tables, and galleries are lists rendered from arrays.",
  },
  {
    id: "lesson-08-props",
    title: "Variants as Props",
    concept: "props",
    designAnalogy:
      "Props are like component variants in Figma: tweak parameters without remaking the symbol.",
    unlocked: ["props"],
    editableLineRanges: [
      { startLine: 2, endLine: 6 },
      { startLine: 27, endLine: 36 },
    ],
    starterCode: `const Badge = {
  props: {
    // Declare label, color, and size (e.g. type String, defaults)
  },
  template: \`
    <span :style="badgeStyle">{{ label }}</span>
  \`,
  computed: {
    badgeStyle() {
      const pad = this.size === 'sm' ? '4px 8px' : '6px 12px';
      const font = this.size === 'sm' ? '12px' : '13px';
      return {
        background: this.color,
        color: '#0f0f14',
        padding: pad,
        borderRadius: '6px',
        fontSize: font,
        fontWeight: 600,
        display: 'inline-block'
      };
    }
  }
};

const App = {
  components: { Badge },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;display:flex;gap:12px;flex-wrap:wrap;">
      <Badge label="Shipped" color="#42B883" size="md" />
      <Badge label="Beta" color="#A259FF" size="sm" />
      <Badge label="Attention" color="#F5A623" size="md" />
    </div>
  \`
};`,
    solutionCode: `const Badge = {
  props: {
    label: { type: String, default: 'New' },
    color: { type: String, default: '#42B883' },
    size: { type: String, default: 'md' }
  },
  template: \`
    <span :style="badgeStyle">{{ label }}</span>
  \`,
  computed: {
    badgeStyle() {
      const pad = this.size === 'sm' ? '4px 8px' : '6px 12px';
      const font = this.size === 'sm' ? '12px' : '13px';
      return {
        background: this.color,
        color: '#0f0f14',
        padding: pad,
        borderRadius: '6px',
        fontSize: font,
        fontWeight: 600,
        display: 'inline-block'
      };
    }
  }
};

const App = {
  components: { Badge },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;display:flex;gap:12px;flex-wrap:wrap;">
      <Badge label="Shipped" color="#42B883" size="md" />
      <Badge label="Beta" color="#A259FF" size="sm" />
      <Badge label="Attention" color="#F5A623" size="md" />
    </div>
  \`
};`,
    goalDescription:
      "Declare `label`, `color`, and `size` as props and use them in the badge template/styles.",
    acceptanceCriteria: [
      "`Badge` declares `label`, `color`, and `size` in `props`.",
      "The badge template uses `label` for visible text.",
      "Size and/or color influence rendered styles (e.g. via computed style).",
    ],
    successCondition: (code) =>
      code.includes("props") &&
      code.includes("Badge") &&
      code.includes("type: String"),
    realWorldContext:
      "Badges, tags, and pills are perfect props-first components.",
  },
  {
    id: "lesson-09-emit",
    title: "Tell the Parent",
    concept: "$emit",
    designAnalogy:
      "The child raises its hand; the parent decides what happens next. That’s an emit.",
    unlocked: ["emit"],
    editableLineRanges: [
      { startLine: 14, endLine: 18 },
      { startLine: 28, endLine: 33 },
    ],
    starterCode: `const Modal = {
  template: \`
    <div style="position:fixed;inset:0;background:rgba(15,15,20,0.8);display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,sans-serif;">
      <div style="background:#1a1a24;border:1px solid #2a2a38;border-radius:12px;padding:20px;max-width:420px;width:100%;color:#f0f0f5;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong>Save changes?</strong>
          <button type="button" @click="close" style="background:transparent;border:none;color:#6b6b80;cursor:pointer;">✕</button>
        </div>
        <p style="margin:0 0 16px;color:#6b6b80;">You can always undo from version history.</p>
        <button type="button" @click="close" style="background:#42B883;color:#0f0f14;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;">OK</button>
      </div>
    </div>
  \`,
  methods: {
    close() {
      // Notify parent with $emit('close')
    }
  }
};

const App = {
  data() {
    return { open: true };
  },
  components: { Modal },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;">
      <Modal v-if="open" @close="open = false" />
      <p v-if="!open" style="color:#6b6b80;">Modal closed; parent handled the event.</p>
    </div>
  \`
};`,
    solutionCode: `const Modal = {
  template: \`
    <div style="position:fixed;inset:0;background:rgba(15,15,20,0.8);display:flex;align-items:center;justify-content:center;padding:20px;font-family:system-ui,sans-serif;">
      <div style="background:#1a1a24;border:1px solid #2a2a38;border-radius:12px;padding:20px;max-width:420px;width:100%;color:#f0f0f5;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
          <strong>Save changes?</strong>
          <button type="button" @click="close" style="background:transparent;border:none;color:#6b6b80;cursor:pointer;">✕</button>
        </div>
        <p style="margin:0 0 16px;color:#6b6b80;">You can always undo from version history.</p>
        <button type="button" @click="close" style="background:#42B883;color:#0f0f14;border:none;padding:8px 14px;border-radius:8px;cursor:pointer;">OK</button>
      </div>
    </div>
  \`,
  methods: {
    close() {
      this.$emit('close');
    }
  }
};

const App = {
  data() {
    return { open: true };
  },
  components: { Modal },
  template: \`
    <div style="padding:20px;font-family:system-ui,sans-serif;">
      <Modal v-if="open" @close="open = false" />
      <p v-if="!open" style="color:#6b6b80;">Modal closed; parent handled the event.</p>
    </div>
  \`
};`,
    goalDescription:
      "Emit `close` from the modal when the user dismisses it; the parent listens with `@close`.",
    acceptanceCriteria: [
      "The child calls `$emit('close')` (or `\"close\"`) from a method.",
      "The parent template listens with `@close` on `Modal`.",
      "Closing updates parent state (e.g. `open` becomes false).",
    ],
    successCondition: (code) =>
      /\$emit\s*\(\s*['"]close['"]/.test(code) && code.includes("@close"),
    realWorldContext:
      "Modals, drawers, and nested forms rely on child-to-parent events.",
  },
];

export const lessonIds = lessons.map((l) => l.id);

export function getLessonById(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}
