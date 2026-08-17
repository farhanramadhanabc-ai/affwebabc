export async function publishTextToThreads(text){
  const token = process.env.THREADS_ACCESS_TOKEN;
  const userId = process.env.THREADS_USER_ID;
  if(!token || !userId) throw new Error("THREADS_ACCESS_TOKEN / THREADS_USER_ID belum dikonfigurasi.");

  const createUrl = new URL(`https://graph.threads.net/v1.0/${userId}/threads`);
  createUrl.searchParams.set("media_type","TEXT");
  createUrl.searchParams.set("text",text);
  createUrl.searchParams.set("access_token",token);

  const create = await fetch(createUrl,{method:"POST"});
  const container = await create.json();
  if(!create.ok) throw new Error(container?.error?.message || "Gagal membuat Threads container.");

  const publishUrl = new URL(`https://graph.threads.net/v1.0/${userId}/threads_publish`);
  publishUrl.searchParams.set("creation_id",container.id);
  publishUrl.searchParams.set("access_token",token);

  const publish = await fetch(publishUrl,{method:"POST"});
  const result = await publish.json();
  if(!publish.ok) throw new Error(result?.error?.message || "Gagal publish Threads.");

  return result;
}
