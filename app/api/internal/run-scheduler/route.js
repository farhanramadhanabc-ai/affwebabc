import db from "../../../../lib/db";
import {publishTextToThreads} from "../../../../lib/threads";

export async function POST(req){
  const auth = req.headers.get("authorization");
  if(process.env.CRON_SECRET && auth !== `Bearer ${process.env.CRON_SECRET}`)
    return Response.json({error:"Unauthorized"},{status:401});

  const due = db.prepare(`
    SELECT * FROM posts WHERE status='scheduled' AND scheduled_at <= ? ORDER BY scheduled_at ASC LIMIT 20
  `).all(new Date().toISOString());

  const results=[];
  for(const post of due){
    db.prepare("UPDATE posts SET status='publishing', updated_at=CURRENT_TIMESTAMP WHERE id=?").run(post.id);
    try{
      const result = await publishTextToThreads(post.text);
      db.prepare("UPDATE posts SET status='published', threads_post_id=?, error=NULL, updated_at=CURRENT_TIMESTAMP WHERE id=?").run(result.id,post.id);
      results.push({id:post.id,status:"published",threads_post_id:result.id});
    }catch(e){
      db.prepare("UPDATE posts SET status='failed', error=?, updated_at=CURRENT_TIMESTAMP WHERE id=?").run(e.message,post.id);
      results.push({id:post.id,status:"failed",error:e.message});
    }
  }
  return Response.json({processed:results.length,results});
}
