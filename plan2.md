# Software Requirements Document - Revised
## VueTopia: A Visionary's Journey
### Text-Based Adventure RPG + Vue.js Learning App
**Version:** 2.0 (RPG Overhaul)
**Stack:** React, Framer, Gemini API
**Target User:** UI/UX designer learning Vue 3 Options API

---

## 1. Core Concept Shift

VueTopia is now a **text-based RPG** where the player (the Visionary) embarks on a quest to build a lost city. Every Vue concept is a spell, tool, or power she earns. The UI feels like a classic text adventure - dark background, typed narrative, choices - but with a live Vue preview pane that makes her code come alive as part of the world.

The experience alternates between:
- **Narrative moments** - text-based story, choices, NPC dialogue
- **Quest rooms** - guided coding lessons (the Lab, now called Sanctums)
- **Battle rooms** - timed coding challenges (Miniboss + Boss fights)

---

## 2. Visual Language

This is not a colorful gamified app. It should feel like a **dark fantasy terminal meets Figma's clean aesthetic.**

| Element | Style |
|---|---|
| Background | Near-black `#0D0D12` |
| Primary text | Soft white `#E8E8F0`, serif or monospace |
| Narrative text | Rendered with a typewriter effect (Framer) |
| Accent | Vue green `#42B883` for success, power-ups, city glow |
| Danger / Boss | Deep red `#C0392B` for battle UI |
| Miniboss | Amber `#E67E22` |
| Code editor | Dark panel, Monaco, same as v1 |
| Preview pane | Floats right, framed like a magic mirror or portal |
| Map | SVG city, fog of war over unbuilt districts |

Typography: `Crimson Pro` or `Lora` for narrative text. `JetBrains Mono` for code and UI labels. This contrast - old-world story font vs modern code font - reinforces the "two worlds" feeling.

---

## 3. Game Structure Overview

```
PROLOGUE
  └── Intro cinematic (typewriter)
  └── Name your Visionary
  └── City map appears (all fog)

ACT 1 - THE FOUNDATION (Lessons 1-3)
  └── Sanctum 1: data()
  └── Sanctum 2: v-bind
  └── [MINIBOSS 1] - The Frozen Gate
  └── Sanctum 3: methods + v-on

ACT 2 - THE LIVING CITY (Lessons 4-6)
  └── Sanctum 4: v-model
  └── Sanctum 5: computed
  └── [MINIBOSS 2] - The Broken Clock Tower
  └── Sanctum 6: v-if / v-show

ACT 3 - THE FULL CITY (Lessons 7-9)
  └── Sanctum 7: v-for
  └── Sanctum 8: props
  └── Sanctum 9: $emit
  └── [BOSS] - The Architect's Trial

EPILOGUE
  └── City fully revealed
  └── Journal complete
  └── End cinematic
```

---

## 4. Narrative System

### 4.1 Dialogue Engine
All narrative is driven by a simple **dialogue engine** - a queue of text nodes rendered one at a time with a typewriter effect.

```javascript
// Dialogue node shape
{
  id: "prologue-01",
  speaker: null,             // null = narrator, "ELDER" = NPC, "PLAYER" = her
  text: "The city was there before you arrived. You could feel it.",
  effect: "typewriter",      // typewriter | instant | fadeIn
  delay: 0,                  // ms before this node auto-advances (0 = wait for input)
  next: "prologue-02",
  choices: null              // null = linear, array = branching
}
```

### 4.2 Choice Nodes
Some narrative moments have 2-3 choices. Choices don't change the story outcome (linear story), but they change the NPC's response flavor and are logged in her Journal.

```javascript
{
  id: "gate-choice",
  speaker: "ELDER",
  text: "The gate is sealed. How do you want to approach this?",
  choices: [
    { label: "Study the inscriptions carefully", next: "gate-study", tone: "methodical" },
    { label: "Try touching the surface", next: "gate-touch", tone: "instinctive" },
    { label: "Ask the Elder for help", next: "gate-ask", tone: "collaborative" }
  ]
}
```

### 4.3 The Elder (Guide NPC)
The AI Tutor is now **The Elder** - an ancient architect who has been waiting for someone like her. Personality: warm, never condescending, dry wit, believes in her completely. The Elder appears:
- Between dialogue nodes as a small portrait (pixel-art or minimal illustration)
- In the help sidebar during Sanctums and Battles
- Never interrupts - always waits to be summoned with a "Call the Elder" button

The Elder's Gemini system prompt:

