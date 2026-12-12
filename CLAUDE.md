# Chordy: contexto do projeto

App pessoal do Eduardo pra aprender teclado todo dia, no estilo Duolingo, com um mascote (o Tono) que evolui com a streak. É só pra uso próprio: sem conta, sem login, sem servidor.

Responder e escrever sempre em português do Brasil (textos do app, commits, comentários).

## Commits

- O autor dos commits é o Eduardo, não o Claude. Use o `git config` dele (no computador dele isso já vem certo). Se precisar definir na mão: `Eduardo Milani <175561191+EduardoMilani8@users.noreply.github.com>`.
- Termine cada mensagem de commit com a linha de coautoria:
  `Co-Authored-By: Claude <noreply@anthropic.com>`
- Mensagens curtas, em português, no imperativo ("Adiciona tela de lições").
- O primeiro commit (versão 1) saiu com o Claude como autor por engano. Não precisa reescrever o histórico.

## Hardware e plataforma

- Teclado: **Casio CTK-3500**, 61 teclas (MIDI 36 a 96). Tem porta USB-B (USB-MIDI class compliant). Não tem Wi-Fi nem Bluetooth.
- Celular: **Xiaomi Android**, com adaptador OTG (USB-C). O teclado liga direto no celular pelo cabo.
- O app é um **PWA** publicado no **GitHub Pages**: https://eduardomilani8.github.io/chordy/ (branch `main`, pasta raiz). Instala pelo Chrome › Adicionar à tela inicial.
- Leitura do teclado pela **Web MIDI API** (`navigator.requestMIDIAccess`). Só funciona no Chrome/Edge; iPhone/Safari não têm.
- No computador o Eduardo usa **Ubuntu** e o navegador **Brave**.

## Código

Sem build e sem dependências: HTML, CSS e JavaScript puros, pra publicar direto no Pages.

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Topo (logo + tecladinho de status), as 5 telas, barra de teclas e a camada de pop-ups |
| `styles.css` | Todo o estilo, seguindo o guia visual. Inclui as animações (entrada das telas, Tono respirando, pop-up de evolução) |
| `licoes.js` | A trilha: unidades e aulas (notas, mão e dedo, acordes, durações, frases de ouvido). O formato dos passos e as opções de cada aula estão explicados no topo do arquivo |
| `app.js` | Tudo num IIFE: dados, datas, MIDI, som do teclado da tela, contagem de tempo, streak, telas, lições (modo espera), folhas, backup, gestos |
| `sw.js` | Service worker: rede primeiro (sempre conferindo com o servidor, por causa do cache de 10 min do GitHub Pages), cache quando sem internet. Ao mudar arquivos, subir a versão em `CACHE` |
| `manifest.webmanifest` | Nome, ícones, cores, modo standalone |
| `tono/0.svg` a `tono/4.svg` | As 5 fases do Tono (gerados a partir do desenho aprovado; não editar à mão sem conferir o visual) |
| `icons/` | Ícones do app (192, 512, maskable, apple-touch), gerados de `icon.svg` (só o tecladinho, sem a faixa de baixo). Ao trocar, mudar o nome (`-v3`, `-v4`...) pro celular baixar de novo |
| `docs/design/` | Imagens das telas aprovadas: usar como referência ao construir as próximas |
| `docs/historia.md` | Roteiro dos capítulos da história depois do dia 100 |
| `docs/roadmap.md` | O que já foi feito, o que falta e em que ordem. Atualizar ao terminar cada parte |

Pra testar no computador, no console do navegador: `chordy.simular(6)` cria 6 dias tocados, `chordy.evoluir(2)` mostra o pop-up da fase 2, `chordy.aulas(5)` marca as 5 primeiras aulas como feitas, `chordy.dados` mostra os dados, `chordy.zerar()` apaga tudo. Dá pra simular o teclado trocando `navigator.requestMIDIAccess` por um falso (ver o teste com Playwright no histórico).

### Dados (localStorage, chave `chordy-v1`)

```json
{
  "v": 1,
  "settings": { "goalMin": 15, "names": "latin", "erro": "teclado" },
  "days": { "2026-12-11": { "sec": 540, "done": false, "frozen": false } },
  "freezes": 1,
  "earned": [7],
  "record": 23,
  "lastPhase": 1,
  "notes": 4210,
  "seenConnect": true,
  "lessons": { "do-central": { "best": 92, "plays": 2, "done": "2026-12-11" } },
  "hits": 120,
  "misses": 9
}
```

- `settings.erro`: onde toca o som de erro nas lições: `"teclado"` (padrão; sem o campo ou `true` dos dados antigos também), `"celular"` ou `false` (desligado).
- `lessons` usa o `id` da aula (em `licoes.js`) como chave: nunca trocar o id de uma aula publicada. `hits`/`misses` somam as notas certas e erradas de todas as lições (pro acerto do Progresso).
- Datas sempre no **horário local** (`keyOf(new Date())`), nunca `toISOString`.
- Ao mudar o formato, manter compatibilidade com o que já está salvo (o Eduardo já usa o app). Backup em Ajustes exporta/importa esse JSON.

