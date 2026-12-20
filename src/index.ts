import { solution as d1p1 } from "./Day1/Part1.ts";
import { solution as d1p2 } from "./Day1/Part2.ts";
import { solution as d2p1 } from "./Day2/Part1.ts";
import { solution as d2p2 } from "./Day2/Part2.ts";
import { solution as d3p1 } from "./Day3/Part1.ts";
import { solution as d3p2 } from "./Day3/Part2.ts";
import { solution as d4p1 } from "./Day4/Part1.ts";
import { solution as d4p2 } from "./Day4/Part2.ts";
import { solution as d5p1 } from "./Day5/Part1.ts";
import { solution as d5p2 } from "./Day5/Part2.ts";
import { solution as d6p1 } from "./Day6/Part1.ts";
import { solution as d6p2 } from "./Day6/Part2.ts";
import { solution as d7p1 } from "./Day7/Part1.ts";
import { solution as d7p2 } from "./Day7/Part2.ts";
import { solution as d8p1 } from "./Day8/Part1.ts";
import { solution as d8p2 } from "./Day8/Part2.ts";
import { solution as d9p1 } from "./Day9/Part1.ts";
import { solution as d9p2 } from "./Day9/Part2.ts";
import { solution as d10p1 } from "./Day10/Part1.ts";
import { solution as d10p2 } from "./Day10/Part2.ts";
import { solution as d11p1 } from "./Day11/Part1.ts";
import { solution as d11p2 } from "./Day11/Part2.ts";
import { solution as d12p1 } from "./Day12/Part1.ts";
import { solution as d12p2 } from "./Day12/Part2.ts";

export type Days = keyof typeof solutions;
export type Parts = "1" | "2";

const solutions = {
  "1": { "1": d1p1, "2": d1p2 },
  "2": { "1": d2p1, "2": d2p2 },
  "3": { "1": d3p1, "2": d3p2 },
  "4": { "1": d4p1, "2": d4p2 },
  "5": { "1": d5p1, "2": d5p2 },
  "6": { "1": d6p1, "2": d6p2 },
  "7": { "1": d7p1, "2": d7p2 },
  "8": { "1": d8p1, "2": d8p2 },
  "9": { "1": d9p1, "2": d9p2 },
  "10": { "1": d10p1, "2": d10p2 },
  "11": { "1": d11p1, "2": d11p2 },
  "12": { "1": d12p1, "2": d12p2 },
};

export const run = (day: Days, part: Parts, input: string) => solutions[day][part](input);
