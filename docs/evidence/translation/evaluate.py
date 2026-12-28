import json,sys,time,pathlib,subprocess
R=pathlib.Path(sys.argv[1]); sys.path.insert(0,str(R)); sys.dont_write_bytecode=True
from sana_kernel.translation import Translator
import re
js="""const E=require(process.argv[1]);global.window={};require(process.argv[2]);
require(process.argv[2].replace("terms.js","translate-terms.js"));const T=E.mergeTerms(window.SANA_TRANSLATE_TERMS.map(([en,vi])=>({en,vi})),window.SANA_TERMS.clinical.terms.map(([,en,vi])=>({en,vi})));let s='';process.stdin.on('data',d=>s+=d).on('end',()=>{const {mode,d,a,b}=JSON.parse(s);const [f,t]=d.split('-');
const G=d==="en-vi"?[...T,...E.agesIn(a)]:T;console.log(JSON.stringify(mode==='terms'?E.termsIn(a,G,f).map(x=>[x[f],x[t]]):E.check(a,b,G,d)))})"""
def node(**k): return json.loads(subprocess.run(["node","-e",js,str(R/"web/engine.js"),str(R/"web/terms.js")],input=json.dumps(k).encode(),capture_output=True,check=True).stdout)
t=Translator()
for d,a in json.loads(pathlib.Path(sys.argv[2]).read_text(encoding="utf-8")):
    terms=node(mode="terms",d=d,a=a); s=time.time()
    r=t.translate({"text":a,"direction":d,"model":sys.argv[3],"terms":[] if "noterms" in sys.argv else terms})
    assert r["model"]==sys.argv[3]
    print(f"{time.time()-s:.1f}s {len(terms)} terms\n  {a}\n  {r['text']}\n  {node(mode='check',d=d,a=a,b=r['text'])}",flush=True)
