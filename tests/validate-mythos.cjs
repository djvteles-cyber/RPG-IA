const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
if (scripts.length < 5) throw new Error("Expected the base game and four expansion scripts.");
for (const [i, match] of scripts.entries()) new vm.Script(match[1], { filename: "index.html script " + (i + 1) });
const required = [
  "originTemplates", "Seu destino", "Charme", "pulseEvents",
  "Explorador", "Aventureiro", "Social", "Comerciante",
  "Sobrevivente", "Inspetor independente", "MYTHOS_AGENT_REPORT",
  "Contratos dinâmicos", "Bestiário", "Conquistas", "contractPool",
  "Fome e sede", "Montar acampamento", "needsBoard", "Água potável", "survival-v1", "migrateSurvival", "narratorChoiceBoard", "resolveNarratorChoice", "Patentes das facções", "factionRankBoard", "guildDiscount", "watchBonus", "crownBonus"
];
for (const feature of required) if (!html.includes(feature)) throw new Error("Missing feature: " + feature);
console.log("MYTHOS validation passed: " + scripts.length + " scripts parsed; origin, narrator choices, charm, five agents, inspector, contracts, bestiary, achievements and survival systems found.");
console.log("Validation scope: syntax only; browser gameplay still requires manual playtesting.");
