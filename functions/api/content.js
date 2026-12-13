import {validSession,json} from "./_auth.js";
const defaults={
 profile:{name:"Giovanna Maia",bio:"Nascida em 2000, feita de curiosidade, referências aleatórias e vontade de criar coisas."},
 education:[],
 skills:[
  {category:"CREATIVE / STRATEGY",name:"Direção criativa & curadoria",description:"Pesquisa de referências, construção de conceitos e organização de experiências."},
  {category:"DIGITAL / PRODUCT",name:"Projetos digitais",description:"Estruturação de ideias, conteúdo, UX e desenvolvimento de experiências web."},
  {category:"TOOLS / TECH",name:"GitHub · Cloudflare · SQL",description:"Experimentação com repositórios, deploy, bancos de dados e ferramentas digitais."}
 ],
 social:[
  {platform:"Instagram",handle:"@gi.msl",url:"https://instagram.com/gi.msl",icon:"◎"},
  {platform:"TikTok",handle:"@gi.msl",url:"https://tiktok.com/@gi.msl",icon:"♫"}
 ],
 watchlist:[
  {title:"Dexter",type:"Série",status:"Favorito",note:"Um lugar especial no meu arquivo de cultura pop.",featured:true},
  {title:"Anime & animação",type:"Anime",status:"Favoritos",note:"Espaço para registrar o que estou assistindo."}
 ],
 dexter:{intro:"Um arquivo especial para uma das minhas séries favoritas. Miami à noite, personagens moralmente complicados, humor sombrio e teorias que merecem ficar registradas.",tags:["MIAMI / FL","CHARACTER FILES","THEORIES","FAVORITE SHOW"]}
};
export async function onRequestGet({env}) {
 try {
  const row=await env.DB.prepare("SELECT content_json FROM site_content WHERE id='main'").first();
  return json(row?JSON.parse(row.content_json):defaults);
 } catch(e) { return json(defaults); }
}
export async function onRequestPut({request,env}) {
 if(!await validSession(request,env)) return json({error:"Não autorizado."},401);
 let body; try{body=await request.json()}catch{return json({error:"JSON inválido."},400)}
 if(!body || typeof body!=="object" || JSON.stringify(body).length>100000) return json({error:"Conteúdo inválido ou muito grande."},400);
 const safe={profile:body.profile||defaults.profile,education:Array.isArray(body.education)?body.education:[],skills:Array.isArray(body.skills)?body.skills:[],social:Array.isArray(body.social)?body.social:[],watchlist:Array.isArray(body.watchlist)?body.watchlist:[],dexter:body.dexter||defaults.dexter};
 try{
  await env.DB.prepare("INSERT INTO site_content (id,content_json,updated_at) VALUES ('main',?,CURRENT_TIMESTAMP) ON CONFLICT(id) DO UPDATE SET content_json=excluded.content_json,updated_at=CURRENT_TIMESTAMP").bind(JSON.stringify(safe)).run();
  return json({ok:true,updatedAt:new Date().toISOString()});
 }catch(e){return json({error:"Banco D1 não configurado ou indisponível."},503)}
}
