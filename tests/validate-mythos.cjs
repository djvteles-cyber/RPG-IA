const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)];
if (scripts.length < 5) throw new Error("Expected the base game and four expansion scripts.");
for (const [i, match] of scripts.entries()) new vm.Script(match[1], { filename: "index.html script " + (i + 1) });
const required = [
  "originTemplates", "Seu destino", "Charme", "pulseEvents", "MYTHOS_RACES", "raceNames.length!==80", "MYTHOS_DIFFICULTIES", "MYTHOS_INTERACTION_ENGINE_FIX", "creation-shell", "raceSearch", "needCost",
  "Explorador", "Aventureiro", "Social", "Comerciante",
  "Sobrevivente", "Inspetor independente", "MYTHOS_AGENT_REPORT",
  "Contratos dinâmicos", "Bestiário", "Conquistas", "contractPool",
  "Fome e sede", "Montar acampamento", "needsBoard", "Água potável", "survival-v1", "migrateSurvival", "narratorChoiceBoard", "resolveNarratorChoice", "Patentes das facções", "factionRankBoard", "guildDiscount", "watchBonus", "crownBonus"
];
for (const feature of required) if (!html.includes(feature)) throw new Error("Missing feature: " + feature);
const raceMatch = html.match(/const raceNames = \[([\s\S]*?)\];/);\nif (!raceMatch) throw new Error("Missing race catalog.");\nconst raceCount = (raceMatch[1].match(/"/g) || []).length / 2;\nif (raceCount !== 80) throw new Error("Expected exactly 80 playable races, found " + raceCount + ".");\nconsole.log("MYTHOS validation passed: " + scripts.length + " scripts parsed; 80 races, five difficulty profiles, refreshed lobby, interaction fix, origin, narrator, agents, inspector and survival systems found.");
console.log("Validation scope: syntax only; browser gameplay still requires manual playtesting.");
