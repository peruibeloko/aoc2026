export const solution = (input: string) => {
  const waypoints = "roygbv";

  let distance = 0;
  const find = (x: string) => {
    do distance += 1;
    while (waypoints[distance % waypoints.length] !== x);
  };

  for (const w of input) find(w);

  return distance;
};
