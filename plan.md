# Software Requirements Document
## Love Vue - Interactive Vue.js Learning App for UI/UX Designers
**Version:** 1.0  
**Stack:** Next.js, Framer, LLM-assisted (Anthropic API)  
**Target User:** UI/UX designers transitioning into development, specifically learning Vue 3 Options API

---

## 1. Project Overview

VueBridge is a single-page web application that teaches Vue.js Options API to UI/UX designers by mapping existing design knowledge (Figma, prototyping, component thinking) to Vue concepts. It is structured in three progressive layers: a conceptual bridge, an interactive lab, and a challenge mode. A persistent AI tutor runs across all layers and responds exclusively using design analogies.

The app is **not** a generic coding tutorial. Every example, analogy, and challenge is grounded in real UI components a designer would encounter on the job.

---

## 2. Tech Stack

| Layer | Technology |
|---|---|
| Framework | React (with Framer for animations/transitions) |
| Styling | Tailwind CSS |
| Code Editor | Monaco Editor (embedded) |
| Vue Preview Renderer | iframe sandbox with Vue 3 CDN |
| AI Tutor | Anthropic API (`claude-sonnet-4-20250514`) |
| State Management | React Context or Zustand |
| Routing | React Router v6 |

---

## 3. Application Architecture

```
/src
  /pages
    Landing.jsx          ← Entry point, navigation to all layers
    Bridge.jsx           ← Layer 1: Figma ↔ Vue analogy page
    /lab
      LabShell.jsx       ← Layer 2 wrapper with sidebar + progress
      LessonRoom.jsx     ← Individual lesson component
    /dojo
      DojoShell.jsx      ← Layer 3 wrapper
      ChallengeRoom.jsx  ← Individual challenge component
  /components
    AiTutor.jsx          ← Persistent sidebar chat
    CodeEditor.jsx       ← Monaco Editor wrapper
    VuePreview.jsx       ← iframe renderer
    ProgressBar.jsx
    ConceptCard.jsx
    AnalogySwitcher.jsx
  /data
    lessons.js           ← All lesson content, code templates, constraints
    challenges.js        ← All challenge definitions
    analogies.js         ← Figma ↔ Vue mapping data
  /hooks
    useAiTutor.js
    useVuePreview.js
    useLessonProgress.js
  /utils
    sandboxBuilder.js    ← Builds iframe HTML with Vue CDN
    progressStorage.js   ← localStorage progress tracking
```

---

## 4. Layer 1 - The Bridge

### 4.1 Purpose
Destroy intimidation. This page has zero code editors. Its only job is to make her realize she already understands the concepts, just under different names.

### 4.2 Layout
- Full-width page, scroll-based
- Two-column layout: **Figma World** (left) | **Vue World** (right)
- Each row is a concept pair with a visual connector animation (Framer)

### 4.3 Interaction
- **Hover a Figma concept** → the matching Vue concept highlights and animates in
- **Click a pair** → expands to show a real micro-example (no editor, just rendered output + code side-by-side, read-only)
- A "Start Learning →" CTA at the bottom takes her to The Lab

### 4.4 Analogy Data (stored in `/data/analogies.js`)

| Figma Concept | Vue Equivalent | One-Line Explanation |
|---|---|---|
| Component / Symbol | `.vue` Single File Component | A reusable, self-contained piece of UI |
| Layer properties panel | `data()` | The values that define what a component looks like right now |
| Prototype interaction trigger | `methods` + `v-on` | What happens when a user does something |
| Auto-layout / smart constraints | `computed` | Values that recalculate automatically when something changes |
| Variants | `props` | Parameters passed in to change how a component looks or behaves |
| Component → Parent communication | `$emit` | Telling the parent component that something happened |
| Conditional visibility (hide layer) | `v-if` / `v-show` | Show or hide elements based on a condition |
| Repeat grid | `v-for` | Render the same element multiple times from a list |
| Text / input field binding | `v-model` | Keep a form input and a data value in sync automatically |
| Fill / color style linked to token | `v-bind` / `:` | Attach a dynamic data value to any HTML attribute |

---

## 5. Layer 2 - The Lab

### 5.1 Purpose
The core learning experience. Each lesson is an isolated, guided playground focused on exactly one Vue concept. Every example is a real UI component.

