export type SectionStudy = {
  studyOverview: string;
  references: { label: string; href: string }[];
  hintCosts: [number, number, number];
  hints: [string, string, string];
};

const VUE = "https://vuejs.org/guide/introduction.html";
const COST: [number, number, number] = [2, 3, 5];

/** Sanctum + Lab (keyed by lesson id) */
export const LESSON_STUDY: Record<string, SectionStudy> = {
  "lesson-01-data": {
    studyOverview:
      "In the Options API, `data()` returns a fresh object per component instance so state does not leak between copies. The template reads reactive fields from that object.",
    references: [
      { label: "Vue: Reactivity fundamentals", href: "https://vuejs.org/guide/essentials/reactivity-fundamentals.html" },
      { label: "Vue: Options API — data", href: "https://vuejs.org/api/options-state.html#data" },
    ],
    hintCosts: COST,
    hints: [
      "Ask whether `data` is written as a plain object or as a function that returns an object.",
      "Each mounted component needs its own reactive state bag.",
      "Use `data() { return { ... } }` so Vue can create one object per instance.",
    ],
  },
  "lesson-02-vbind": {
    studyOverview:
      "`v-bind` (shorthand `:`) connects a JavaScript expression to an attribute or prop so updates flow from your data into the DOM.",
    references: [
      { label: "Vue: Class and style binding", href: "https://vuejs.org/guide/essentials/class-and-style.html" },
      { label: "Vue: Template syntax", href: "https://vuejs.org/guide/essentials/template-syntax.html" },
    ],
    hintCosts: COST,
    hints: [
      "Static `style=\"...\"` cannot read your data; you need a dynamic binding.",
      "Object form for `:style` lets you bind multiple CSS properties from data.",
      "Try `:style=\"{ background: buttonColor, ... }\"` on the button.",
    ],
  },
  "lesson-03-methods": {
    studyOverview:
      "Methods are functions on the component instance. Template events like `@click` call them by name; inside `methods`, use `this` to read and mutate reactive data.",
    references: [
      { label: "Vue: Event handling", href: "https://vuejs.org/guide/essentials/event-handling.html" },
      { label: "Vue: Options API — methods", href: "https://vuejs.org/api/options-state.html#methods" },
    ],
    hintCosts: COST,
    hints: [
      "The button needs a handler that runs when clicked.",
      "`@click` in the template expects a method name or inline expression.",
      "Declare `toggleLike` (or similar) under `methods` and wire `@click=\"toggleLike\"`.",
    ],
  },
  "lesson-04-vmodel": {
    studyOverview:
      "`v-model` creates two-way binding on inputs: the field shows the value and updates the data when the user types.",
    references: [
      { label: "Vue: Form input bindings", href: "https://vuejs.org/guide/essentials/forms.html" },
      { label: "Vue: v-model", href: "https://vuejs.org/api/built-in-directives.html#v-model" },
    ],
    hintCosts: COST,
    hints: [
      "Plain `value` on a textarea does not sync back to the data automatically.",
      "You need `v-model` on the control bound to the field you display below.",
      "Use `v-model=\"message\"` on the `<textarea>`.",
    ],
  },
  "lesson-05-computed": {
    studyOverview:
      "Computed properties derive values from reactive dependencies and cache until those dependencies change—ideal for sums, filters, and formatted strings.",
    references: [
      { label: "Vue: Computed properties", href: "https://vuejs.org/guide/essentials/computed.html" },
      { label: "Vue: Options API — computed", href: "https://vuejs.org/api/options-state.html#computed" },
    ],
    hintCosts: COST,
    hints: [
      "The template expects `totalPrice` but `computed` is empty.",
      "Sum `this.items` with `reduce` or a loop.",
      "Add `totalPrice() { return this.items.reduce((s, i) => s + i.price, 0); }` under `computed`.",
    ],
  },
  "lesson-06-vif": {
    studyOverview:
      "`v-if` / `v-else` control whether branches exist in the DOM. Use them when the two states are mutually exclusive.",
    references: [
      { label: "Vue: Conditional rendering", href: "https://vuejs.org/guide/essentials/conditional.html" },
      { label: "Vue: v-if vs v-show", href: "https://vuejs.org/guide/essentials/conditional.html#v-if-vs-v-show" },
    ],
    hintCosts: COST,
    hints: [
      "You need a branch for when the banner is visible and one when it is not.",
      "Pair `v-if` with `v-else` on a sibling element.",
      "Use hasNotification in v-if for the banner and add v-else for the calm line.",
    ],
  },
  "lesson-07-vfor": {
    studyOverview:
      "`v-for` renders a list from an array or object. Always provide a stable `:key` when lists can reorder.",
    references: [
      { label: "Vue: List rendering", href: "https://vuejs.org/guide/essentials/list.html" },
      { label: "Vue: v-for key", href: "https://vuejs.org/guide/essentials/list.html#maintaining-state-with-key" },
    ],
    hintCosts: COST,
    hints: [
      "Replace the repeated static `<li>` items with one loop over `navItems`.",
      "Use `v-for` with an alias and optional index.",
      "Example: `<li v-for=\"(item, index) in navItems\" :key=\"index\">`.",
    ],
  },
  "lesson-08-props": {
    studyOverview:
      "Props are inputs to a child component. Declare them in `props` and use them in the template like data fields.",
    references: [
      { label: "Vue: Props", href: "https://vuejs.org/guide/components/props.html" },
      { label: "Vue: Options API — props", href: "https://vuejs.org/api/options-state.html#props" },
    ],
    hintCosts: COST,
    hints: [
      "The `Badge` component uses `label` and `color` in the template but they must be declared.",
      "Add a `props` object with types or simple defaults.",
      "Declare `label`, `color`, and `size` as props and use them in `badgeStyle` / template.",
    ],
  },
  "lesson-09-emit": {
    studyOverview:
      "Children notify parents with `$emit('eventName', payload)`. The parent listens with `@eventName` on the child tag.",
    references: [
      { label: "Vue: Component events", href: "https://vuejs.org/guide/components/events.html" },
      { label: "Vue: emit() API", href: "https://vuejs.org/api/component-instance.html#emit" },
    ],
    hintCosts: COST,
    hints: [
      "Closing the modal should change state in the parent, not only inside the child.",
      "From `Modal`, call `this.$emit('close')` when the user dismisses.",
      "On `<Modal>`, listen with `@close=\"open = false\"` (or similar).",
    ],
  },
};

