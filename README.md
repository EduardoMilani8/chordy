# Chordy

App pessoal pra aprender teclado todo dia, com o Tono, uma nota musical que evolui com a streak.

Funciona no Chrome do Android como app instalável (PWA), lendo o teclado (Casio CTK-3500) pelo cabo USB com adaptador OTG, via Web MIDI.

## Versão 1

- Conecta o teclado pelo cabo e mostra o status no topo (colorido = conectado).
- Conta o tempo tocado: o relógio corre enquanto tu toca e pausa depois de 60 s sem nenhuma nota.
- Meta diária ajustável de 5 min a 2 h. O dia só conta pra streak quando a meta é cumprida inteira.
- Streak com congelamento: ganha 1 a cada 7 dias seguidos, guarda até 2. Se faltar um dia, ele é usado sozinho.
- O Tono muda de fase nos dias 7, 30, 60 e 100, com um pop-up de evolução.
- Tela de Notas: mostra a nota e o acorde que tu tá tocando. Também tem teclado na tela.
- Dados salvos só no celular, com backup (exportar e importar um arquivo).

## Versão 2

- Lições: trilha com 16 aulas em 3 unidades (Primeiros passos, Mão direita, Acordes), uma abrindo depois da outra.
- Lição tocando no modo espera: a tecla certa acende no teclado da tela e a lição só anda quando tu toca a nota certa no teclado de verdade (ou na tela).
- "Ouvir" toca o resto da aula no próprio teclado.
- Fim da lição com acerto, erros, tempo e recorde.
- Card "Continuar" no Início, direto pra próxima aula.
- Tela fica acesa enquanto o teclado está ligado.

## Versão 3

- Mais 31 aulas, nas unidades 4 a 8: Mão esquerda, Uma mão de cada vez, Duas mãos juntas, Posição de Sol e Tocar por cifra. As unidades 4 a 7 seguem a ordem do livro "Iniciação ao Teclado e Piano para Crianças" (Balzan e Pizzato).
- Exercício de ouvido: o app toca a frase e tu repete sem ver a tecla.
- Metrônomo na lição.
- Mãozinha ao lado do card mostrando a mão e o dedo de cada nota.
- Som de erro quando a nota está errada, no teclado ou no celular (dá pra escolher ou desligar em Ajustes).
- Tela de Progresso: horas da semana, notas tocadas, acerto, lições feitas e as fases do Tono.

Próximos: Estante de músicas, a história do Tono com os personagens e as aulas com professores (ver `docs/roadmap.md`).

## Como as aulas ensinam

As aulas seguem o caminho que os métodos de piano pra iniciante costumam usar: começar por uma nota só e ir somando aos poucos, sempre tocando algo de verdade. A ordem das unidades 4 a 7 vem do livro **"Iniciação ao Teclado e Piano para Crianças"** (Renan Balzan e Michelle Pizzato, IFRS, 2022, licença aberta). A unidade 8 vem da ideia de **tocar por cifra** da apostila "Aprenda sua 1ª Música no Teclado" (Ramon Tessmann). Algumas ferramentas vieram de apps como Flowkey, Skoove, Simply Piano e Duolingo.

### As regras do método

1. **Uma coisa nova por vez.** Cada aula traz uma nota, um dedo ou uma ideia nova; todo o resto tu já conheces.
2. **Aprendeu, já toca uma musiquinha.** Logo depois da nota nova vem uma melodia curta que usa só as notas que tu já sabes. As musiquinhas são do Chordy; não copiamos as do livro.
3. **A mão fica parada numa posição.** Cada dedo cuida de uma tecla (posição de Dó, de Fá, de Sol). A mãozinha ao lado do card mostra qual mão e qual dedo: 1 é o polegar, 5 é o mindinho. Só depois a mão aprende a mudar de lugar.
4. **Uma mão, depois a outra, depois as duas.** Primeiro a direita, depois a esquerda sozinha, depois as duas revezando, e por último as duas juntas.
5. **Ouvido junto com o dedo.** Nas aulas de ouvido, o app toca uma frase e tu repetes sem ver a tecla. Assim o som fica ligado à tecla.
6. **Pulso e compasso.** O metrônomo ajuda a sentir o tempo em 2 (marcha), 3 (valsa) e 4 tempos.
7. **Sem pressa: o app espera.** No modo espera, a lição só anda quando tu tocas a nota certa. O erro faz um som e mostra a tecla; não tem castigo. Dá pra ouvir antes (Ouvir), recomeçar e repetir quantas vezes quiser.
8. **Músicas conhecidas como recompensa.** No fim de cada unidade aparecem melodias que tu já conheces, todas de domínio público: Ode à Alegria, Parabéns a você, Jingle Bells, Brilha brilha.
9. **Acordes do jeito que se usa.** Os acordes ficam pertinho um do outro, pra mão quase não andar, e a esquerda faz o baixo. É o jeito de acompanhar música pela cifra (G, D, Em, C).
10. **Pouco e todo dia.** Aulas curtas, de 1 a 3 minutos, uma abrindo depois da outra, com meta diária e streak, no estilo do Duolingo.

### O caminho

| Unidade | O que se aprende | De onde vem |
| --- | --- | --- |
| 1 Primeiros passos | Achar o Dó central, as notas brancas e as pretas | Métodos de iniciante (posição de Dó) |
| 2 Mão direita | Cinco dedos em Dó, primeiras músicas, escala de Dó | Métodos de iniciante |
| 3 Acordes | Dó, Fá, Sol, Lá menor e a progressão do pop | Skoove, Simply Piano |
| 4 Mão esquerda | Posição de Fá, descendo do Dó central: Dó-Si-Lá, depois Sol, depois Fá | Livro, capítulos 4 a 6 |
| 5 Uma mão de cada vez | Polegares no Dó central, mãos revezando, compassos de 2, 3 e 4 | Livro, capítulo 7 |
| 6 Duas mãos juntas | Esquerda na posição de Dó, melodia com baixo | Livro, capítulo 8 |
| 7 Posição de Sol | A direita muda de lugar | Livro, capítulo 9 |
| 8 Tocar por cifra | G, C, D, Em, Am com baixo na esquerda | Apostila do Tessmann |

## Instalar no celular

1. Abre o link do GitHub Pages no Chrome do Android.
2. Menu (⋮) › Adicionar à tela inicial › Instalar.
3. Liga o teclado no celular com o cabo USB-B e o adaptador OTG.

## Estrutura

Sem build: HTML, CSS e JavaScript puros.

- `index.html`: estrutura das telas e da barra de teclas.
- `styles.css`: estilo do guia visual (tinta, caneta azul, feltro vermelho).
- `licoes.js`: a trilha de lições (unidades, aulas e notas).
- `app.js`: MIDI, tempo, streak, telas, lições e backup.
- `sw.js` e `manifest.webmanifest`: o que faz virar app instalável e abrir sem internet.
- `tono/0.svg` a `tono/4.svg`: as cinco fases do Tono.

Pra testar no computador, no console: `chordy.simular(6)` cria 6 dias tocados, `chordy.evoluir(2)` mostra a animação da fase 2, `chordy.aulas(5)` marca 5 aulas como feitas e `chordy.zerar()` apaga tudo.
