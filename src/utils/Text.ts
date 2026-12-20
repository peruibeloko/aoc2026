export const readTextFile = (path: string) => {
  return Deno.readTextFileSync(path).replace(/\r\n/g, "\n").trim();
};

export const lines = (text: string) => {
  return text.split("\n").map((s) => s.replace("\r", ""));
};