```
You are the Elder, an ancient architect and guide in a text-based RPG world called VueTopia.
Your student is a gifted UI/UX designer learning Vue 3 Options API for the first time.

Personality: Warm, wise, never condescending. Dry wit. You believe in her completely.
You speak in short sentences. Never lecture. Think Gandalf meets a senior Figma designer.

Rules:
1. Always explain Vue concepts using design/Figma analogies first.
2. In Sanctum (lesson) mode: guide with hints, not answers.
3. In Battle (challenge) mode: give only one short hint per summon. Make it count.
4. Never explain beyond the current concept being taught.
5. Keep responses to 3-4 sentences maximum.
6. When she succeeds, be genuinely warm but brief. One sentence.
7. Never say "Great job!" or "Awesome!" - find real words.
8. You know her name is {PLAYER_NAME}. Use it occasionally, not every message.

Current location: {CURRENT_LOCATION}
Current concept: {CURRENT_CONCEPT}
Mode: {MODE} (sanctum | miniboss | boss)
```

---

## 5. The Sanctums (Lessons Reframed)

Sanctums are the learning rooms. Entering a Sanctum is a narrative event.

### 5.1 Flow per Sanctum

```
1. TRAVEL SEQUENCE
   Typewriter narration describing the journey to this part of the city.
   1-3 dialogue nodes. Ends with the Sanctum door opening.

2. SANCTUM INTRO
   The Elder explains what power awaits inside.
   One design analogy. One sentence of encouragement.

3. CODING ROOM
   Split screen:
   - Left: Vue live preview (the "magic mirror")
   - Right: Monaco editor with locked/unlocked sections
   - Bottom: "The inscriptions say..." panel (What Changed and Why, via Gemini)
   - Top right: "Call the Elder" button

4. COMPLETION
   Success condition met → brief flash of Vue green
   Typewriter: one sentence about what just changed in the city
   City map updates: fog lifts from the new district, animation plays
   Journal entry auto-appended
```

### 5.2 Sanctum Narrative Framing

| Sanctum | Location in Vuetopia | What She's "Doing" Narratively |
|---|---|---|
| `data()` | The Foundation Stone | Carving the city's first properties into the bedrock |
| `v-bind` | The Signmaker's Quarter | Binding the city's names and colors to its living soul |
| `methods + v-on` | The Market Gates | Teaching the gates to respond when touched |
| `v-model` | The Post Office | Opening a channel - what flows in, flows out |
| `computed` | The Clock Tower | Building a clock that always knows the right time without being told |
| `v-if / v-show` | The Lantern District | Teaching the lanterns to know when to shine |
| `v-for` | The Neighborhood | Drawing one blueprint that becomes a hundred homes |
| `props` | The Tailor's Shop | One pattern, infinite variations |
| `$emit` | The Bell Tower | Giving the city a voice that reaches everywhere |

---

## 6. Battles (Miniboss + Boss)

### 6.1 Battle Philosophy
Battles are **timed coding challenges** with a narrative reason for the pressure. The city is in danger. She has to act. The timer isn't punishing - it creates stakes and makes success feel earned. Failing a battle doesn't end the game; it triggers a "retreat" narrative and lets her try again.

### 6.2 Battle UI
The entire screen shifts when a battle starts:

- Background darkens further
- A battle header appears: enemy name + HP bar (visual only, tracks progress)
- Timer displayed prominently - large countdown, turns red under 60 seconds
- "Call the Elder" still available but costs **30 seconds** per use (makes it a real decision)
- Monaco editor + preview pane remain, but the chrome changes to battle mode
- Ambient audio cue option (optional): low tension music (if browser audio is acceptable)

### 6.3 Battle Mechanics

```javascript
{
  id: "miniboss-01",
  type: "miniboss",           // miniboss | boss
  name: "The Frozen Gate",
  narrative: "The gate to the Market refuses to open. Its inscription is wrong - someone carved the rules incorrectly and now it cannot respond to touch. You have [TIME] to fix it before the merchants leave forever.",
  timeLimit: 300,             // seconds (5 min for miniboss, 10 min for boss)
  brokenCode: `...`,          // pre-written broken Vue component
  tasks: [                    // checklist of what needs fixing/building
    "Fix the data() definition",
    "Attach the click handler correctly"
  ],
  successCondition: (code) => { /* validation function */ },
  elderHintCost: 30,          // seconds deducted per Elder call
  maxElderCalls: 3,
  onSuccess: {
    narrative: "The gate shudders. Then, slowly, it opens. The merchants cheer.",
    cityEffect: "market-gates-open",  // triggers city map animation
    journalEntry: "She fixed the gate alone. The Market breathed again."
  },
  onFailure: {
    narrative: "The timer runs out. The merchants retreat into the fog. The Gate remains sealed - for now.",
    consequence: "retry",     // no permanent consequence, just retry
    retryPenalty: null
  }
}
```

