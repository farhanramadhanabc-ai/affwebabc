const base = process.env.APP_URL || "http://localhost:3000";
const secret = process.env.CRON_SECRET || "";

async function tick(){
  try{
    const r = await fetch(`${base}/api/internal/run-scheduler`,{
      method:"POST",
      headers:{Authorization:`Bearer ${secret}`}
    });
    const d = await r.json();
    if(d.processed) console.log(new Date().toISOString(), "processed", d.processed, d.results);
  }catch(e){
    console.error(new Date().toISOString(), "scheduler error", e.message);
  }
}
await tick();
setInterval(tick, 30000);
