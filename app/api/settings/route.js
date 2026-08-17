import db from "../../../lib/db";
import {encrypt} from "../../../lib/crypto";

export async function GET(){
  const s = db.prepare("SELECT ai_provider, ai_model, api_key_enc FROM settings WHERE id=1").get();
  return Response.json({
    ai_provider:s.ai_provider,
    ai_model:s.ai_model,
    has_api_key:Boolean(s.api_key_enc)
  });
}

export async function POST(req){
  try{
    const {ai_provider, ai_model, api_key} = await req.json();
    const current = db.prepare("SELECT api_key_enc FROM settings WHERE id=1").get();
    const enc = api_key?.trim() ? encrypt(api_key.trim()) : current.api_key_enc;
    db.prepare(`
      UPDATE settings SET ai_provider=?, ai_model=?, api_key_enc=?, updated_at=CURRENT_TIMESTAMP WHERE id=1
    `).run(ai_provider || "gemini", ai_model || "gpt-4o-mini", enc);
    return Response.json({ok:true});
  }catch(e){
    return Response.json({error:e.message},{status:500});
  }
}
