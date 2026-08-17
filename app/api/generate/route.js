import db from "../../../lib/db";
import {decrypt} from "../../../lib/crypto";

function cleanJson(text){
  return text.replace(/^```json\s*/i,"").replace(/^```\s*/,"").replace(/\s*```$/,"").trim();
}

export async function POST(req){
  try{
    const {url,style,count=5} = await req.json();
    if(!url?.trim()) return Response.json({error:"Masukkan link produk atau brief."},{status:400});

    const settings = db.prepare("SELECT * FROM settings WHERE id=1").get();
    if(!settings.api_key_enc)
      return Response.json({error:"Masukkan Gemini API key di Settings terlebih dahulu."},{status:400});

    const apiKey = decrypt(settings.api_key_enc);
    const model = settings.ai_model || "gemini-2.5-flash";
    const n = Math.max(3, Math.min(5, Number(count)||5));

    const prompt = `Kamu adalah copywriter affiliate Indonesia khusus Threads.
Buat ${n} variasi posting Threads yang benar-benar berbeda dari input berikut.

URL/brief: ${url}
Gaya utama: ${style}

Gunakan angle berbeda seperti curiosity, casual recommendation, problem-solution, storytelling, dan FOMO yang tidak menyesatkan.
Jangan mengarang harga, diskon, stok, rating, spesifikasi, manfaat, atau klaim produk yang tidak diberikan.
Bahasa Indonesia natural seperti pengguna Threads, bukan iklan kaku.
Kembalikan JSON valid saja dalam format:
{"variations":[{"label":"Curiosity","text":"..."},{"label":"Storytelling","text":"..."}]}`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const r = await fetch(endpoint,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        contents:[{role:"user",parts:[{text:prompt}]}],
        generationConfig:{
          temperature:1,
          responseMimeType:"application/json"
        }
      })
    });

    const data = await r.json();
    if(!r.ok) throw new Error(data?.error?.message || "Gemini request gagal.");
    const text = data?.candidates?.[0]?.content?.parts?.map(x=>x.text||"").join("") || "";
    if(!text) throw new Error("Gemini tidak mengembalikan konten.");

    const parsed = JSON.parse(cleanJson(text));
    return Response.json({variations:(parsed.variations||[]).slice(0,n)});
  }catch(e){
    return Response.json({error:e.message},{status:500});
  }
}
