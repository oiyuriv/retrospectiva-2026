# 🏆 Retrospectiva 2026 — A Grande Premiação

Uma apresentação interativa no clima de cerimônia de premiação: cortinas, holofotes, rufar de tambores, envelope e confete. Tem **melhores momentos**, **categorias com indicados e vencedor**, **piores momentos** e os **anti-prêmios**.

## Como apresentar

Abra o `index.html` no navegador (Chrome ou Edge recomendados) e aperte **F** para tela cheia.

| Tecla | Ação |
|---|---|
| `Espaço`, `→`, `Enter` ou clique | Avança (revela o próximo indicado, abre o envelope…) |
| `←` | Volta um slide |
| `F` | Tela cheia |
| `M` | Liga/desliga o som |
| `Home` / `End` | Início / fim |

Em cada categoria, os indicados aparecem um por um. Depois de todos, o próximo avanço apaga as luzes: o holofote passeia pelos indicados ao som do rufar de tambores e para no vencedor.

## Como editar

Mexa **só** em [`js/data.js`](js/data.js):

- `secoes`: blocos da cerimônia, na ordem.
  - `tema: "ouro"` → dourado, fanfarra e confete · `tema: "pior"` → verde-podre, trombone triste e chuva de tomates 🍅
  - `tipo: "momentos"` → highlights, uma cena por vez · `tipo: "premios"` → categorias com indicados
- `vencedor`: posição do vencedor na lista (1 = primeiro).
- Fotos: coloque na pasta `img/` e use `imagem: "img/arquivo.jpg"` no lugar de `emoji`.

Não precisa instalar nada: é HTML, CSS e JavaScript puro, e o som é gerado pelo próprio navegador.
