# Chordy: roadmap

Atualizado em 12/12/2026. O que já está no app, o que falta e em que ordem. As regras de produto e o guia visual ficam no `CLAUDE.md`.

## Feito

### Versão 1

- Teclado pelo cabo (Web MIDI) com o tecladinho de status no topo, e tela de como ligar o teclado.
- Tempo tocado (começa na primeira nota, pausa depois de 60 s parado), meta diária de 5 min a 2 h.
- Streak com congelamento (ganha 1 a cada 7 dias, guarda até 2, usa sozinho).
- Tono com 5 fases e pop-up de evolução.
- Notas (Tocar livre): nota e acorde ao vivo, teclado na tela que segue o que é tocado.
- Ajustes: meta, nomes Dó Ré Mi / C D E, backup.

### Versão 2 (11/12/2026)

- **Lições:** trilha em ordem, cada aula abre quando a anterior é feita. Unidades 1 a 3, com 16 aulas: Primeiros passos (6), Mão direita (5) e Acordes (5).
- **Lição tocando:**
  - modo espera: a lição só anda com a nota ou o acorde certo;
  - dedo indicado no card;
  - teclado que desliza sozinho, com o mapa das 61 teclas em cima e o Dó central marcado;
  - aula "quiz", que esconde a tecla até o primeiro erro;
  - Ouvir toca a aula no próprio teclado (testado no CTK-3500: funciona);
  - Recomeçar.
- **Fim da lição:** acerto, erros, tempo e "Novo recorde". O Continuar abre direto a próxima aula; o Repetir refaz a mesma.
- **Início:** card "Continuar", que vai direto pra próxima aula.
- **Tela acesa** enquanto o teclado está ligado ou numa lição.
- **Voltar do Android** fecha a lição.
- **Atualizações** chegam na hora: o service worker sempre confere com o servidor.

### Versão 3 (12/12/2026)

