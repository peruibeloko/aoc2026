export const readTextFile = (path: string) => {
  return Deno.readTextFileSync(path).replace(/\r\n/g, "\n").trim();
};

export const lines = (text: string) => {
  return text.split("\n").map((s) => s.replace("\r", ""));
};

export const chunk = (text: string, size: number) => {
  const out = [];
  for (let i = 0; i < text.length; i += size) {
    out.push(text.substring(i, i + size));
  }
  return out;
};
