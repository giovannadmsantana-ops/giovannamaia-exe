-- Run this in the giovanna-exe-content D1 database.
CREATE TABLE IF NOT EXISTS site_content (
  id TEXT PRIMARY KEY NOT NULL,
  content_json TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO site_content (id, content_json) VALUES ('main', '{
  "profile":{"name":"Giovanna Maia","bio":"Nascida em 2000, feita de curiosidade, referências aleatórias e vontade de criar coisas."},
  "education":[],
  "skills":[
    {"category":"CREATIVE / STRATEGY","name":"Direção criativa & curadoria","description":"Pesquisa de referências, construção de conceitos e organização de experiências."},
    {"category":"DIGITAL / PRODUCT","name":"Projetos digitais","description":"Estruturação de ideias, conteúdo, UX e desenvolvimento de experiências web."},
    {"category":"TOOLS / TECH","name":"GitHub · Cloudflare · SQL","description":"Experimentação com repositórios, deploy, bancos de dados e ferramentas digitais."}
  ],
  "social":[
    {"platform":"Instagram","handle":"@gi.msl","url":"https://instagram.com/gi.msl","icon":"◎"},
    {"platform":"TikTok","handle":"@gi.msl","url":"https://tiktok.com/@gi.msl","icon":"♫"}
  ],
  "watchlist":[
    {"title":"Dexter","type":"Série","status":"Favorito","note":"Um lugar especial no meu arquivo de cultura pop.","featured":true},
    {"title":"Anime & animação","type":"Anime","status":"Favoritos","note":"Espaço para registrar o que estou assistindo."}
  ],
  "dexter":{"intro":"Um arquivo especial para uma das minhas séries favoritas. Miami à noite, personagens moralmente complicados, humor sombrio e teorias que merecem ficar registradas.","tags":["MIAMI / FL","CHARACTER FILES","THEORIES","FAVORITE SHOW"]}
}') ;