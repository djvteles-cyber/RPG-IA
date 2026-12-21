#!/usr/bin/env python3
"""Low-token smoke tests for the two no-cost API providers configured for MYTHOS.
Mistral is intentionally not called: its current Free mode does not include API usage.
"""
import json, os, sys, urllib.error, urllib.request

def post(provider, url, headers, body):
    req=urllib.request.Request(url,data=json.dumps(body).encode(),headers=headers)
    try:
        with urllib.request.urlopen(req,timeout=45) as response:
            data=json.loads(response.read())
        if provider=="Gemini":
            candidates=data.get("candidates",[])
            if not candidates: raise RuntimeError("No response candidate returned")
            text="".join(p.get("text","") for p in candidates[0].get("content",{}).get("parts",[]))
        else:
            text=data["choices"][0]["message"]["content"]
        if not text.strip(): raise RuntimeError("Empty model response")
        print(provider+": PASS (API key accepted; response received)")
        return True
    except urllib.error.HTTPError as error:
        detail=error.read().decode("utf-8","replace")
        try:
            detail=json.loads(detail).get("error",{}).get("message",detail)
        except Exception:
            pass
        print(provider+": FAIL (HTTP "+str(error.code)+"): "+str(detail)[:400])
        return False
    except Exception as error:
        print(provider+": FAIL: "+str(error)[:400])
        return False

results=[]
gkey=os.getenv("GEMINI_API_KEY","").strip()
if gkey:
    model=os.getenv("GEMINI_MODEL","gemini-2.5-flash-lite")
    results.append(post("Gemini","https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent",
        {"x-goog-api-key":gkey,"Content-Type":"application/json"},
        {"contents":[{"parts":[{"text":"Reply only with the word OK."}]}],"generationConfig":{"maxOutputTokens":8}}))
else:
    print("Gemini: SKIP (GEMINI_API_KEY secret missing)")
    results.append(False)

qkey=os.getenv("GROQ_API_KEY","").strip()
if qkey:
    model=os.getenv("GROQ_MODEL","llama-3.3-70b-versatile")
    results.append(post("Groq","https://api.groq.com/openai/v1/chat/completions",
        {"Authorization":"Bearer "+qkey,"Content-Type":"application/json"},
        {"model":model,"messages":[{"role":"user","content":"Reply only with the word OK."}],"max_tokens":8,"temperature":0}))
else:
    print("Groq: SKIP (GROQ_API_KEY secret missing)")
    results.append(False)

print("Mistral: SKIP (Free mode has no API allowance; no request sent and no charge possible).")
if not all(results):
    sys.exit(1)
print("Provider smoke tests passed.")
