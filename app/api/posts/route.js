import db from "../../../lib/db";
export async function GET(){
  const posts = db.prepare("SELECT * FROM posts ORDER BY id DESC LIMIT 100").all();
  return Response.json({posts});
}