## Regras do produto (decididas com o Eduardo)

- **Tempo tocado:** só conta com o teclado conectado (ou o teclado da tela). Começa na primeira nota e pausa depois de 60 s sem nenhuma nota.
- **Meta diária:** de 5 min a 2 h, escolhida numa barrinha de arrastar em Ajustes (sem marcações embaixo). O dia só conta pra streak quando a meta é cumprida **inteira**. Mudar a meta só vale a partir do dia seguinte: o dia de hoje continua com a meta antiga (ainda não implementado, ver `docs/roadmap.md`).
- **Streak:** dias seguidos com meta cumprida. Se quebra, volta a zero e o recorde fica salvo.
- **Congelamento:** ganha 1 a cada 7 dias seguidos, guarda no máximo 2. Se faltar 1 ou 2 dias, ele é usado sozinho ao abrir o app. Também dá pra usar manualmente no card da streak.
- **Tono (mascote):** uma nota musical que evolui com a streak:
  - Dia 1: Semibreve (só a cabeça, dormindo)
  - Dia 7: Semínima (ganha haste e sapatinhos)
  - Dia 30: Colcheia (primeira bandeirinha, braços, pernas)
  - Dia 60: Semicolcheia (segunda bandeirinha, acena)
  - Dia 100: Maestro (forma final, gravata-borboleta e batuta)
  - O corpo é **sempre azul**. Vermelho só nos detalhes. Traço "misto": contorno firme, sombra lisa com risquinhos e um tremido leve.
  - Ao subir de fase abre um pop-up com animação, por cima de qualquer tela; ao fechar, o Tono novo fica no lugar. Textos do pop-up: título + só os dias ("7 dias"), sem o nome da fase.
  - Depois do dia 100: capítulos da história (ver `docs/historia.md`). Ainda não implementados.
- **Lições:** trilha em ordem; cada aula abre quando a anterior é feita (dá pra repetir as feitas). Modo espera: a tecla certa acende e a música só anda com a nota certa; acorde pode vir junto ou nota por nota. Terminar a aula conta como feita, com o melhor acerto salvo. Aula `quiz` esconde a tecla até o primeiro erro. Aula `ouvido` toca cada frase sozinha e o aluno repete sem ver a tecla (aparece se errar). "Ouvir" toca no próprio teclado (MIDI out) quando ele está ligado, senão no som do celular. Metrônomo opcional na lição (liga sozinho nas aulas `metro`). Cada passo mostra a mão e o dedo (mãozinha ao lado do card). Nota errada faz um som curto de erro: no teclado (MIDI out, canal 16, som Square Lead) se ele estiver ligado, senão no celular; Ajustes escolhe Teclado, Celular ou Desligado. O app ignora o canal 16 na entrada, pra o eco do som de erro não contar como nota.
- **Método das lições:** unidades 4 a 7 seguem a ordem do livro "Iniciação ao Teclado e Piano para Crianças" (Balzan e Pizzato, licença aberta): uma nota nova por vez, musiquinhas só com as notas conhecidas, ditado de ouvido, mão esquerda na posição de Fá, mãos alternando antes de juntas. A unidade 8 segue a ideia de tocar por cifra (acorde na direita, baixo dobrado na esquerda). As musiquinhas são nossas; não copiar exercícios dos livros.
- **Tela acesa:** enquanto o teclado está ligado ou numa lição (Wake Lock), pra tela não apagar no meio da prática.
- **Onde o Tono aparece:** card da streak (tela inicial), folha da streak, pop-up de evolução, Progresso (só as fases já alcançadas). **Não** aparece na lição tocando nem na tela de conectar o teclado. Não colocar ele em tudo.
- **Textos:** pouco texto. Se dá pra entender sem a frase, a frase sai. O Eduardo pediu várias vezes pra tirar frases de apoio.

## Guia visual (ver `docs/design/guia-visual.png`)

- Ideia: caneta azul no papel, com o feltro vermelho do piano. Nada de cara de IA (sem degradê, brilho, emoji, sombras borradas).
- Cores: tinta `#1B1E33` (texto, bordas, barra), caneta azul `#2F3FD0` (ação, feito, ativo), feltro `#A3262A` (faixa do teclado, streak, detalhes do Tono), papel `#F6F6F9` (fundo), branco `#FFFFFF` (cards), azul claro `#EEF0FF` (selecionado, fundo do Tono), lápis `#5A5E78` (texto secundário), apagado `#D9DBE6` (vazio, bloqueado).
- Fonte: **Archivo** (800 títulos 28/22, 700 cards 18/16, 400 texto 14–15, teclas 11).
- Bordas 2px de tinta, cantos 8px. Sombra só sólida (`0 4px 0 tinta`) no que é tocável e importante.
- Topo: "CHORDY." + tecladinho à direita (colorido = conectado, cinza = desconectado).
- Barra de baixo: um teclado. Faixa vermelha (feltro) em cima, teclas brancas com ícone e nome (Progresso, Notas, Lições, Músicas), teclas pretas entre elas, e a casinha do Início num círculo saltando no meio. Tela aberta = tecla azul "afundada". Deslizar pro lado troca de tela, na ordem Progresso, Notas, Início, Lições, Músicas.
- O Eduardo quer **animações bonitas em todas as telas** (entrada dos cards, transições, comemorações), simples mas caprichadas.

