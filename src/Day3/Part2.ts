import { Image } from "../utils/Image.ts";

export const solution = (input: string) => {
  const img = new Image(input);
  const maxSize = Math.min(img.width, img.height);

  let count = 0;
  for (let size = 1; size <= maxSize; size++) {
    for (let x = 0; x < img.width - size; x++) {
      for (let y = 0; y < img.height - size; y++) {
        for (let angle = 0; angle < size; angle++) {
          const vertices = img.get(x + angle, y) +
            img.get(x + size, y + angle) +
            img.get(x + size - angle, y + size) +
            img.get(x, y + size - angle);

          if (vertices === "####") count += 1;
        }
      }
    }
  }

  return count;
};
