"use client";
import {useEffect,useMemo,useState} from "react";
import Link from "next/link";

const tabs=["AI Generate","Custom Post","Post History","Settings"];

export default function Dashboard(){
 const [tab,setTab]=useState("AI Generate");
 const [url,setUrl]=useState("");
 const [style,setStyle]=useState("Curiosity + Soft Sell");
 const [variations,setVariations]=useState([]);
 const [selected,setSelected]=useState(0);
 const [custom,setCustom]=useState("");
 const [scheduleAt,setScheduleAt]=useState("");
 const [busy,setBusy]=useState(false);
 const [msg,setMsg]=useState("");
 const [history,setHistory]=useState([]);
 const [settings,setSettings]=useState({ai_provider:"gemini",ai_model:"gemini-2.5-flash",api_key:"",has_api_key:false});

 const activeText = tab==="Custom Post" ? custom : (variations[selected]?.text || "");

 useEffect(()=>{ loadSettings(); loadHistory(); },[]);
 async function loadSettings(){try{const r=await fetch("/api/settings");const d=await r.json();setSettings(s=>({...s,...d,api_key:""}));}catch{}}
 async function loadHistory(){try{const r=await fetch("/api/posts");const d=await r.json();setHistory(d.posts||[]);}catch{}}

 async function generate(){
   setBusy(true); setMsg("");
   try{
     const r=await fetch("/api/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url,style,count:5})});
     const d=await r.json(); if(!r.ok) throw new Error(d.error||"Generate failed");
     setVariations(d.variations||[]); setSelected(0);
   }catch(e){setMsg(e.message)} finally{setBusy(false)}
 }

 function updateActiveText(value){
   if(tab==="Custom Post") setCustom(value);
   else setVariations(v=>v.map((x,i)=>i===selected?{...x,text:value}:x));
 }

 async function publish(){
   if(!activeText.trim()) return setMsg("Tulis atau pilih caption dulu.");
   setBusy(true); setMsg("");
   try{
     const r=await fetch("/api/threads/publish",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:activeText,type:tab==="Custom Post"?"custom":"ai"})});
     const d=await r.json(); if(!r.ok) throw new Error(d.error||"Publish failed");
     setMsg("Published ke Threads ✓ Post ID: "+d.id); loadHistory();
   }catch(e){setMsg(e.message)} finally{setBusy(false)}
 }

 async function schedule(){
   if(!activeText.trim()) return setMsg("Tulis atau pilih caption dulu.");
   if(!scheduleAt) return setMsg("Pilih tanggal dan jam posting.");
   setBusy(true);setMsg("");
   try{
     const iso=new Date(scheduleAt).toISOString();
     const r=await fetch("/api/posts/schedule",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:activeText,scheduled_at:iso,type:tab==="Custom Post"?"custom":"ai"})});
     const d=await r.json();if(!r.ok)throw new Error(d.error||"Schedule failed");
     setMsg("Post berhasil dijadwalkan ✓");loadHistory();
   }catch(e){setMsg(e.message)}finally{setBusy(false)}
 }

 async function saveSettings(){
   setBusy(true);setMsg("");
   try{
     const r=await fetch("/api/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(settings)});
     const d=await r.json();if(!r.ok)throw new Error(d.error||"Save failed");
     setMsg("AI Settings tersimpan ✓");setSettings(s=>({...s,api_key:"",has_api_key:true}));
   }catch(e){setMsg(e.message)}finally{setBusy(false)}
 }

 return <div className="appPage appGrid">
  <aside className="appSide">
    <Link href="/" style={{textDecoration:"none",color:"white"}}><div className="brand">ABC <span>Threads AI</span></div></Link>
    <div style={{marginTop:35}}>
      {tabs.map(x=><div key={x} onClick={()=>{setTab(x);setMsg("");if(x==="Post History")loadHistory()}} className={"sideItem "+(tab===x?"active":"")} style={{cursor:"pointer"}}>{x}</div>)}
    </div>
    <div className="notice" style={{marginTop:40}}><div className="status"><span className="dot"></span>Automation MVP v2</div><div style={{marginTop:8}}>Custom Post · Post Now · Scheduler · BYOK AI</div></div>
  </aside>

  <main className="appContent">
   <div className="topline"><div><div className="eyebrow">{tab}</div><h1 style={{fontSize:40,letterSpacing:"-.04em",margin:"8px 0"}}>{tab==="AI Generate"?"Generate, choose, publish.":tab==="Custom Post"?"Write it yourself.":tab==="Post History"?"Posting activity.":"AI Provider Settings"}</h1></div><Link href="/" className="btn secondary" style={{textDecoration:"none"}}>Landing Page</Link></div>

   {tab==="AI Generate" && <>
    <div className="card" style={{marginTop:28}}><div className="label">PRODUCT LINK / BRIEF</div><input className="input" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://shopee.co.id/... atau tulis brief produk"/>
      <div className="row" style={{marginTop:14}}><div><div className="label">CONTENT STYLE</div><select className="select" value={style} onChange={e=>setStyle(e.target.value)}><option>Curiosity + Soft Sell</option><option>Storytelling</option><option>FOMO</option><option>Problem → Solution</option><option>Casual Recommendation</option></select></div><div><div className="label">VARIATIONS</div><div className="select">5 different angles</div></div></div>
      <button onClick={generate} disabled={busy} className="btn primary" style={{width:"100%",marginTop:16}}>{busy?"Generating...":"✦ Generate 5 Variations"}</button>
    </div>
    {!!variations.length && <div style={{marginTop:18}}><div className="label">AI VARIATIONS</div><div className="variationGrid">{variations.map((v,i)=><button className={"variation "+(selected===i?"selected":"")} onClick={()=>setSelected(i)} key={i}><b>{i+1}. {v.label||"Variation"}</b><span>{v.text?.slice(0,90)}{v.text?.length>90?"…":""}</span></button>)}</div></div>}
   </>}

   {tab==="Custom Post" && <div className="card" style={{marginTop:28}}><div className="label">CUSTOM THREADS POST</div><textarea className="textarea" style={{minHeight:240}} value={custom} onChange={e=>setCustom(e.target.value)} placeholder="Tulis posting Threads kamu di sini..."/><div className="muted" style={{fontSize:12,marginTop:8}}>{custom.length} characters · Tanpa AI, langsung post atau schedule.</div></div>}

   {(tab==="AI Generate"||tab==="Custom Post") && <div className="generateGrid">
     <div className="card"><div className="label">PREVIEW / EDITOR</div><textarea className="textarea" value={activeText} onChange={e=>updateActiveText(e.target.value)} placeholder="Konten terpilih akan muncul di sini..."/><button className="btn secondary" style={{marginTop:10}} onClick={()=>navigator.clipboard.writeText(activeText)}>Copy</button></div>
     <div className="card"><div className="status"><span className="dot"></span>Posting Actions</div><button onClick={publish} disabled={busy} className="btn primary" style={{width:"100%",marginTop:18}}>◎ Post Now</button><div className="label" style={{marginTop:18}}>POST SCHEDULE</div><input className="input" type="datetime-local" value={scheduleAt} onChange={e=>setScheduleAt(e.target.value)}/><button onClick={schedule} disabled={busy} className="btn secondary" style={{width:"100%",marginTop:10}}>◷ Schedule Post</button></div>
   </div>}

   {tab==="Post History" && <div style={{marginTop:28}}>{history.length===0?<div className="card muted">Belum ada posting.</div>:history.map(p=><div className="historyItem" key={p.id}><div><div style={{fontWeight:800}}>{p.type==="custom"?"Custom Post":"AI Post"} <span className={"badge "+p.status}>{p.status}</span></div><div className="muted" style={{fontSize:13,marginTop:6,maxWidth:650}}>{p.text}</div></div><div style={{textAlign:"right",fontSize:12,color:"#7f8792"}}>{p.scheduled_at?new Date(p.scheduled_at).toLocaleString():""}<br/>{p.threads_post_id&&"Threads ID "+p.threads_post_id}</div></div>)}</div>}

   {tab==="Settings" && <div className="card" style={{marginTop:28,maxWidth:650}}><div className="label">AI PROVIDER</div><div className="select">Google Gemini</div><div className="label" style={{marginTop:16}}>MODEL</div><input className="input" value={settings.ai_model} onChange={e=>setSettings({...settings,ai_model:e.target.value})}/><div className="label" style={{marginTop:16}}>YOUR GEMINI API KEY</div><input className="input" type="password" value={settings.api_key} onChange={e=>setSettings({...settings,api_key:e.target.value})} placeholder={settings.has_api_key?"API key tersimpan · isi untuk mengganti":"Masukkan Gemini API key kamu"}/><div className="notice">API key disimpan terenkripsi dengan AES-256-GCM menggunakan MASTER_ENCRYPTION_KEY server.</div><button onClick={saveSettings} className="btn primary" style={{marginTop:16}}>Save AI Settings</button></div>}

   {msg&&<div className={"notice "+(msg.includes("✓")?"success":"error")}>{msg}</div>}
  </main>
 </div>
}
