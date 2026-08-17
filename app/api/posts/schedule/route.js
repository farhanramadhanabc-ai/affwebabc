import db from "../../../../lib/db";

export async function POST(req){
  try{
    const {text,scheduled_at,type="custom"} = await req.json();
    if(!text?.trim()) return Response.json({error:"Caption kosong."},{status:400});
    if(!scheduled_at) return Response.json({error:"Tanggal/jam schedule wajib diisi."},{status:400});
    const dt = new Date(scheduled_at);
    if(Number.isNaN(dt.getTime())) return Response.json({error:"Format jadwal tidak valid."},{status:400});
    if(dt.getTime() <= Date.now()) return Response.json({error:"Jadwal harus berada di masa depan."},{status:400});

    const row = db.prepare("INSERT INTO posts(type,text,status,scheduled_at) VALUES(?,?,?,?)")
      .run(type,text.trim(),"scheduled",dt.toISOString());
    return Response.json({ok:true,id:row.lastInsertRowid,scheduled_at:dt.toISOString()});
  }catch(e){
    return Response.json({error:e.message},{status:500});
  }
}
