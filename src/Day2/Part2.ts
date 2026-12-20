import { Multiset } from "../utils/Multiset.ts";

export const solution = (input: string) => {
  const waypoints = "roygbv";

  let distance = 0;
  const find = (x: string) => {
    do distance += 1;
    while (waypoints[distance % waypoints.length] !== x);
  };

  const moves = new Multiset<string>();
  for (const w of input) moves.add(w);

  while (moves.remove("r")) find("r");
  while (moves.remove("v")) find("v");
  while (moves.remove("b")) find("b");
  while (moves.remove("g")) find("g");
  while (moves.remove("y")) find("y");
  while (moves.remove("o")) find("o");
  
  return distance;
};
