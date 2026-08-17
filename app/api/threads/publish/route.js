import db from "../../../../lib/db";
import {publishTextToThreads} from "../../../../lib/threads";

export async function POST(req){
  try{
    const {text,type="custom"} = await req.json();
    if(!text?.trim()) return Response.json({error:"Caption kosong."},{status:400});
    const row = db.prepare("INSERT INTO posts(type,text,status) VALUES(?,?,?)").run(type,text.trim(),"publishing");
    try{
      const result = await publishTextToThreads(text.trim());
      db.prepare("UPDATE posts SET status='published', threads_post_id=?, updated_at=CURRENT_TIMESTAMP WHERE id=?").run(result.id,row.lastInsertRowid);
      return Response.json({id:result.id,local_id:row.lastInsertRowid});
    }catch(e){
      db.prepare("UPDATE posts SET status='failed', error=?, updated_at=CURRENT_TIMESTAMP WHERE id=?").run(e.message,row.lastInsertRowid);
      throw e;
    }
  }catch(e){
    return Response.json({error:e.message},{status:500});
  }
}
