# Ideias futuras — Giovanna.exe

## Mini game: ranking estilo fliperama

**Status:** ideia guardada; não implementar ainda.

### Conceito
Ao terminar uma partida, a pessoa pode registrar uma sigla de três caracteres (iniciais, letras e/ou números), como nos arcades clássicos. O jogo mostra a posição alcançada e permite consultar uma aba separada de ranking.

### Experiência desejada
- Tela de fim de partida com campo de 3 caracteres.
- Exibir a colocação da pontuação recém-feita.
- Aba/painel de ranking com as melhores pontuações.
- Visual inspirado em placares de fliperama dos anos 80/90, integrado à estética Y2K do Giovanna.exe.

### Implementação futura
Por enquanto, deixar o mini game como está. Não conectar serviços nem adicionar infraestrutura agora.
Quando formos implementar ranking compartilhado entre visitantes, avaliar persistência em banco de dados (por exemplo, Cloudflare D1 ou Supabase), validação de pontuação e proteção básica contra envios falsos. Até lá, um ranking local/demonstrativo pode servir para prototipar a interface.

### Critérios para retomar
- Definir se o ranking será global ou apenas local.
- Escolher a persistência (se necessária).
- Implementar o registro de 3 caracteres, a posição obtida e a aba de ranking.
