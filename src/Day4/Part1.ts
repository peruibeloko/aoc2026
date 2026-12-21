import { lines } from "../utils/Text.ts";

export const getInstCount = (label: string) => {
  let length = 1;
  maskSize: while (length < label.length) {
    // substring lenghts

    for (let maskPos = 0; maskPos < length; maskPos++) {
      // position along substring

      let char = "";
      for (let stringPos = maskPos; stringPos < label.length; stringPos += length) {
        // position along label

        const currChar = label[stringPos];

        if (currChar === "?") continue;
        if (char === "") {
          char = currChar;
          continue;
        }
        if (currChar !== char) {
          length++;
          continue maskSize;
        }
      }
    }

    return length;
  }
  return length; // unreachable
};

export const solution = (input: string) => {
  const labels = lines(input);
  let count = 0;

  for (const label of labels) {
    const instCount = getInstCount(label);
    count += instCount;
  }  

  return count;
};
