import { readFile, writeFile } from "node:fs/promises";

// Opens the shop and submits the poster described in poster.json.
// The response contains a private link for the shopkeeper, so it is
// written to response.json, which must never be committed publicly.
const payload = JSON.parse(await readFile(new URL("./poster.json", import.meta.url), "utf8"));

const res = await fetch("https://runbynobody.com/v1/poster", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(payload),
});

const text = await res.text();
await writeFile(new URL("./response.json", import.meta.url), text);
console.log(res.status);
console.log(text);
