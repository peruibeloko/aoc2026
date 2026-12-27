export class Graph {
  #nodes = new Map<string, Set<string>>();

  get size() {
    return this.#nodes.size;
  }

  addEdge(a: string, b: string) {
    const A_neighbours = this.#nodes.getOrInsert(a, new Set());
    const B_neighbours = this.#nodes.getOrInsert(b, new Set());
    A_neighbours.add(b);
    B_neighbours.add(a);
    this.#nodes.set(a, A_neighbours);
    this.#nodes.set(b, B_neighbours);
  }

  getEdges(x: string) {
    return this.#nodes.get(x)!;
  }

  [Symbol.iterator]() {
    return this.#nodes.entries();
  }

  toString() {
    return this.#nodes;
  }
}
