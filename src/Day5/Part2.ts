import { applyButton, Button, parseButtons } from "./Part1.ts";

export const solution = (input: string) => {
  const buttons: Button[] = parseButtons(input);

  const results = new Set<number>();
  const stack = [];

  do {
    // start at first operation
    // push operation
    // execute stack (cache previous result)
    // if result exists, pop stack, next op
    // if over 4 digits, pop stack, next op
    // else keep stack, push same op

    // ? something like this, the idea is that we keep repeating
    // ? an operation while it generates new valid results
    // ? the moment it stops working, we start backtracking
    // ? until we push an op that creates a new value

    // ? do this until we run out of ops (how?)
  } while (stack.length > 0);

  return results.values().reduce((acc, v) => acc + v);
};