### 5.2 Layout
- **Left panel (40%):** Rendered Vue component output (live preview via iframe)
- **Right panel (60%):** Monaco code editor, with locked/unlocked sections
- **Bottom drawer:** "What changed and why" explanation panel, updates as user edits
- **Right sidebar:** AI Tutor (collapsible)
- **Top bar:** Lesson title, progress dots, prev/next navigation

### 5.3 Lesson Constraint System
Each lesson defines which parts of the Options API the user can edit. Everything else is locked (read-only in Monaco, visually dimmed).

**Constraint levels:**
- `locked` - grayed out, not editable
- `editable` - fully editable, highlighted with a subtle border
- `scaffolded` - has placeholder comments like `// ← write your data here`

### 5.4 Live "What Changed and Why" Panel
- Watches Monaco editor for changes (debounced 600ms)
- On change, calls the Anthropic API with the diff and current lesson context
- Displays a short, plain-English explanation of what the user just changed and why it works (or why it broke)
- Uses design analogies when possible
- Max 3 sentences. Never uses jargon without first defining it.

### 5.5 Vue Preview Renderer
- Builds a full HTML string with Vue 3 CDN injected
- Renders in a sandboxed iframe (`sandbox="allow-scripts"`)
- Re-renders on debounced editor change
- Shows a clean error state (not a console dump) if the Vue code is invalid

```javascript
// sandboxBuilder.js - skeleton
export function buildSandbox(vueComponentCode) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <script src="https://unpkg.com/vue@3/dist/vue.global.js"><\/script>
      <style>
        body { margin: 0; padding: 16px; font-family: sans-serif; }
        /* base styles */
      </style>
    </head>
    <body>
      <div id="app"></div>
      <script>
        const { createApp } = Vue;
        ${vueComponentCode}
        createApp(App).mount('#app');
      <\/script>
    </body>
    </html>
  `;
}
```

### 5.6 Lesson Sequence & Content

Each lesson entry in `/data/lessons.js` has this shape:

```javascript
{
  id: "lesson-01-data",
  title: "Your Component's Properties",
  concept: "data()",
  designAnalogy: "Think of data() like the properties panel in Figma - it holds the current values of your component.",
  unlocked: ["data"],           // which Options API sections are editable
  starterCode: `...`,           // full .vue-style Options API component
  goalDescription: "Add a 'title' and 'isVisible' property to the data() object and see them appear in the template.",
  successCondition: (code) => code.includes("title") && code.includes("isVisible"),
  realWorldContext: "Every card, modal, or button you build will have data properties like this.",
}
```

#### Lesson List

**Lesson 01 - `data()`**
- Concept: Storing values in a component
- UI Component: A profile card (name, role, avatar placeholder)
- Task: Add `name` and `jobTitle` to `data()`, display them in the template
- Locked: `template`, `methods`, everything else
- Editable: `data()`

**Lesson 02 - `v-bind` (`:attr`)**
- Concept: Connecting data to HTML attributes
- UI Component: A button with dynamic color and label
- Task: Bind `buttonLabel` and `buttonColor` from data to the button's text and style
- Locked: `data()`, `methods`
- Editable: template `:` bindings only

**Lesson 03 - `methods` + `v-on` (`@click`)**
- Concept: Interactions and event handlers
- UI Component: A like button with a counter
- Task: Write a `toggleLike()` method and attach it to the button's click event
- Locked: `data()`, template structure
- Editable: `methods`, `@click` binding

**Lesson 04 - `v-model`**
- Concept: Two-way binding (the magic moment)
- UI Component: A live character counter input (like a tweet composer)
- Task: Bind an input to a `message` data property with `v-model`, display live character count
- Locked: template structure
- Editable: `v-model` on input, `data()`

**Lesson 05 - `computed`**
- Concept: Values that auto-update
- UI Component: A shopping cart subtotal
- Task: Write a `totalPrice` computed property that sums item prices from a `data()` array
- Locked: `data()`, template
- Editable: `computed`

**Lesson 06 - `v-if` / `v-show`**
- Concept: Conditional visibility
- UI Component: A notification banner that appears/disappears
- Task: Add `v-if` to show the banner only when `hasNotification` is true
- Locked: `data()`, `methods`
- Editable: template conditional directives

**Lesson 07 - `v-for`**
- Concept: Rendering lists
- UI Component: A nav menu from a dynamic array
- Task: Use `v-for` to render a list of `navItems` from data as `<li>` elements
- Locked: `data()` (pre-filled with nav items array)
- Editable: template `v-for` usage

**Lesson 08 - `props`**
- Concept: Component variants / parameters
- UI Component: A badge component (color, label, size as variants)
- Task: Define `color`, `label`, and `size` as props, use them in the template
- Locked: parent usage example
- Editable: `props` definition, template bindings

**Lesson 09 - `$emit`**
- Concept: Child-to-parent communication
- UI Component: A modal with a close button
- Task: Emit a `close` event from the modal when the button is clicked; parent listens with `@close`
- Locked: parent component code
- Editable: child `methods` emit call, `@close` listener in parent

---

## 6. Layer 3 - The Dojo

### 6.1 Purpose
Reinforcement through low-stakes, practical challenges. Three challenge types that mirror real job tasks.

### 6.2 Layout
- Same shell as The Lab but without the "What changed and why" panel
- **Timer** (optional, can be toggled off)
- **Hint system:** 3 hints per challenge, each hint costs a point
- **Result screen:** Shows correct solution after submission with a diff view

### 6.3 Challenge Type 1 - Spot the Bug
- Presents a broken UI component
- The code has exactly one intentional bug in the Options API
- User must identify and fix it
- On submit, runs `successCondition()` check and renders preview

**Example bugs:**
- `data` returned as object instead of function
- `v-for` missing `:key`
- `computed` property defined in `methods` instead
- `v-model` on a prop (mutating props directly)
- `$emit` called with wrong event name

#### Challenge Data Shape
```javascript
{
  id: "bug-01",
  type: "spot-the-bug",
  title: "The Counter Doesn't Count",
  description: "This counter button should increment on click, but it's not working. Find and fix the bug.",
  brokenCode: `...`,
  successCondition: (code) => { /* validates fix */ },
  bugExplanation: "data() must be a function that returns an object, not a plain object.",
  designAnalogy: "It's like trying to reuse a component in Figma that has its properties hardcoded instead of using variants."
}
```

### 6.4 Challenge Type 2 - Fill in the Blank
- A working component with one Options API section entirely removed
- Clearly marked with a comment: `// ← your code goes here`
- User writes the missing section from scratch
- Runs live preview + `successCondition` on submit

