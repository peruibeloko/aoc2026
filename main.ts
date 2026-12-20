import { Days, Parts, run } from "./src/index.ts";

const [day, part, inputName] = Deno.args as [Days, Parts, string];

const getInput = (name: string) => Deno.readTextFileSync(`./src/Day${day}/${name}.txt`);

switch (Deno.args.length) {
  case 2:
    console.log(run(day, part, getInput("input")));
    break;

  case 3:
    console.log(run(day, part, getInput(inputName)));
    break;

  default:
    console.error("Usage: aoc <day> <part> [<input file>]");
    Deno.exit(1);
}
