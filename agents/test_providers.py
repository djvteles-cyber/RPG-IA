#!/usr/bin/env python3
"""Local Ollama health check; no hosted provider keys or API calls."""
import json, os, sys, urllib.request

host=os.getenv("OLLAMA_HOST","http://127.0.0.1:11434").rstrip("/")
model=os.getenv("OLLAMA_MODEL","qwen2.5-coder:3b")
try:
    with urllib.request.urlopen(host+"/api/tags",timeout=10) as response:
        models=json.loads(response.read()).get("models",[])
    if not any(item.get("name","").split(":")[0]==model.split(":")[0] for item in models):
        raise RuntimeError("Local model is not installed: "+model)
    request=urllib.request.Request(
        host+"/api/chat",
        data=json.dumps({"model":model,"stream":False,"messages":[{"role":"user","content":"Reply only OK."}],"options":{"num_predict":8}}).encode(),
        headers={"Content-Type":"application/json"},
    )
    with urllib.request.urlopen(request,timeout=180) as response:
        result=json.loads(response.read())
    answer=result.get("message",{}).get("content","").strip()
    if not answer:
        raise RuntimeError("Local model returned an empty response")
    print("Ollama local model: PASS ("+model+")")
except Exception as error:
    print("Ollama local model: FAIL: "+str(error)[:500])
    sys.exit(1)