- **Unidades 4 a 8, com 31 aulas.** As unidades 4 a 7 seguem a ordem do livro "Iniciação ao Teclado e Piano para Crianças" (Renan Balzan e Michelle Pizzato, 2022, licença aberta, [infolivros.org](https://infolivros.org/livros-pdf-gratis/temas-varios/aprender-a-tocar-piano/)): uma nota nova por vez, cada uma com musiquinhas, ditado de ouvido e compassos de 2, 3 e 4 tempos. A unidade 8 segue a ideia de tocar por cifra da apostila "Aprenda sua 1ª Música no Teclado" (Ramon Tessmann): acorde na direita, baixo dobrado na esquerda.
  - 4 Mão esquerda (8): posição de Fá; Dó-Si-Lá, depois Sol, depois Fá; Hot Cross Buns; valsinha; duas aulas de ouvido.
  - 5 Uma mão de cada vez (7): polegares no Dó central; pergunta e resposta; valsa (3 tempos) e marcha (2 tempos) com metrônomo; ouvido; Parabéns a você; Ode à Alegria completa.
  - 6 Duas mãos juntas (5): esquerda em Dó; espelho; Mary had a little lamb, Ode à Alegria e Jingle Bells com baixo.
  - 7 Posição de Sol (5): posição nova; ouvido; Lightly Row (com e sem baixo); trocar do Dó pro Sol.
  - 8 Tocar por cifra (6): G, D, C, Em, Am perto um do outro; baixo na esquerda; as progressões G-D-Em-C e G-Em-Am-D.
- **Exercício de ouvido:** o app toca a frase sozinho, o card mostra "?", e a tecla aparece se tu errares.
- **Metrônomo** na lição, com o "um" do compasso mais forte. Liga sozinho nas aulas de compasso.
- **Duas mãos:** cada nota pode ter a mão (esquerda/direita) e o dedo; o card mostra "esq. Dó (5) · dir. Mi (3)". O teclado mostra mais teclas quando as mãos tocam longe uma da outra.
- **Cifra:** nas aulas de cifra, o acorde aparece como G, Em, D...
- **Mãozinhas:** ao lado do card aparece a mão que toca (esquerda à esquerda, direita à direita), com o dedo pintado de azul. As aulas antigas ganharam os dedos que faltavam.
- **Som de erro:** um "tuc" curto quando a nota está errada, no teclado (ou no celular, se o teclado não estiver ligado). Ajustes escolhe Teclado, Celular ou Desligado.
- **Progresso** (desenho em `docs/design/progresso.png`): horas da semana em barras (tocar numa barra mostra os minutos do dia), notas tocadas, acerto, lições feitas, músicas que já sei (0 até a Estante existir) e as fases do Tono já alcançadas. Tudo anima ao abrir.
- **Ícone** sem a faixa escura de baixo: na abertura do app, o Android mostrava um pedaço dela como uma barra preta solta.

## Onde estamos nas lições

Em 12/12/2026 as aulas vão só até a **unidade 8** (47 aulas). O Eduardo está fazendo as aulas e testando, e estava na unidade 2. Quando ele terminar a unidade 8, combinamos de:

1. Ver com ele como foram as aulas: o que ficou fácil, difícil, confuso ou faltando.
2. Decidir se precisa de mais aulas e como seguir (o plano das unidades 9 a 14 abaixo é só um ponto de partida).
3. Pesquisar mais e buscar mais material (outros PDFs, métodos, como os apps ensinam) antes de montar as próximas.

## Falta, em ordem

Ordem combinada com o Eduardo em 12/12/2026: primeiro a Estante, depois a história, depois os professores. As lições novas entram quando ele terminar a unidade 8.

**Conversar primeiro (antes de mexer no resto):** o Eduardo quer conversar sobre as **aulas de ouvido**, a começar pela "De ouvido: Dó, Si e Lá" (terceira aula da unidade 4, a primeira de ouvir e repetir). Perguntar o que achou e o que mudar antes de fazer as próximas. As outras aulas de ouvido: "De ouvido: até o Fá" (unidade 4), "De ouvido: as duas mãos" (unidade 5) e "De ouvido: posição de Sol" (unidade 7).

0. **Ajuste na meta diária (antes da Estante)**, pedido do Eduardo em 12/12/2026. Hoje dá pra baixar a meta no meio do dia e fechar o dia na hora (ele tinha meta de 1 h, estava com 40 min, trocou a meta pra 40 min e o dia contou). Regra nova: **mudar a meta só vale a partir do dia seguinte**; o dia de hoje continua com a meta que tinha quando começou.
   - Como fazer: cada dia guarda a meta dele (`days[dia].goal`) na primeira vez que é usado; o dia fecha comparando com essa meta, não com a de Ajustes. Ao mudar a meta em Ajustes, o dia de hoje fica com a antiga.
   - Tirar a parte de Ajustes que fecha o dia na hora quando a meta nova é menor que o tempo já tocado.
   - Em Ajustes, avisar em poucas palavras que a meta nova vale a partir de amanhã.
   - Manter compatível com os dados já salvos (dias antigos sem `goal` usam a meta de Ajustes).
1. **Músicas (Estante)**, desenho em `docs/design/estante.png`.
   - Duas prateleiras: "Focando agora" e "Já sei tocar".
   - Capa do álbum: pegar pelo link do Spotify ou usar uma foto escolhida no celular.
   - "+ Música" importa MIDI. O parser está no protótipo Piano com Claude. Escolher a faixa (só melodia, mão direita ou tudo) e o trecho.
   - Praticar uma música na mesma tela da lição tocando, com **ferramentas de prática** (ideia do Flowkey): velocidade do Ouvir (50, 75, 100%), repetir um trecho, escolher a mão.
   - O Progresso passa a contar as "músicas que já sei".
   - Exemplo do desenho: Walk of Life (Dire Straits).
2. **História com os personagens** (`docs/historia.md`).
   - Desenhar os personagens novos no estilo do Tono: Mi (semínima lavanda), Sol (colcheia amarela), Ré (semibreve pequena) e Fermata. Hoje só o Tono tem desenho (`tono/`).
   - 9 capítulos, do dia 125 ao 500, com 3 cenas animadas cada, num pop-up como o de evolução.
   - Cada capítulo visto fica salvo no Progresso, pra assistir de novo.
3. **Aulas com professores (modo professor)**, ideia do Eduardo.
   - Escolher um professor com personalidade: um mais brabo, um mais leve, um mais de boa.
   - Ele reage ao que tu tocas, na lição e no fim: quando erras, quando acertas, quando emendas uma sequência sem erro, quando terminas a aula.
   - Começar com frases curtas prontas pra cada personalidade e cada situação; depois, pensar em respostas geradas na hora.
   - Manter a regra de pouco texto: uma frase por vez, sem atrapalhar a lição.
4. **Lições, unidades 9 a 14**, quando o Eduardo terminar a unidade 8 (ver "Onde estamos nas lições"). Os nomes já aparecem na trilha, com cadeado. É só um ponto de partida:
   - 9 **Ritmo no tempo:** modo novo em que a música anda sozinha e o app avalia se a nota veio cedo, certa ou atrasada (como Yousician e Simply Piano). Figuras: semínima, mínima, semibreve, colcheia, pausa. Exercício de batucar o ritmo numa tecla só. O metrônomo já existe.
   - 10 **Leitura:** a nota aparece na pauta em vez do nome. Ir aos poucos, como os três estilos do Yousician: primeiro pauta com o nome, depois só a pauta. Clave de sol, depois clave de fá. Ler por intervalo (como o Skoove Beginner 3).
   - 11 **Sustenidos e tons:** escala de Sol com Fá♯, Minueto em Sol, Ré maior, armadura de clave.
   - 12 **Escalas com as duas mãos:** escala de Dó com as duas mãos, passagem do polegar nas duas, aquecimentos curtos de Hanon (domínio público).
   - 13 **Peças clássicas:** Für Elise (começo), Minueto em Sol, Prelúdio em Dó, Greensleeves, Cânone, Gymnopédie e Sonata ao Luar, em versões simples com as duas mãos. As melodias estão no protótipo Piano com Claude.
   - 14 **Cifra com ritmo:** levadas de acompanhamento (baixo + acorde, arpejo, valsa, balada), como no Flowkey e nas "batidas" da apostila do Tessmann. Mais acordes: F, Bm, sétimas.
5. **Lembrete:** notificação no horário escolhido ("Hora de tocar!") e aviso de streak em risco à noite, se a meta do dia não foi feita. O difícil: o app não tem servidor, e o Android só deixa notificar com o app fechado se alguém de fora mandar um "push". Ideia pra estudar: uma tarefa agendada no próprio GitHub (Actions) manda o push todo dia, e o service worker decide se mostra o aviso (precisa guardar se a meta do dia foi feita num lugar que ele consiga ler, como o IndexedDB).
6. **Animações caprichadas** em todas as telas.
7. **Missões diárias e XP:** no documento de funcionalidades estavam marcadas pra primeira versão, mas nunca foram desenhadas. Desenhar antes de fazer (onde aparecem, quais missões, o que o XP mede).
8. **Aulas de timbres (bônus)**, ideia do Eduardo: quando terminar todas as lições, destravam aulas pra tocar com os outros sons (tones) do CTK-3500, cada aula pensada pra um timbre: guitarra, bateria (cada tecla é uma peça), órgão, sanfona, sintetizador "lead" (o som do piseiro, tipo Barões da Pisadinha), cordas.
   - Pesquisar: a lista de tones e o mapa da bateria no manual do CTK-3500 (site da Casio), como se toca cada estilo no teclado (levada de bateria, solo de lead, acompanhamento de órgão), e como os apps ensinam isso.
   - Ver se o app consegue trocar o tone do teclado sozinho pelo cabo (MIDI "program change"), pra aula já começar com o som certo; se não, a aula diz o número do tone pra escolher no teclado.
9. **Gravar e ouvir o que tocou**, ideia do Eduardo (ver depois): apertar "gravar", tocar, parar e escutar.
   - No app: gravar as notas que chegam pelo cabo (com o tempo de cada uma) e tocar de volta no próprio teclado (como o Ouvir) ou no celular. Dá pra guardar as gravações e talvez exportar como arquivo MIDI.
   - Onde fica o botão: decidir com o Eduardo (ele falou em Ajustes; a tela Tocar livre também é uma opção).
   - No teclado: o CTK-3500 tem função de gravar. Ver no manual da Casio como usar e explicar pro Eduardo em poucos passos.

## De onde vêm as ideias

| Fonte | O que usamos |
| --- | --- |
| Livro "Iniciação ao Teclado e Piano para Crianças" | Uma nota nova por vez, musiquinhas com só as notas conhecidas, ditado de ouvido, posição de Dó e de Fá, as duas mãos alternando antes de juntas |
| Apostila "Aprenda sua 1ª Música no Teclado" | Tocar por cifra: acordes perto um do outro, baixo dobrado na esquerda |
| [Flowkey](https://flowkey.com/) | Modo espera (já temos), câmera lenta, repetir trecho, escolher a mão, curso de acompanhamento |
| [Skoove](https://www.pianodreamers.com/skoove-review/) | Cada conceito logo aplicado numa música; depois duas mãos e posições novas, intervalos, acordes e armaduras |
| [Yousician](https://support.yousician.com/hc/en-us/articles/204697992-How-the-piano-syllabus-works) | Missões que misturam músicas e treinos curtos; partitura em três estilos, do mais fácil ao mais difícil |

## Ideias do documento de funcionalidades, ainda sem desenho

- Missões diárias e XP; missão do mês; conquistas; resumo da semana; calendário estilo GitHub.
- Modo férias (pausar a streak de propósito).
- Teste de nível pra pular unidades; teste de leitura mensal com gráfico.
- Notas caindo ou partitura, à escolha.
- Teoria sem teclado (perguntas rápidas pra fazer fora de casa).
- Timbre sugerido por música (ex.: órgão no Walk of Life).

## Decisões pequenas pra rever se incomodar

- Tocar na aula que já está selecionada começa ela direto.
- A tela fica acesa sempre que o teclado está ligado, não só na lição.
- A fila de notas mostra só o nome ("Dó Dó Dó"). Com o mapa já dá pra ver a oitava; se fizer falta, mostrar a oitava pequena embaixo.
- Nas aulas de ouvido, um erro já mostra a tecla certa.

## Como publicar

Desenvolver numa branch, testar e passar pro `main`: o GitHub Pages publica o `main`. No celular, fechar o app de vez e abrir de novo (às vezes duas vezes).