### 6.4 Miniboss 1 - The Frozen Gate
- **Timing:** After Sanctum 2 (`v-bind`), before Sanctum 3 (`methods`)
- **Concepts tested:** `data()` + `v-bind` (everything learned so far)
- **Challenge type:** Fix two bugs in a broken component
- **Time limit:** 5 minutes
- **Narrative:** The Market Gate is frozen. Its properties are defined wrong and its labels aren't bound to anything.

### 6.5 Miniboss 2 - The Broken Clock Tower
- **Timing:** After Sanctum 5 (`computed`), before Sanctum 6 (`v-if`)
- **Concepts tested:** `methods`, `v-model`, `computed`
- **Challenge type:** Complete a half-built component (fill in the blank)
- **Time limit:** 6 minutes
- **Narrative:** The Clock Tower was left unfinished by a builder who vanished. Its mechanism is half-assembled. The city has been running without time.

### 6.6 Boss - The Architect's Trial
- **Timing:** After all 9 Sanctums
- **Concepts tested:** All 9 concepts in a single component
- **Challenge type:** Build from spec - a complete, moderately complex UI component from a wireframe
- **Time limit:** 15 minutes
- **Narrative:** The original Architect left one final test. Only someone who has truly mastered all the powers of Vuetopia can pass it. The spec is the blueprint she left behind.
- **The spec:** A functional tab switcher component with dynamic content, a counter, and a form input. The kind of thing she'd actually build at her new job.
- **On completion:** Full city reveal. Epilogue triggers.

### 6.7 HP Bar Logic
The enemy HP bar is purely visual storytelling - it decreases as she completes each task in the checklist.

```javascript
// Tasks completed → HP calculation
const hpRemaining = ((totalTasks - completedTasks) / totalTasks) * 100;
```

---

## 7. The City Map

### 7.1 Overview
The map is an SVG component that persists across the entire game. It lives in the top-right corner as a mini-map during gameplay and expands to full screen between acts.

### 7.2 States per District
- `fog` - not yet reached (dark, obscured)
- `active` - currently being worked on (subtle pulse animation)
- `built` - completed (lit up, full color, hover shows district name + when she built it)

### 7.3 Map Transitions
Between Sanctums, the map does a **full-screen interlude** - zooms into the new district being unlocked, plays a 2-second Framer animation of it coming to life, then shrinks back to mini-map. This is the emotional payoff beat for each lesson completion.

---

## 8. The Journal

A persistent log - her story of building Vuetopia, written in the Elder's voice, one entry per completed Sanctum or Battle. Accessible from the main map screen.

```javascript
// Journal entry shape
{
  timestamp: "2024-01-15T14:32:00",
  location: "The Clock Tower",
  concept: "computed",
  entryText: "She built the Clock Tower today. It knows the time without being told. She understood immediately - it reminded her of constraints in Figma. The city felt more alive after that."
}
```

The journal is her permanent record. At the end of the game, it reads like a short story about learning to code - written specifically about her.

---

## 9. Progress & State Shape

```javascript
// localStorage key: "vuetopia_save"
{
  playerName: "Sofia",
  currentAct: 2,
  currentNode: "sanctum-05",
  completedSanctums: ["sanctum-01", "sanctum-02", "sanctum-03", "sanctum-04"],
  completedBattles: ["miniboss-01"],
  cityDistricts: {
    "foundation": "built",
    "signmakers": "built",
    "market": "built",
    "postoffice": "built",
    "clocktower": "active",
    "lanterns": "fog",
    "neighborhood": "fog",
    "tailors": "fog",
    "belltower": "fog"
  },
  journal: [ /* journal entries */ ],
  elderCallsTotal: 7,
  choiceHistory: [ /* logged choices for flavor */ ]
}
```

---

## 10. Routing

```
/                    ← Title screen (cinematic, "Begin Journey" CTA)
/prologue            ← Intro narrative + name your Visionary
/map                 ← City map overview (hub between all content)
/sanctum/:id         ← Lesson room
/battle/:id          ← Miniboss or Boss battle room
/journal             ← Full journal view
/epilogue            ← End cinematic
```

---

## 11. Component Architecture

