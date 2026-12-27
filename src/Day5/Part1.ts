export type Button =
  | { type: "append"; value: string }
  | { type: "mult"; value: number }
  | { type: "div"; value: number }
  | { type: "replace"; value: [string, string] }
  | { type: "oct" }
  | { type: "bksp" };

const BUTTON_PATTERNS = {
  append: /\[(\d+)\]/g,
  mult: /\[\*(\d+)\]/g,
  div: /\[\/(\d+)\]/g,
  replace: /\[(\d+)->(\d+)\]/g,
  oct: /\[oct\]/g,
  bksp: /\[bksp\]/g,
} as const;

export const parseButtons = (input: string) => {
  const buttons: Button[] = [];
  for (const buttonRaw of input.split(" ")) {
    for (const entry of Object.entries(BUTTON_PATTERNS)) {
      const [buttonType, pattern] = entry as [Button["type"], RegExp];
      const match = pattern.exec(buttonRaw);

      if (!match) continue;
      const button = { type: buttonType } as Button;

      switch (button.type) {
        case "append":
          button.value = match[1];
          break;
        case "mult":
          button.value = Number(match[1]);
          break;
        case "div":
          button.value = Number(match[1]);
          break;
        case "replace":
          button.value = [match[1], match[2]];
          break;
      }

      buttons.push(button);
    }
  }
  return buttons;
};

export const applyButton = (state: string, button: Button) => {
  switch (button.type) {
    case "append":
      return state === "0" ? button.value : state + button.value;
    case "mult":
      return String(Number(state) * button.value);
    case "div":
      return String(Math.floor(Number(state) / button.value));
    case "replace":
      return state.replaceAll(button.value[0], button.value[1]);
    case "oct":
      return Number(state).toString(8);
    case "bksp":
      return state.length === 1 ? "0" : state.substring(0, state.length - 1);
  }
};

export const solution = (input: string) => {
  const buttons: Button[] = parseButtons(input);
  const permutations: [Button, Button, Button][] = [];

  for (const b1 of buttons) {
    for (const b2 of buttons) {
      for (const b3 of buttons) {
        permutations.push([b1, b2, b3]);
      }
    }
  }

  const results = new Set<number>();
  for (const [b1, b2, b3] of permutations) {
    results.add(Number(applyButton(applyButton(applyButton("0", b1), b2), b3)));
  }

  return results.values().reduce((acc, v) => acc + v);
};
