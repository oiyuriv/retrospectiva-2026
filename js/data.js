/* =====================================================================
   RETROSPECTIVA 2026 — EDITE AQUI
   ---------------------------------------------------------------------
   Este é o único arquivo que você precisa mexer.

   • secoes: blocos da cerimônia, na ordem em que aparecem.
       tema: "ouro"  → visual dourado, fanfarra e confete
             "pior"  → visual verde-podre, trombone triste e chuva de tomates
       tipo: "momentos" → sequência de cenas (highlights), uma por vez
             "premios"  → categorias com indicados e vencedor

   • Em cada indicado ou momento use "emoji" OU "imagem".
       imagem: caminho da foto, ex.: "img/praia.jpg" (coloque a foto na pasta img/)

   • vencedor: a POSIÇÃO do vencedor na lista de indicados (1 = o primeiro).

   Os textos abaixo são exemplos: troque pelos seus!
   ===================================================================== */

window.RETRO = {
  titulo: "Retrospectiva",
  ano: "2026",
  subtitulo: "A Grande Premiação",
  apresentador: "oiyuriv",

  secoes: [
    {
      titulo: "Melhores Momentos",
      subtitulo: "Os highlights que fizeram 2026 valer a pena",
      tema: "ouro",
      tipo: "momentos",
      momentos: [
        { quando: "Janeiro",  titulo: "O primeiro mergulho do ano", descricao: "Começando 2026 do jeito certo.", emoji: "🌊" },
        { quando: "Março",    titulo: "Aquele aniversário",         descricao: "A festa que ninguém esquece.",    emoji: "🎂" },
        { quando: "Junho",    titulo: "Festa junina raiz",           descricao: "Quentão, quadrilha e pescaria.",  emoji: "🌽" },
        { quando: "Agosto",   titulo: "A grande conquista",          descricao: "Quando finalmente deu certo.",    emoji: "🏆" },
        { quando: "Outubro",  titulo: "O show do ano",               descricao: "Voz rouca por três dias.",        emoji: "🎤" },
        { quando: "Dezembro", titulo: "Fechando com chave de ouro",  descricao: "Gente boa, mesa cheia.",          emoji: "🎄" }
      ]
    },

    {
      titulo: "Os Prêmios",
      subtitulo: "As categorias oficiais de 2026",
      tema: "ouro",
      tipo: "premios",
      categorias: [
        {
          nome: "Melhor Momento do Ano",
          indicados: [
            { nome: "A viagem de julho",   descricao: "Sol, estrada e playlist", emoji: "🚗" },
            { nome: "O show do ano",       descricao: "Inesquecível",            emoji: "🎤" },
            { nome: "A grande conquista",  descricao: "Finalmente!",             emoji: "🏆" },
            { nome: "Aquele aniversário",  descricao: "Teve bolo e lágrima",     emoji: "🎂" }
          ],
          vencedor: 3
        },
        {
          nome: "Melhor Viagem",
          indicados: [
            { nome: "Praia",    descricao: "Pé na areia",      emoji: "🏖️" },
            { nome: "Serra",    descricao: "Frio e fondue",    emoji: "🏔️" },
            { nome: "Bate-volta", descricao: "Curto mas épico", emoji: "🛣️" }
          ],
          vencedor: 1
        },
        {
          nome: "Pessoa do Ano",
          descricao: "Quem esteve lá quando importava",
          indicados: [
            { nome: "Fulano",   descricao: "Parceiro de todas", emoji: "🧑" },
            { nome: "Ciclana",  descricao: "Conselhos de ouro", emoji: "👩" },
            { nome: "Beltrano", descricao: "Sempre topa",       emoji: "🧔" },
            { nome: "Você mesmo", descricao: "Sobreviveu a 2026", emoji: "🪞" }
          ],
          vencedor: 4
        },
        {
          nome: "Rolê do Ano",
          indicados: [
            { nome: "O churrasco",     descricao: "Durou 14 horas",     emoji: "🍖" },
            { nome: "O karaokê",       descricao: "Ninguém afinou",     emoji: "🎶" },
            { nome: "A noite do jogo", descricao: "Gritaria garantida", emoji: "⚽" }
          ],
          vencedor: 2
        },
        {
          nome: "Música do Ano",
          indicados: [
            { nome: "Aquela do verão",   descricao: "Tocou até cansar",   emoji: "🎧" },
            { nome: "A da viagem",       descricao: "Hino da estrada",    emoji: "📻" },
            { nome: "A da sofrência",    descricao: "Ouvida em loop",     emoji: "💔" }
          ],
          vencedor: 2
        }
      ]
    },

    {
      titulo: "Piores Momentos",
      subtitulo: "Nem tudo foram flores…",
      tema: "pior",
      tipo: "momentos",
      momentos: [
        { quando: "Fevereiro", titulo: "A gripe no Carnaval",     descricao: "Bloco? Só o de notas no sofá.", emoji: "🤧" },
        { quando: "Maio",      titulo: "O celular na privada",    descricao: "Arroz não salvou.",              emoji: "📱" },
        { quando: "Setembro",  titulo: "A segunda-feira infinita", descricao: "Durou umas três semanas.",       emoji: "😩" }
      ]
    },

    {
      titulo: "Os Anti-Prêmios",
      subtitulo: "Ninguém quer ganhar. Mas alguém vai.",
      tema: "pior",
      tipo: "premios",
      categorias: [
        {
          nome: "Maior Mico do Ano",
          indicados: [
            { nome: "O tombo na rua",     descricao: "Com plateia",           emoji: "🤸" },
            { nome: "Áudio no grupo errado", descricao: "Sem comentários",    emoji: "🎙️" },
            { nome: "Chamar a tia pelo nome errado", descricao: "Duas vezes", emoji: "😬" }
          ],
          vencedor: 2
        },
        {
          nome: "Pior Decisão do Ano",
          indicados: [
            { nome: "Cortar o cabelo sozinho", descricao: "Tesoura e coragem", emoji: "✂️" },
            { nome: "Só mais um episódio",     descricao: "Às 3h da manhã",    emoji: "📺" },
            { nome: "Comprar aquilo",          descricao: "Nunca usado",       emoji: "🛒" }
          ],
          vencedor: 1
        },
        {
          nome: "Maior Furada",
          indicados: [
            { nome: "O restaurante gourmet", descricao: "Saiu com fome",    emoji: "🍽️" },
            { nome: "O atalho do GPS",       descricao: "Estrada de terra", emoji: "🗺️" }
          ],
          vencedor: 2
        }
      ]
    }
  ],

  final: {
    titulo: "Obrigado, 2026",
    mensagem: "Que venha 2027 ✨"
  }
};
