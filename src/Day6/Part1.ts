import { Graph } from "../utils/Graph.ts";
import { lines } from "../utils/Text.ts";

export const solution = (input: string) => {
  const graph = new Graph();

  for (const line of lines(input)) {
    const [start, rawNeighbours] = line.split("-");
    const neighbours = rawNeighbours.split(",");

    for (const neighbour of neighbours ? neighbours : [rawNeighbours]) {
      graph.addEdge(start, neighbour);
    }
  }

  const centerDistance = Math.ceil(Math.sqrt(graph.size) / 2);

  let corner = "";
  for (const [node, edges] of graph) {
    if (edges.size !== 2) continue;
    corner = node;
  }

  let previousEdges = new Set<string>();
  for (let i = 0; i < centerDistance - 1; i++) {
    let edges = graph.getEdges(corner);
    if (!previousEdges) previousEdges = edges;
    else edges = edges.difference(previousEdges);
    previousEdges = edges;

    const [a, b] = edges;
    const common = graph.getEdges(a).intersection(graph.getEdges(b));
    common.delete(corner);

    [corner] = common;
  }

  return corner;
};