/** Dojo challenges (keyed by challenge id) — hint text comes from challenge.hints; we add study + refs + costs */
export const CHALLENGE_STUDY: Record<
  string,
  Omit<SectionStudy, "hints">
> = {
  "bug-01": {
    studyOverview:
      "In components, `data` must be a function so every instance gets its own reactive state. A plain object is shared across instances.",
    references: [
      { label: "Vue: Reactivity fundamentals", href: "https://vuejs.org/guide/essentials/reactivity-fundamentals.html" },
      { label: VUE, href: VUE },
    ],
    hintCosts: COST,
  },
  "bug-02": {
    studyOverview:
      "`v-for` needs `:key` to help Vue track identity when lists change order. Without keys, updates can be inconsistent.",
    references: [
      { label: "Vue: List rendering", href: "https://vuejs.org/guide/essentials/list.html" },
      { label: "Vue: v-for key", href: "https://vuejs.org/guide/essentials/list.html#maintaining-state-with-key" },
    ],
    hintCosts: COST,
  },
  "blank-01": {
    studyOverview:
      "Interpolation `{{ }}` prints text. `v-html` renders raw HTML string—use only with trusted content.",
    references: [
      { label: "Vue: Template syntax", href: "https://vuejs.org/guide/essentials/template-syntax.html" },
      { label: "Vue: v-html", href: "https://vuejs.org/api/built-in-directives.html#v-html" },
    ],
    hintCosts: COST,
  },
  "blank-02": {
    studyOverview:
      "Dynamic attributes use `v-bind` (`:`). Bind `href`, `src`, `class`, `style`, and more with expressions.",
    references: [
      { label: "Vue: Attribute bindings", href: "https://vuejs.org/guide/essentials/template-syntax.html#attribute-bindings" },
      { label: "Vue: v-bind", href: "https://vuejs.org/api/built-in-directives.html#v-bind" },
    ],
    hintCosts: COST,
  },
  "spec-01": {
    studyOverview:
      "In SFCs, `<script>` defines the component; `<template>` is the markup. Match the wireframe with semantic structure and styles.",
    references: [
      { label: "Vue: SFC", href: "https://vuejs.org/guide/scaling-up/sfc.html" },
      { label: "Vue: Template syntax", href: "https://vuejs.org/guide/essentials/template-syntax.html" },
    ],
    hintCosts: COST,
  },
  "spec-02": {
    studyOverview:
      "Computed values derive from reactive data; `methods` handle events. Keep the spec checklist in mind as you wire the template.",
    references: [
      { label: "Vue: Computed", href: "https://vuejs.org/guide/essentials/computed.html" },
      { label: "Vue: Methods", href: "https://vuejs.org/api/options-state.html#methods" },
    ],
    hintCosts: COST,
  },
};

export function getLessonStudy(lessonId: string): SectionStudy {
  const s = LESSON_STUDY[lessonId];
  if (!s) {
    return {
      studyOverview: "Read the goal and the design analogy in the lesson. Use the official Vue docs for syntax details.",
      references: [{ label: "Vue documentation", href: VUE }],
      hintCosts: COST,
      hints: [
        "Re-read the goal and the guided lines in the editor.",
        "Check the Vue guide section for this lesson’s concept.",
        "Compare your code to the starter shape and adjust one change at a time.",
      ],
    };
  }
  return s;
}

export function getChallengeStudy(
  challengeId: string,
  hints: [string, string, string],
): SectionStudy {
  const c = CHALLENGE_STUDY[challengeId];
  if (!c) {
    return {
      studyOverview:
        "Read the challenge description and spec. Use the Vue docs for API details.",
      references: [{ label: "Vue documentation", href: VUE }],
      hintCosts: COST,
      hints,
    };
  }
  return { ...c, hints };
}
