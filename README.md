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
- Som de erro quando a nota está errada (dá pra desligar em Ajustes).

Estante de músicas, progresso e as unidades 9 a 14 chegam nas próximas versões (ver `docs/roadmap.md`).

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
