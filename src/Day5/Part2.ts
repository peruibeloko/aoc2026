import { applyButton, Button, parseButtons } from "./Part1.ts";

export const solution = (input: string) => {
  const buttons: Button[] = parseButtons(input);

  const stack: number[] = []; // ? button indices
  const incrementTop = () => (stack[stack.length - 1] += 1);

  const results = new Set<string>();

  stack.push(0);
  const resultHistory: string[] = ["0"];

  while (stack.length > 0) {
    const button = stack.at(-1)!;

    if (button >= buttons.length) {
      stack.pop();
      resultHistory.pop();
      if (stack.length > 0) incrementTop();
      continue;
    }

    const result = applyButton(resultHistory.at(-1)!, buttons[button]);
    const isValid = result.length <= 4 && !results.has(result);

    if (!isValid) {
      incrementTop();
      continue;
    }

    results.add(result);
    resultHistory.push(result);
    stack.push(0);
  }

  return results
    .values()
    .map(Number)
    .reduce((acc, v) => acc + v);
};
