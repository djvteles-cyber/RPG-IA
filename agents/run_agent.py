#!/usr/bin/env python3
"""MYTHOS specialist powered by a local Ollama model (no hosted API keys)."""
import json, os, pathlib, subprocess, sys, urllib.error, urllib.request

R = pathlib.Path.cwd()
C = json.loads((R / "agents/control.json").read_text())
if not C.get("enabled", False):
    print("Paused.")
    sys.exit(0)

agent = os.environ["AGENT_NAME"]
roles = {
    "narrative": "Improve dialogue, character voice, story events and natural Brazilian Portuguese text.",
    "npcs": "Improve NPC personality, memory, trust, goals and reactions with deterministic rules.",
    "world": "Improve regions, exploration, travel, events and consequences while preserving saves.",
    "quests": "Improve missions, objectives, branching choices, prerequisites, rewards and tracking.",
    "balance": "Improve combat, progression, economy and crafting; add tests when practical.",
}
if agent not in roles:
    sys.exit("Unknown specialist: " + agent)

limit = int(C.get("max_context_chars", 35000))
parts, used = [], 0
for name in ("README.md", "mythos-engine.js", "mythos.html"):
    path = R / name
    if path.exists() and used < limit:
        chunk = path.read_text(encoding="utf-8")[:limit-used]
        parts.append("\n--- " + name + " ---\n" + chunk)
        used += len(chunk)

tests_dir = R / "tests"
if tests_dir.exists():
    for path in sorted(tests_dir.rglob("*")):
        if path.is_file() and path.suffix in {".js", ".mjs", ".json", ".md"} and used < limit:
            chunk = path.read_text(encoding="utf-8")[:limit-used]
            parts.append("\n--- " + str(path.relative_to(R)) + " ---\n" + chunk)
            used += len(chunk)

system_prompt = (
    "You are a senior developer for MYTHOS, a Brazilian Portuguese fantasy RPG. "
    "Return ONLY one valid JSON object with keys patch and summary. "
    "patch must be a unified git diff, or an empty string. No markdown fences. "
    "You MUST propose one small, concrete improvement when the project files allow it; do not return an empty patch merely to avoid work. " 
    "Use a minimal unified diff with exact existing context. Preserve backward compatibility "
    "with existing saves. Never edit automation, workflows, secrets or deployment. "
    "Only edit mythos-engine.js, mythos.html, README.md or files under tests/. "
    "Avoid dependencies, broad rewrites, invented APIs and unrelated changes. "
    "Do not claim tests were run unless you actually ran them."
)
user_prompt = (
    "Specialist: " + roles[agent] + "\n"
    "Make one safe, coherent improvement. Maximum changed files: "
    + str(C.get("max_files_per_agent", 4)) + ".\nProject files:\n" + "".join(parts)
)

host = os.getenv("OLLAMA_HOST", "http://127.0.0.1:11434").rstrip("/")
model = os.getenv("OLLAMA_MODEL", "qwen2.5-coder:3b")
payload = {
    "model": model,
    "stream": False,
    "format": "json",
    "keep_alive": "10m",
    "messages": [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_prompt},
    ],
    "options": {
        "temperature": 0.15,
        "num_ctx": int(C.get("local_context_tokens", 8192)),
        "num_predict": int(C.get("max_tokens", 2200)),
    },
}
request = urllib.request.Request(
    host + "/api/chat",
    data=json.dumps(payload).encode("utf-8"),
    headers={"Content-Type": "application/json"},
)
print("Local model: " + model)
try:
    with urllib.request.urlopen(request, timeout=int(C.get("local_model_timeout", 900))) as response:
        result = json.loads(response.read().decode("utf-8"))
except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
    print("Local Ollama request failed: " + str(exc), file=sys.stderr)
    sys.exit(3)

raw = result.get("message", {}).get("content", "").strip()
if not raw:
    sys.exit("Local model returned an empty response.")
try:
    obj = json.loads(raw)
except json.JSONDecodeError:
    # Tolerate a model that wraps its JSON in a markdown fence.
    cleaned = raw.removeprefix("```json").removeprefix("```").removesuffix("```").strip()
    start, end = cleaned.find("{"), cleaned.rfind("}")
    if start < 0 or end <= start:
        sys.exit("Local model did not return valid JSON.")
    obj = json.loads(cleaned[start:end+1])

patch = str(obj.get("patch", "")).strip()
summary = str(obj.get("summary", "No summary")).strip()
if not patch:
    print("Agent did not produce a code change: " + summary, file=sys.stderr)
    sys.exit(5)

patch_file = R / ".agent-change.patch"
patch_file.write_text(patch, encoding="utf-8")
check = subprocess.run(["git", "apply", "--check", str(patch_file)], capture_output=True, text=True)
if check.returncode:
    print("Patch rejected by git apply --check:\n" + check.stderr, file=sys.stderr)
    sys.exit(4)
subprocess.run(["git", "apply", str(patch_file)], check=True)

changed = subprocess.check_output(["git", "diff", "--name-only"], text=True).splitlines()
allowed = {"mythos-engine.js", "mythos.html", "README.md"}
if (
    not changed
    or len(changed) > int(C.get("max_files_per_agent", 4))
    or any(not (name in allowed or name.startswith("tests/")) for name in changed)
):
    subprocess.run(["git", "checkout", "--", "."], check=False)
    sys.exit("Out-of-scope or empty diff rejected.")

syntax = subprocess.run(
    ["node", "--input-type=module", "--check"],
    input=(R / "mythos-engine.js").read_text(encoding="utf-8"),
    capture_output=True,
    text=True,
)
if syntax.returncode:
    subprocess.run(["git", "checkout", "--", "."], check=False)
    sys.exit("JavaScript syntax check failed: " + syntax.stderr)

subprocess.run(["git", "config", "user.name", "MYTHOS Local Agent"], check=True)
subprocess.run(["git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"], check=True)
subprocess.run(["git", "add", *changed], check=True)
subprocess.run(["git", "commit", "-m", "MYTHOS agent (" + agent + "): " + summary[:65]], check=True)
subprocess.run(["git", "push", "--set-upstream", "origin", os.environ["AGENT_BRANCH"]], check=True)
print("SUMMARY: " + summary)
print("FILES: " + ", ".join(changed))
