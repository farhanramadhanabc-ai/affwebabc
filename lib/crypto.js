import crypto from "crypto";

function key(){
  const secret = process.env.MASTER_ENCRYPTION_KEY;
  if(!secret) throw new Error("MASTER_ENCRYPTION_KEY belum dikonfigurasi.");
  return crypto.createHash("sha256").update(secret).digest();
}

export function encrypt(text){
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key(), iv);
  const encrypted = Buffer.concat([cipher.update(text, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([iv, tag, encrypted]).toString("base64");
}

export function decrypt(payload){
  const data = Buffer.from(payload, "base64");
  const iv = data.subarray(0,12);
  const tag = data.subarray(12,28);
  const encrypted = data.subarray(28);
  const decipher = crypto.createDecipheriv("aes-256-gcm", key(), iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
}
