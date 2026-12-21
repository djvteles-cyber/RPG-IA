const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)];
if (scripts.length < 2) throw new Error("Expected the game script and the expansion script.");
for (const [i, match] of scripts.entries()) new vm.Script(match[1], { filename: "index.html script " + (i + 1) });
const required = [
  "originTemplates", "Seu destino", "Charme", "pulseEvents",
  "Explorador", "Aventureiro", "Social", "Comerciante",
  "Sobrevivente", "Inspetor independente", "MYTHOS_AGENT_REPORT"
];
for (const feature of required) if (!html.includes(feature)) throw new Error("Missing feature: " + feature);
console.log("MYTHOS validation passed: " + scripts.length + " scripts parsed; origin, narrator, charm, five agents and inspector found.");
