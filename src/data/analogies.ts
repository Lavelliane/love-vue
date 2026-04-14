export type Analogy = {
  figmaConcept: string;
  vueEquivalent: string;
  oneLine: string;
  microExample?: {
    figmaNote: string;
    vueNote: string;
  };
};

export const analogies: Analogy[] = [
  {
    figmaConcept: "Component / Symbol",
    vueEquivalent: ".vue Single File Component",
    oneLine:
      "A reusable, self-contained piece of UI you can drop anywhere, like a Figma component.",
  },
  {
    figmaConcept: "Layer properties panel",
    vueEquivalent: "data()",
    oneLine:
      "The values that define what your component looks like right now: the “live” properties.",
  },
  {
    figmaConcept: "Prototype interaction trigger",
    vueEquivalent: "methods + v-on",
    oneLine:
      "What happens when someone clicks, like wiring a prototype hotspot to an action.",
  },
  {
    figmaConcept: "Auto-layout / smart constraints",
    vueEquivalent: "computed",
    oneLine:
      "Values that recalculate when inputs change, like auto-layout updating when text resizes.",
  },
  {
    figmaConcept: "Variants",
    vueEquivalent: "props",
    oneLine:
      "Parameters passed in to change how the same component looks or behaves.",
  },
  {
    figmaConcept: "Component → Parent communication",
    vueEquivalent: "$emit",
    oneLine: "The child telling the parent “something happened up here.”",
  },
  {
    figmaConcept: "Conditional visibility (hide layer)",
    vueEquivalent: "v-if / v-show",
    oneLine: "Show or hide UI based on a rule, like toggling layer visibility.",
  },
  {
    figmaConcept: "Repeat grid",
    vueEquivalent: "v-for",
    oneLine:
      "Duplicating a cell from a list of items, like repeat grid from a collection.",
  },
  {
    figmaConcept: "Text / input field binding",
    vueEquivalent: "v-model",
    oneLine: "Keeping the field and the underlying value in sync automatically.",
  },
  {
    figmaConcept: "Fill / color style linked to token",
    vueEquivalent: "v-bind / :",
    oneLine:
      "Attaching a dynamic value to an attribute, like binding a fill to a token.",
  },
];
