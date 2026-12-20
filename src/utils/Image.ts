export class Image {
  #src: string;
  #width: number;
  #height: number;

  constructor(source: string) {
    const lines = source.split("\n");
    this.#src = source.replace(/\n/g, "");
    this.#height = lines.length;
    this.#width = lines[0].length;
  }

  get(x: number, y: number) {
    return this.#src[x + y * this.#width];
  }
  
  getLinear(x: number) {
    return this.#src[x];
  }

  get width() {
    return this.#width;
  }

  get height() {
    return this.#height;
  }
}
