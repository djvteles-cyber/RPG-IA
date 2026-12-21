#!/usr/bin/env python3
import json,os,pathlib,subprocess,sys,time,urllib.error,urllib.request
R=pathlib.Path.cwd(); C=json.loads((R/"agents/control.json").read_text())
if not C.get("enabled",False): print("Paused."); sys.exit(0)
a=os.environ["AGENT_NAME"]; key=os.environ.get("OPENAI_API_KEY")
if not key: print("Missing OPENAI_API_KEY secret.",file=sys.stderr); sys.exit(2)
roles={"narrative":"Improve dialogue, character voice, story events and natural Brazilian Portuguese text.","npcs":"Improve NPC personality, memory, trust, goals and reactions with deterministic rules.","world":"Improve regions, exploration, travel, events and consequences while preserving saves.","quests":"Improve missions, objectives, branching choices, prerequisites, rewards and tracking.","balance":"Improve combat, progression, economy and crafting; add tests when practical."}
limit=int(C.get("max_context_chars",85000)); parts=[]; used=0
for name in ["README.md","mythos-engine.js","mythos.html"]:
 p=R/name
 if p.exists() and used<limit:
  s=p.read_text()[:limit-used]; parts.append("\n--- "+name+" ---\n"+s); used+=len(s)
p=R/"tests"
if p.exists():
 for f in sorted(p.rglob("*")):
  if f.is_file() and f.suffix in {".js",".mjs",".json",".md"} and used<limit:
   s=f.read_text()[:limit-used]; parts.append("\n--- "+str(f.relative_to(R))+" ---\n"+s); used+=len(s)
sysmsg="You are a senior developer for MYTHOS, a Brazilian Portuguese fantasy RPG. Return ONLY a JSON object with patch and summary. patch is a valid unified diff for git apply, or empty. No markdown. Make one focused improvement. Preserve old saves. Do not modify automation, workflows, secrets or deployment. Only edit mythos-engine.js, mythos.html, README.md or tests/. Avoid dependencies and rewrites. Never claim unrun tests."
usr="Specialist: "+roles[a]+"\nMake one safe, coherent improvement. Max files: "+str(C.get("max_files_per_agent",4))+". Project:\n"+"".join(parts)
body={"model":os.getenv("OPENAI_MODEL","gpt-4.1-mini"),"temperature":0.2,"max_tokens":int(C.get("max_tokens",5000)),"response_format":{"type":"json_object"},"messages":[{"role":"system","content":sysmsg},{"role":"user","content":usr}]}
req=urllib.request.Request("https://api.openai.com/v1/chat/completions",data=json.dumps(body).encode(),headers={"Authorization":"Bearer "+key,"Content-Type":"application/json"})
obj=None
for attempt in range(4):
 try:
  with urllib.request.urlopen(req,timeout=180) as q: obj=json.loads(q.read())["choices"][0]["message"]["content"]; obj=json.loads(obj)
  break
 except urllib.error.HTTPError as e:
  detail=e.read().decode("utf-8","replace")
  try:
   parsed=json.loads(detail); detail=parsed.get("error",{}).get("message",detail)
  except Exception: pass
  print("OpenAI HTTP "+str(e.code)+": "+detail[:1200],file=sys.stderr)
  if e.code not in (429,500,502,503,504) or attempt==3: sys.exit(3)
  time.sleep((20,45,90)[attempt])
 except Exception as e:
  print("API connection error: "+str(e),file=sys.stderr)
  if attempt==3: sys.exit(3)
  time.sleep((20,45,90)[attempt])
if obj is None: sys.exit(3)
patch=str(obj.get("patch","")).strip(); summary=str(obj.get("summary","No summary")).strip()
if not patch: print("No change: "+summary); sys.exit(0)
pf=R/".agent-change.patch"; pf.write_text(patch)
q=subprocess.run(["git","apply","--check",str(pf)],capture_output=True,text=True)
if q.returncode: print(q.stderr,file=sys.stderr); sys.exit(4)
subprocess.run(["git","apply",str(pf)],check=True)
changed=subprocess.check_output(["git","diff","--name-only"],text=True).splitlines()
if len(changed)>int(C.get("max_files_per_agent",4)) or any(not(x in {"mythos-engine.js","mythos.html","README.md"} or x.startswith("tests/")) for x in changed):
 subprocess.run(["git","checkout","--","."],check=False); sys.exit("Out-of-scope diff rejected.")
q=subprocess.run(["node","--input-type=module","--check"],input=(R/"mythos-engine.js").read_text(),capture_output=True,text=True)
if q.returncode:
 subprocess.run(["git","checkout","--","."],check=False); sys.exit("Syntax check failed: "+q.stderr)
subprocess.run(["git","config","user.name","MYTHOS Agent"],check=True)
subprocess.run(["git","config","user.email","41898282+github-actions[bot]@users.noreply.github.com"],check=True)
subprocess.run(["git","add",*changed],check=True)
subprocess.run(["git","commit","-m","MYTHOS agent ("+a+"): "+summary[:65]],check=True)
subprocess.run(["git","push","--set-upstream","origin",os.environ["AGENT_BRANCH"]],check=True)
print("SUMMARY: "+summary); print("FILES: "+", ".join(changed))
