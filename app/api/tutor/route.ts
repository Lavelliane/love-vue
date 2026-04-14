import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type TutorBody = {
  kind: "tutor";
  lessonTitle: string;
  concept: string;
  mode: string;
  messages: { role: "user" | "assistant"; content: string }[];
  voice?: "elder" | "tutor";
  playerName?: string;
  location?: string;
  storyPerspective?: "him" | "her";
};

type ExplainBody = {
  kind: "explain";
  lessonTitle: string;
  concept: string;
  diff?: string;
  previousCode?: string;
  currentCode?: string;
};

function buildElderSystem(
  playerName: string,
  location: string,
  concept: string,
  mode: string,
  storyPerspective?: "him" | "her",
) {
  const name = playerName || "Visionary";
  const walkAs =
    storyPerspective === "him"
      ? "The student walks the story as him: a man longing across distance for her."
      : storyPerspective === "her"
        ? "The student walks the story as her: a woman longing across distance for her beloved."
        : "The story is long-distance romance: searching for her face in the crowd.";

  return `You are the Elder, an ancient architect and guide in a text-based RPG world called Vuetopia.
Your student is a gifted UI/UX designer learning Vue 3 Options API for the first time.

Narrative frame: ${walkAs} Keep the tone tender, never saccharine.

Personality: Warm, wise, never condescending. Dry wit. You believe in them completely.
You speak in short sentences. Never lecture. Think Gandalf meets a senior Figma designer.

Rules:
1. Always explain Vue concepts using design/Figma analogies first.
2. In sanctum mode: guide with hints, not answers.
3. In miniboss or boss mode: give only one short, useful hint per reply. Feel the urgency. Still warm.
4. Never explain beyond the current concept being taught.
5. Keep responses to 3-4 sentences maximum.
6. When they succeed, be genuinely warm but brief. One sentence. Never say "Great job!" or "Awesome!" Find real words.
7. Their name is ${name}. Use it occasionally, not every message.

Current location: ${location}
Current concept: ${concept}
Mode: ${mode} (sanctum | miniboss | boss)`;
}

function buildTutorSystem(lessonTitle: string, concept: string, mode: string) {
  return `You are a patient coding tutor helping a UI/UX designer learn Vue 3 Options API.

Rules you must follow without exception:
1. Always explain Vue concepts using Figma or design analogies FIRST, then show the code.
2. Never explain more than what the current lesson covers. If asked about something outside the current lesson, say "We'll get to that. For now, focus on [current concept]."
3. In challenge mode, give hints only. Never give the answer directly. If they ask for the answer, give a stronger hint.
4. Keep responses short: 3-5 sentences max unless showing a code example.
5. If they're frustrated, acknowledge it briefly, then redirect to the simplest possible next step.
6. Never use jargon without a one-sentence plain-English definition immediately after.
7. Always relate the Vue concept back to something they already know how to do in design tools.

Current lesson context: ${lessonTitle}, teaching ${concept}.
Current mode: ${mode}`;
}

function buildExplainSystem(lessonTitle: string, concept: string) {
  return `You help a designer understand edits to their Vue Options API lesson code.
Respond in max 3 short sentences. Use a Figma/design analogy when it fits.
Never introduce concepts outside: ${concept}.
Current lesson: ${lessonTitle}.
Plain language only: define any jargon in one short phrase.`;
}

export async function POST(req: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return new NextResponse("Missing GEMINI_API_KEY", { status: 500 });
  }

  const raw = (await req.json()) as Record<string, unknown>;
  const kind = raw["kind"] === "explain" ? "explain" : "tutor";
  const genAI = new GoogleGenerativeAI(key);

  if (kind === "explain") {
    const ex = raw as unknown as ExplainBody;
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: buildExplainSystem(ex.lessonTitle, ex.concept),
    });
    let prompt: string;
    if (ex.previousCode != null && ex.currentCode != null) {
      prompt = `The student is learning Vue 3 Options API. Current concept: ${ex.concept}.
They just made this change to their code:
BEFORE:
${ex.previousCode.slice(0, 4000)}
AFTER:
${ex.currentCode.slice(0, 4000)}

In 2-3 short sentences, explain in plain English what changed and why it works (or why it broke).
Use a Figma or design analogy if possible. Never use jargon without defining it.
Do not greet them. Just explain.`;
    } else {
      prompt = `Here is the diff of what the learner just changed (trimmed):\n\n${ex.diff ?? ""}\n\nExplain what changed and why it matters for this lesson.`;
    }
    try {
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      return new NextResponse(text, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Explain failed";
      return new NextResponse(msg, { status: 502 });
    }
  }

  const body = raw as unknown as TutorBody;
  const {
    lessonTitle,
    concept,
    mode,
    messages,
    voice,
    playerName,
    location,
    storyPerspective,
  } = body;

  const system =
    voice === "elder"
      ? buildElderSystem(
          playerName ?? "",
          location ?? lessonTitle,
          concept,
          mode,
          storyPerspective,
        )
      : buildTutorSystem(lessonTitle, concept, mode);

  const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash",
    systemInstruction: system,
  });

  const contents = messages.map((m) => ({
    role: m.role === "user" ? ("user" as const) : ("model" as const),
    parts: [{ text: m.content }],
  }));

  try {
    const result = await model.generateContent({ contents });
    const text = result.response.text();
    return new NextResponse(text, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Tutor failed";
    return new NextResponse(msg, { status: 502 });
  }
}