## Telas

Feitas na versão 1: Início (streak com Tono, semana em bolinhas, barra da meta de hoje, card escuro "Continuar" com a próxima aula (v2), Tocar livre, link pra Ajustes), folha da Streak (fase do Tono, atual/recorde, calendário do mês, congelamentos), Notas (nota/acorde ao vivo, teclado de 2 oitavas que segue o que é tocado, 3 notas), Conectar o teclado, Ajustes (meta, nomes Dó Ré Mi / C D E, backup), pop-up de evolução.

Feitas na versão 2:

- **Lições** (`licoes.png`): unidades em lista; a aberta mostra as aulas (feita, selecionada com play, bloqueada) e o botão "Começar"; futuras cinzas com cadeado. Tocar de novo na aula selecionada também começa. Trilha: 1 Primeiros passos, 2 Mão direita, 3 Acordes, 4 Mão esquerda, 5 Uma mão de cada vez, 6 Duas mãos juntas, 7 Posição de Sol, 8 Tocar por cifra, 9 Ritmo no tempo, 10 Leitura, 11 Sustenidos e tons, 12 Escalas com as duas mãos, 13 Peças clássicas, 14 Cifra com ritmo. Unidades 1 a 8 têm aulas (47 no total); a 9 em diante aparece como "Chega na próxima versão".
- **Lição tocando** (`licao-tocando.png`): tela cheia sem a barra de baixo; X + barra de progresso; dica curta que some na primeira nota; card com a próxima nota (ou acorde) e o dedo; fila de 5; certas/erros/tempo; Ouvir e Recomeçar; teclado que desliza sozinho pra região das próximas notas (tecla certa azul, a seguinte com faixa azul-clara embaixo, erro pisca vermelho) e, em cima dele, o mapa das 61 teclas em miniatura com um quadro no pedaço visível, pra saber qual oitava é. Dó central marcado com um pontinho vermelho nos dois e escrito "Dó central" no card. Botão voltar do Android fecha a lição.
- **Na versão 3:** unidades 4 a 8 (31 aulas: Mão esquerda, Uma mão de cada vez, Duas mãos juntas, Posição de Sol, Tocar por cifra), exercício de ouvido, metrônomo, mãozinhas com o dedo, cifra (G, Em...), som de erro. O teclado da lição mostra mais teclas quando as duas mãos tocam longe. Unidades 9 a 14 aparecem com cadeado (plano em `docs/roadmap.md`).
- **Progresso** (`progresso.png`, versão 3): horas da semana em barras (hoje com borda tracejada; tocar na barra mostra os minutos), 4 números que sobem ao abrir (notas tocadas, acerto, lições feitas, músicas que já sei), fases do Tono já alcançadas (`lastPhase`).
- **Fim da lição:** check azul com raios e notinhas caindo, "Lição feita!" (ou "Unidade completa!"), acerto/erros/tempo, "Novo recorde" quando melhora, Continuar (abre direto a próxima aula da trilha; o X volta pra lista) e Repetir. Sem o Tono.

Desenhadas e ainda por fazer (imagens em `docs/design/`):

- **Estante** (`estante.png`, aba Músicas): substitui a antiga meta de 10 músicas. Duas prateleiras: "Focando agora" e "Já sei tocar". Cada música com a capa do álbum (ver como pegar pelo link do Spotify; alternativa: foto escolhida no celular) e botão "+ Música" pra importar MIDI/MusicXML.
- **Lembrete:** notificação no horário escolhido e aviso de streak em risco. Ficou fora da v1 (precisa de notificação com o app fechado).

## Músicas e direitos autorais

O app não traz melodias de músicas com direitos autorais. As lições usam exercícios e peças de domínio público (Ode à Alegria, Für Elise, Minueto em Sol, Brilha brilha, Greensleeves, Cânone, Prelúdio em Dó, Gymnopédie, Sonata ao Luar). As músicas do Eduardo entram importando arquivos MIDI que ele baixa (ex.: MuseScore). Progressões de acordes podem ser usadas.

## Material de referência (claude.ai, do Eduardo)

- Canvas com todas as telas e o Tono: https://claude.ai/artifact/T4znsELdY8BQWkeAYm5HkN
- Documento de funcionalidades: https://claude.ai/artifact/Cu2PiwVJ5N3X4kQYBdooD3
- Roteiro da história: https://claude.ai/artifact/1eDFRKry87f5doEC31g3cH
- Protótipo anterior (Piano com Claude), com parser de MIDI e modo espera já prontos pra reaproveitar: https://claude.ai/artifact/5TfzVgAsUEMe4Ur1Vtqrz8

## Próximos passos

Ver `docs/roadmap.md` (o que foi feito, o que falta e em que ordem). Ordem combinada: 1) Estante de músicas (com ferramentas de prática), 2) história com os personagens, 3) aulas com professores. As lições das unidades 9 a 14 entram quando o Eduardo terminar a unidade 8. Depois: lembrete, animações, missões e XP.
