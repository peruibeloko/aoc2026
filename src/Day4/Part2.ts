import { getInstCount } from "./Part1.ts";

export const solution = (input: string) => {
  return getInstCount(input.replaceAll('\n', ''));
};