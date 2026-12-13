import {verifyPassword,makeSession,json} from "./_auth.js";
export async function onRequestPost({request,env}) {
  if (!env.ADMIN_PASSWORD_HASH || !env.ADMIN_PASSWORD_SALT || !env.SESSION_SECRET) return json({error:"Admin ainda não configurado no Cloudflare."},503);
  const body=await request.json().catch(()=>({}));
  if (typeof body.password!=="string" || body.password.length<1 || body.password.length>256) return json({error:"Informe a senha."},400);
  if (!await verifyPassword(body.password,env)) return json({error:"Senha incorreta."},401);
  const token=await makeSession(env);
  return json({ok:true},{status:200,headers:{"set-cookie":`gm_admin=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=604800`}});
}
