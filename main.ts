import { Days, Parts, run } from "./src/index.ts";
import { readTextFile } from "./src/utils/Text.ts";

const [day, part, inputName] = Deno.args as [Days, Parts, string];

const getInput = (name: string) => {
  return readTextFile(`./src/Day${day}/${name}.txt`);
};

switch (Deno.args.length) {
  case 2:
    console.log(run(day, part, getInput("input")));
    break;

  case 3:
    console.log(run(day, part, getInput(inputName)));
    break;

  default:
    console.error("args: <day> <part> [<input file>]");
    Deno.exit(1);
}
