import Link from "next/link";

const features = [
  ["⚡","AI Threads Generator","Ubah link produk atau ide menjadi posting Threads yang punya hook, storytelling, CTA dan gaya natural."],
  ["🔗","Product Link Input","Tempel link affiliate. Workflow disiapkan untuk mengambil detail produk dan menjadikannya konteks konten."],
  ["🎭","Viral Content Styles","Pilih Curiosity, Storytelling, Hard Sell, Soft Sell, FOMO atau gaya santai sebelum generate."],
  ["◎","Direct Threads Posting","Bukan cuma copy. Hubungkan Threads dan publish langsung dari dashboard melalui API resmi."],
  ["◷","Smart Scheduling","Atur tanggal dan jam posting agar konten masuk antrean tanpa harus membuka dashboard terus."],
  ["↗","Multi-account Ready","Arsitektur MVP disiapkan untuk dikembangkan menjadi beberapa akun Threads dalam satu workspace."],
  ["✦","Caption Variations","Generate ulang beberapa angle agar akun tidak harus memakai caption yang identik."],
  ["▦","Content History","Pantau draft, scheduled, published dan failed post dari satu tempat."],
  ["◉","Automation First","Tujuan akhirnya: dari produk → AI → jadwal → publish, dengan sesedikit mungkin pekerjaan manual."]
];

export default function Home(){
  return <main>
    <div className="nav"><div className="shell" style={{width:"100%",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div className="brand">ABC <span>Threads AI</span></div>
      <div className="navlinks"><a href="#features">Features</a><a href="#how">How it works</a><Link href="/app">Dashboard</Link><Link className="btn primary" href="/app">Mulai Generate</Link></div>
    </div></div>

    <section className="hero shell">
      <div className="pill">✦ AI Affiliate Content Automation for Threads</div>
      <h1>Dari link produk menjadi <span className="grad">Threads yang siap posting.</span></h1>
      <p>Generate konten affiliate, edit seperlunya, jadwalkan, lalu publish ke Threads langsung dari satu dashboard.</p>
      <div className="heroActions"><Link className="btn primary" href="/app">Generate gratis →</Link><a className="btn secondary" href="#how">Lihat cara kerja</a></div>

      <div className="demo">
        <div className="window">
          <div className="windowbar">ABC Threads AI / Create Content</div>
          <div className="dash">
            <aside className="side"><div className="brand" style={{fontSize:17,marginBottom:25}}>ABC <span>AI</span></div>{["Overview","Create Content","Scheduler","Post History","Connected Accounts","Analytics"].map((x,i)=><div key={x} className={"sideItem "+(i===1?"active":"")}>{x}</div>)}</aside>
            <div className="main"><div className="eyebrow">Create Content</div><h3>Turn products into posts.</h3><div className="muted">Paste a product URL, choose your angle, and let AI do the first draft.</div>
              <div className="composer">
                <div className="card"><div className="label">PRODUCT / AFFILIATE LINK</div><div className="input">https://shopee.co.id/produk-affiliate...</div><div className="row" style={{marginTop:12}}><div><div className="label">STYLE</div><div className="select">Curiosity + Soft Sell</div></div><div><div className="label">LANGUAGE</div><div className="select">Bahasa Indonesia</div></div></div><button className="btn primary" style={{width:"100%",marginTop:16}}>✦ Generate Threads</button></div>
                <div className="card"><div className="status"><span className="dot"></span>Threads connected</div><div style={{fontSize:12,color:"#777",marginTop:18}}>NEXT AVAILABLE SLOT</div><div style={{fontWeight:800,fontSize:20,marginTop:5}}>Today · 17:00</div><button className="btn secondary" style={{width:"100%",marginTop:22}}>Open Scheduler</button></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="features" className="section shell"><div className="sectionHead"><div className="eyebrow">Features</div><h2>Everything you need to post consistently.</h2><p>Mengambil kesederhanaan workflow ViralKaya, lalu menambahkan lapisan automation khusus Threads.</p></div><div className="grid3">{features.map(([i,h,p])=><div className="feature" key={h}><div className="icon">{i}</div><h3>{h}</h3><p>{p}</p></div>)}</div></section>

    <section id="how" className="section shell"><div className="sectionHead"><div className="eyebrow">How it works</div><h2>4 langkah. Dari produk sampai tayang.</h2><p>Lebih pendek dari workflow content marketing manual.</p></div><div className="steps">
      {[["01","Paste link","Masukkan link produk/affiliate atau tulis ide konten secara manual."],["02","Choose style","Pilih angle seperti curiosity, storytelling, soft sell atau FOMO."],["03","Generate & review","AI menulis draft Threads. Edit atau regenerate sampai sesuai."],["04","Publish / schedule","Posting langsung ke Threads atau masukkan ke jadwal otomatis."]].map(x=><div className="step" key={x[0]}><div className="num">{x[0]}</div><h3>{x[1]}</h3><p>{x[2]}</p></div>)}
    </div></section>

    <section className="shell cta"><div className="eyebrow">ABC Threads AI</div><h2>Stop copy. Start automating.</h2><p className="muted">Buat konten affiliate dan kirim ke Threads dari satu workflow.</p><Link href="/app" className="btn primary" style={{display:"inline-block",marginTop:18,textDecoration:"none"}}>Buka Dashboard →</Link></section>
    <footer className="footer"><div className="shell">© 2026 ABC Threads AI · MVP</div></footer>
  </main>
}