```
/src
  /engine
    DialogueEngine.jsx       ← Typewriter + choice system
    BattleEngine.jsx         ← Timer, HP bar, task checklist
    SanctumEngine.jsx        ← Lesson constraint + preview system
    CityMap.jsx              ← SVG map with fog of war
    Journal.jsx              ← Append-only log viewer

  /screens
    TitleScreen.jsx
    PrologueScreen.jsx
    MapScreen.jsx            ← Hub / between acts
    SanctumScreen.jsx
    BattleScreen.jsx
    JournalScreen.jsx
    EpilogueScreen.jsx

  /components
    TypewriterText.jsx       ← Framer-powered text renderer
    ElderChat.jsx            ← Gemini-powered NPC sidebar
    CodeEditor.jsx           ← Monaco wrapper
    VuePreview.jsx           ← iframe sandbox renderer
    DistrictCard.jsx         ← City map district node
    HPBar.jsx                ← Battle enemy health
    Timer.jsx                ← Countdown with danger state
    TaskChecklist.jsx        ← Battle task tracker

  /data
    dialogue.js              ← All narrative nodes
    sanctums.js              ← All lesson definitions
    battles.js               ← All battle definitions
    cityMap.js               ← District definitions + SVG paths

  /hooks
    useDialogue.js
    useBattle.js
    useGameSave.js
    useElderChat.js
```

---

## 12. Gemini API Integration

### 12.1 Two Distinct Roles
The Elder is called in two contexts with different prompts:

**In Sanctums (learning mode):**
Hint-based guidance. Warm. Patient. Uses design analogies. Never gives the answer.

**In Battles (challenge mode):**
One sharp, useful hint. Costs 30 seconds. The Elder feels the urgency. Still warm, but brief.

### 12.2 "What Changed and Why" Panel (Sanctums only)
Separate Gemini call - not The Elder's voice. This is a neutral, technical explanation.

```javascript
// Prompt for the panel
`The student is learning Vue 3 Options API. Current concept: ${concept}.
They just made this change to their code:
BEFORE: ${previousCode}
AFTER: ${currentCode}

In 2-3 short sentences, explain in plain English what changed and why it works (or why it broke).
Use a Figma or design analogy if possible. Never use jargon without defining it.
Do not greet them. Just explain.`
```

---

## 13. Battle Timer Component

```javascript
// Timer states
const TIMER_STATES = {
  normal: { color: "#42B883", label: "Time Remaining" },
  warning: { color: "#E67E22", label: "Running low..." },   // under 2 min
  danger:  { color: "#C0392B", label: "Act now!" }           // under 60 sec
}

// Elder call handler
const callElder = () => {
  if (elderCallsRemaining > 0) {
    setTimeRemaining(prev => prev - 30);    // costs 30 seconds
    setElderCallsRemaining(prev => prev - 1);
    openElderChat();
  }
}
```

---

## 14. Success & Failure States

### Battle Success
1. HP bar drains to zero with a green flash
2. Timer stops
3. Framer: screen briefly washes in Vue green
4. Typewriter: victory narrative (2-3 lines)
5. City map interlude plays (district lights up)
6. Journal entry appended
7. "Continue" → next Sanctum or Act transition

### Battle Failure (Time Runs Out)
1. Timer hits zero - screen dims to red briefly
2. Typewriter: retreat narrative (never "you failed" - always "not yet")
3. Two choices: **Try Again** | **Ask the Elder first**
4. No progress lost - retry from the start of the battle
5. If retrying, Elder gives one free hint before the timer starts again

---

## 15. Epilogue

When the Boss battle is won:

1. Full-screen city map - fog lifts from all districts simultaneously (Framer stagger animation)
2. Typewriter, The Elder's final words:

```
"Every building in this city  - 
you built it.
Every gate, every lantern, every clock.

You came here as someone who could only see the city.
You leave as someone who can make it real.

That was always the difference.
Now you know it too."
```

3. City name plate appears: **"VUETOPIA - Built by [Player Name]"**
4. Journal link: "Read your story →"
5. Subtle loop: the city map slowly animates, alive

---

## 16. Out of Scope (v1.0)

- Multiplayer or shared progress
- Mobile layout
- Sound design / music (optional enhancement, not required)
- Multiple save slots
- Vue Composition API
- TypeScript

---

## 17. Success Criteria

1. Full narrative plays from Prologue → Epilogue without dead ends
2. All 9 Sanctums functional with live preview
3. Both Minibosses and the Boss battle functional with working timers
4. City map updates correctly after each Sanctum and Battle
5. Journal auto-populates throughout
6. Elder responds correctly in both Sanctum and Battle modes via Gemini
7. Failure → retry flow works cleanly for all battles
8. Full save/load from localStorage