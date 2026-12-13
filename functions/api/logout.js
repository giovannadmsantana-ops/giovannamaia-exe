import {json} from "./_auth.js";
export async function onRequestPost() {
  return json({ok:true},{status:200,headers:{"set-cookie":"gm_admin=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0"}});
}
