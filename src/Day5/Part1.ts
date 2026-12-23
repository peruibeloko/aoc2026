const parseInput = (input: string) => {
  const captureOne = ([, d]: RegExpExecArray) => [Number(d)];
  const captureTwo = ([, d1, d2]: RegExpExecArray) => [Number(d1), Number(d2)];

  const makeAppend = ([d]: number[]) => (src: string) => src + d;
  const makeMult = ([d]: number[]) => (src: string) => String(Number(src) * d);
  const makeDiv = ([d]: number[]) => (src: string) =>
    String(Math.floor(Number(src) / d));
  const makeReplace = ([d1, d2]: number[]) => (src: string) =>
    src.replaceAll(String(d1), String(d2));
  const makeOct = ([_]: [unknown]) => (src: string) => Number(src).toString(8);
  const makeBksp = ([_]: [unknown]) => (src: string) =>
    src.length === 1 ? "0" : src.substring(0, src.length - 1);

  const patterns = {
    append: [/\[(\d+)\]/g, captureOne, makeAppend],
    mult: [/\[\*(\d+)\]/g, captureOne, makeMult],
    div: [/\[\/(\d+)\]/g, captureOne, makeDiv],
    replace: [/\[(\d+)->(\d+)\]/g, captureTwo, makeReplace],
    oct: [/\[oct\]/g, () => [null], makeOct],
    bksp: [/\[bksp\]/g, () => [null], makeBksp],
  } as const;

  type Capture = typeof captureOne | typeof captureTwo;
  type Maker = (xs: unknown[]) => (src: string) => string;

  const buttons = [];

  for (const button of input.split(" ")) {
    for (const buttonType in patterns) {
      const [pattern, capture, maker] =
        patterns[buttonType as keyof typeof patterns] as [
          RegExp,
          Capture,
          Maker,
        ];

      const result = pattern.exec(button);
      if (!result) continue;
      const fn = maker(capture(result));
      buttons.push(fn);
    }
  }

  return buttons;
};

export const solution = (input: string) => {
  const buttons = parseInput(input);

  

  return input;
};