### 6.5 Challenge Type 3 - Build from Spec
- User is shown a wireframe/mockup image (static PNG) of a simple UI component
- They must produce the Vue Options API component that matches it
- No starter code (blank editor with basic template scaffold)
- Success is evaluated against a checklist of required elements (not pixel-perfect)

**Spec examples:**
- A toggle switch with on/off label
- A search input that filters a visible list
- A star rating component (1-5 stars, clickable)
- A tab switcher with 3 tabs and content panels

---

## 7. AI Tutor

### 7.1 Behavior Contract
The AI Tutor is present across all layers as a collapsible right sidebar. It is not a general-purpose assistant. Its behavior is constrained by a strict system prompt.

### 7.2 System Prompt (passed with every API call)

```
You are a patient coding tutor helping a UI/UX designer learn Vue 3 Options API.

Rules you must follow without exception:
1. Always explain Vue concepts using Figma or design analogies FIRST, then show the code.
2. Never explain more than what the current lesson covers. If asked about something outside the current lesson, say "We'll get to that - for now, focus on [current concept]."
3. In challenge mode, give hints only. Never give the answer directly. If they ask for the answer, give a stronger hint.
4. Keep responses short: 3-5 sentences max unless showing a code example.
5. If they're frustrated, acknowledge it briefly, then redirect to the simplest possible next step.
6. Never use jargon without a one-sentence plain-English definition immediately after.
7. Always relate the Vue concept back to something they already know how to do in design tools.

Current lesson context: {LESSON_TITLE} - teaching {CONCEPT}.
Current mode: {MODE} (bridge | lab | dojo)
```

### 7.3 API Call Shape

```javascript
const response = await fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1000,
    system: buildSystemPrompt(currentLesson, currentMode),
    messages: conversationHistory  // full history per session
  })
});
```

