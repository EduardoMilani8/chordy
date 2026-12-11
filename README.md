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

Lições, estante de músicas e progresso chegam nas próximas versões.

## Instalar no celular

1. Abre o link do GitHub Pages no Chrome do Android.
2. Menu (⋮) › Adicionar à tela inicial › Instalar.
3. Liga o teclado no celular com o cabo USB-B e o adaptador OTG.

## Estrutura

Sem build: HTML, CSS e JavaScript puros.

- `index.html`: estrutura das telas e da barra de teclas.
- `styles.css`: estilo do guia visual (tinta, caneta azul, feltro vermelho).
- `app.js`: MIDI, tempo, streak, telas e backup.
- `sw.js` e `manifest.webmanifest`: o que faz virar app instalável e abrir sem internet.
- `tono/0.svg` a `tono/4.svg`: as cinco fases do Tono.

Pra testar no computador, no console: `chordy.simular(6)` cria 6 dias tocados, `chordy.evoluir(2)` mostra a animação da fase 2 e `chordy.zerar()` apaga tudo.
