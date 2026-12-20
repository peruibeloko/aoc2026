export const solution = (input: string) => {
  const map = new Map<string, number>();
  const add = (x: string) => {
    const maybeCount = map.get(x);

    if (!maybeCount) {
      map.set(x, 1);
      return;
    }

    map.set(x, maybeCount + 1);
  };

  for (const id of input.split("\n")) add(id);

  return Array.from(map)
    .toSorted(([_a, aCount], [_b, bCount]) => bCount - aCount)
    .slice(0, 3)
    .map(([id]) => Number(id))
    .reduce((acc, x) => acc * x);
};