### 7.4 UI
- Collapsible panel on the right, 320px wide when open
- Chat bubble interface, user messages on right, tutor on left
- Tutor avatar: simple abstract icon (not a face)
- Input: single-line text field + send button
- "Clear chat" button at top
- Session history stored in component state (not persisted)

---

## 8. Progress System

### 8.1 Tracking
- Stored in `localStorage` under key `vuebridge_progress`
- Shape:
```javascript
{
  completedLessons: ["lesson-01-data", "lesson-02-vbind"],
  completedChallenges: ["bug-01", "blank-02"],
  hintsUsed: { "bug-01": 2 },
  currentLesson: "lesson-03-methods"
}
```

### 8.2 UI Indicators
- Progress dots on Lab top bar (filled = completed, current = pulsing, future = empty)
- Dojo challenge cards show completion badges
- Landing page shows overall % progress

---

## 9. Navigation & Routing

```
/                    ← Landing page with layer cards + progress overview
/bridge              ← Layer 1: Analogy page
/lab                 ← Redirects to current lesson
/lab/:lessonId       ← Individual lesson room
/dojo                ← Challenge selection grid
/dojo/:challengeId   ← Individual challenge room
```

---

## 10. Design System

### 10.1 Color Palette
| Token | Value | Usage |
|---|---|---|
| `--bg-primary` | `#0F0F14` | App background |
| `--bg-surface` | `#1A1A24` | Cards, panels |
| `--bg-editor` | `#12121A` | Monaco editor bg |
| `--accent-vue` | `#42B883` | Vue green, primary CTA |
| `--accent-figma` | `#A259FF` | Figma purple, analogy highlights |
| `--accent-warning` | `#F5A623` | Hints, warnings |
| `--text-primary` | `#F0F0F5` | Main text |
| `--text-muted` | `#6B6B80` | Secondary text, locked code |
| `--border` | `#2A2A38` | Dividers, panel borders |

### 10.2 Typography
- UI Font: `Inter` (sans-serif)
- Code Font: `JetBrains Mono` (monospace)
- Base size: 14px UI, 13px code

### 10.3 Monaco Editor Config
```javascript
{
  theme: "vs-dark",           // use custom theme matching app palette
  fontSize: 13,
  fontFamily: "JetBrains Mono",
  minimap: { enabled: false },
  lineNumbers: "on",
  scrollBeyondLastLine: false,
  wordWrap: "on",
  readOnly: false,            // toggled per section via decorations
}
```

Locked sections are rendered with a `.locked-region` decoration (dimmed + `not-allowed` cursor). Use Monaco's `deltaDecorations` API.

---

## 11. Error States

| Scenario | Behavior |
|---|---|
| Vue preview syntax error | Show friendly error card in preview pane: "Something's off in your code - check line X" |
| AI Tutor API failure | Show inline message: "Tutor is unavailable right now. Try again in a moment." - do not break the lesson |
| Invalid lesson ID in URL | Redirect to `/lab` |
| localStorage unavailable | Progress silently disabled, no error shown to user |

---

## 12. Framer Animation Guidelines

Use Framer Motion for:
- **Bridge page:** Connector line animations between analogy pairs on hover (draw-on effect)
- **Lab:** Smooth slide transition between lessons (horizontal slide, 300ms ease)
- **Dojo:** Card flip reveal on challenge completion
- **AI Tutor:** Chat message fade-in (opacity 0→1, translateY 8px→0, 200ms)
- **Preview pane:** Subtle fade on re-render to show update happened

Keep all animations under 400ms. No animations that block interaction.

---

## 13. Out of Scope (v1.0)

- User accounts / cloud sync (localStorage only)
- Mobile layout (desktop-first, min-width 1024px)
- Vue Composition API (`<script setup>`) - strictly Options API only
- TypeScript examples
- Vue Router or Pinia integration
- Unit test challenges
- Multi-language support

---

## 14. Success Criteria

The app is considered complete when:
1. All 9 Lab lessons are playable end-to-end with live preview
2. At least 6 Dojo challenges exist (2 per type)
3. The AI Tutor responds correctly with design analogies in all modes
4. Progress persists across page refresh
5. No challenge or lesson is blockable by a broken preview (graceful error handling throughout)