# Chordy: roadmap

Atualizado em 11/12/2026. O que já está no app, o que falta e em que ordem. As regras de produto e o guia visual ficam no `CLAUDE.md`.

## Feito

### Versão 1

- Teclado pelo cabo (Web MIDI) com o tecladinho de status no topo, e tela de como ligar o teclado.
- Tempo tocado (começa na primeira nota, pausa depois de 60 s parado), meta diária de 5 min a 2 h.
- Streak com congelamento (ganha 1 a cada 7 dias, guarda até 2, usa sozinho).
- Tono com 5 fases e pop-up de evolução.
- Notas (Tocar livre): nota e acorde ao vivo, teclado na tela que segue o que é tocado.
- Ajustes: meta, nomes Dó Ré Mi / C D E, backup.

### Versão 2 (11/12/2026)

- **Lições:** trilha em 8 unidades. As unidades 1 a 3 têm 16 aulas: Primeiros passos (6), Mão direita (5) e Acordes (5). Cada aula abre quando a anterior é feita.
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

## Falta, em ordem

1. **Lições, unidades 4 a 8.**
   - 4 Ritmo: precisa de um modo novo, "no tempo", com metrônomo, que avalie se a nota veio cedo, certa ou atrasada. Figuras: semínima, mínima e semibreve; contar 1-2-3-4.
   - 5 Leitura: mostrar a nota na pauta (clave de sol) em vez do nome. Exercício "ler a nota e tocar".
   - 6 Mão esquerda: clave de fá, baixo com a esquerda e acorde com a direita. O modo espera já serve: é só escrever as aulas em `licoes.js`.
   - 7 Duas mãos: peças simples, com a nota da esquerda e a da direita no mesmo passo. O modo espera já serve.
   - 8 Tons e sustenidos: Sol maior (Minueto em Sol), Ré maior, Mi maior. O modo espera já serve.
   - Peças de domínio público ainda não usadas: Für Elise, Minueto em Sol, Greensleeves, Cânone, Prelúdio em Dó, Gymnopédie e Sonata ao Luar. Estão escritas no protótipo Piano com Claude (link no `CLAUDE.md`).
2. **Músicas (Estante)**, desenho em `docs/design/estante.png`.
   - Duas prateleiras: "Focando agora" e "Já sei tocar".
   - Capa do álbum: pegar pelo link do Spotify ou usar uma foto escolhida no celular.
   - "+ Música" importa MIDI. O parser está no protótipo. Escolher a faixa (só melodia, mão direita ou tudo) e o trecho.
   - Praticar uma música na mesma tela da lição tocando.
   - Exemplo do desenho: Walk of Life (Dire Straits).
3. **Progresso**, desenho em `docs/design/progresso.png`.
   - Horas da semana em barras.
   - Notas tocadas, acerto (`hits`/`misses`, já salvos), lições feitas e músicas que já sei.
   - Fases do Tono já alcançadas.
4. **Animações caprichadas** em todas as telas.
5. **Lembrete:** notificação no horário escolhido e aviso de streak em risco. O difícil é notificar com o app fechado e sem servidor: ver o que o Chrome do Android permite.
6. **Capítulos da história** depois do dia 100 (`docs/historia.md`).

## Ideias do documento de funcionalidades, ainda sem desenho

- Missões diárias e XP; missão do mês; conquistas; resumo da semana; calendário estilo GitHub.
- Modo férias (pausar a streak de propósito).
- Teste de nível pra pular unidades; teste de leitura mensal com gráfico.
- Prática de músicas: velocidade (50, 75, 100%), repetir trecho, mãos separadas, metrônomo, notas caindo ou partitura.
- Exercícios "de ouvido" e teoria sem teclado.
- Timbre sugerido por música (ex.: órgão no Walk of Life).

## Decisões pequenas pra rever se incomodar

- Tocar na aula que já está selecionada começa ela direto.
- A tela fica acesa sempre que o teclado está ligado, não só na lição.
- A fila de notas mostra só o nome ("Dó Dó Dó"). Com o mapa já dá pra ver a oitava; se fizer falta, mostrar a oitava pequena embaixo.

## Como publicar

Desenvolver numa branch, testar e passar pro `main`: o GitHub Pages publica o `main`. No celular, fechar o app de vez e abrir de novo (às vezes duas vezes).
