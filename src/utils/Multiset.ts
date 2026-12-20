export class Multiset<K> {
  #map: Map<K, number>;

  constructor() {
    this.#map = new Map();
  }

  add(x: K) {
    const maybeCount = this.#map.get(x);

    if (!maybeCount) {
      this.#map.set(x, 1);
      return;
    }

    this.#map.set(x, maybeCount + 1);
  }

  get(x: K) {
    this.#map.get(x);
  }

  remove(x: K) {
    const maybeCount = this.#map.get(x);

    if (!maybeCount) {
      return false;
    }

    if (maybeCount === 1) return this.#map.delete(x);

    this.#map.set(x, maybeCount - 1);
    return true;
  }

  top(n: number) {
    return Array.from(this.#map)
      .toSorted(([_a, aCount], [_b, bCount]) => bCount - aCount)
      .slice(0, n);
  }

  bottom(n: number) {
    return Array.from(this.#map)
      .toSorted(([_a, aCount], [_b, bCount]) => aCount - bCount)
      .slice(0, n);
  }

  [Symbol.iterator]() {
    return this.#map.entries();
  }
}
