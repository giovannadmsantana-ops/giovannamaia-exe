# giovanna.exe

Site pessoal Y2K + Frutiger Aero com conteúdo editável por painel privado.

## Cloudflare Pages — primeira configuração do painel

O site público funciona sem o banco, usando conteúdo de demonstração. Para habilitar o painel de edição:

1. Em **Workers & Pages → D1 SQL Database**, crie um banco chamado `giovanna-exe-content`.
2. Abra o banco, entre no **Console** e execute todo o conteúdo de `schema.sql`.
3. Em **Workers & Pages → giovannamaia-exe → Settings → Functions → D1 database bindings**, adicione:
   - Variable name: `DB`
   - Database: `giovanna-exe-content`
4. Em **Settings → Variables and Secrets**, adicione estes três valores como **Secrets** (não como variáveis públicas):
   - `ADMIN_PASSWORD_SALT`
   - `ADMIN_PASSWORD_HASH`
   - `SESSION_SECRET`
5. Para gerar os três valores, abra `https://giovannamaia-exe.pages.dev/admin/setup.html`. A ferramenta calcula o hash localmente no navegador; a senha não é enviada. Copie cada valor para o Secret de mesmo nome. Use uma senha forte com pelo menos 12 caracteres.
6. Salve e faça um novo deploy do Pages para aplicar as bindings e Secrets.

Depois, acesse `/admin/`, entre com sua senha e edite Formação, Hard skills, redes sociais, Watchlist e Dexter.exe. O conteúdo é salvo no D1 e carregado pelo site público.

## Segurança

- A senha não é armazenada em texto puro; é validada com PBKDF2-HMAC-SHA256 (310.000 iterações).
- A sessão é assinada no servidor e armazenada em cookie HttpOnly, Secure e SameSite=Strict.
- A API de gravação exige sessão válida.
- Nunca coloque senha, hash, salt ou SESSION_SECRET no repositório.
