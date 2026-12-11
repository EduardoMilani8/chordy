// Trilha de lições do Chordy. Cada aula é uma sequência de passos tocados no modo espera:
// o app acende a tecla e só anda quando a nota certa é tocada.
//
// Como escrever os passos (separados por espaço):
//   E4          uma nota (Mi da oitava 4; o Dó central é C4)
//   E4:3        nota com o dedo (1 = polegar, 5 = mindinho)
//   C4+E4+G4    acorde (as notas podem vir juntas ou uma de cada vez)
//   G4~2        duração em tempos, só pro "Ouvir" (padrão 1; ~.5 = colcheia)
//   R~1         pausa (também só pro "Ouvir")
// quiz: true   a tecla certa fica escondida até o primeiro erro.
// O id de cada aula é o que fica salvo no celular: não trocar depois de publicado.
window.CHORDY_TRILHA = [
  {
    nome: 'Primeiros passos',
    aulas: [
      { id: 'do-central', nome: 'Dó central', bpm: 72,
        dica: 'O Dó fica logo à esquerda das duas teclas pretas. O do meio do teclado é o Dó central.',
        passos: 'C4 C4 C4 C4 C5 C4 C3 C4 C5 C3 C4~2' },
      { id: 'do-re-mi', nome: 'Dó, Ré e Mi', bpm: 80,
        dica: 'Polegar no Dó, indicador no Ré, médio no Mi.',
        passos: 'C4:1 D4:2 E4:3 D4:2 C4:1 C4:1 D4:2 E4:3 E4:3 D4:2 D4:2 C4:1~2' },
      { id: 'ate-o-sol', nome: 'Até o Sol', bpm: 80,
        dica: 'Anelar no Fá e mindinho no Sol. A mão fica parada, só os dedos se mexem.',
        passos: 'C4:1 D4:2 E4:3 F4:4 G4:5 G4:5 F4:4 E4:3 F4:4 G4:5 E4:3 D4:2 C4:1~2' },
      { id: 'la-si', nome: 'Lá e Si', bpm: 80,
        dica: 'Polegar no Sol. Depois dele vêm Lá e Si, e o Dó começa de novo.',
        passos: 'G4:1 A4:2 B4:3 C5:4 B4:3 A4:2 G4:1 A4:2 B4:3 C5:4 A4:2 G4:1~2' },
      { id: 'pretas', nome: 'Teclas pretas', bpm: 80,
        dica: 'Cada tecla preta é o sustenido (♯) da branca à esquerda dela.',
        passos: 'C4 C#4 D4 D#4 E4 F4 F#4 G4 G#4 A4 A#4 B4 C5~2' },
      { id: 'achar', nome: 'Achar as notas', bpm: 80, quiz: true,
        dica: 'A tecla certa só aparece se tu errar.',
        passos: 'E4 A4 C4 G4 D4 B4 F4 C5 A4 E4 G4 D4 F4 B4 C4~2' }
    ]
  },
  {
    nome: 'Mão direita',
    aulas: [
      { id: 'cinco-dedos', nome: 'Cinco dedos em Dó', bpm: 90,
        dica: 'Um dedo em cada tecla, do Dó ao Sol.',
        passos: 'C4:1 D4:2 E4:3 F4:4 G4:5 F4:4 E4:3 D4:2 C4:1 E4:3 G4:5 E4:3 C4:1~2' },
      { id: 'ode', nome: 'Ode à Alegria', bpm: 100,
        dica: 'Beethoven. A mão fica na posição de cinco dedos em Dó.',
        passos: 'E4:3 E4:3 F4:4 G4:5 G4:5 F4:4 E4:3 D4:2 C4:1 C4:1 D4:2 E4:3 E4:3~1.5 D4:2~.5 D4:2~2 ' +
                'E4:3 E4:3 F4:4 G4:5 G4:5 F4:4 E4:3 D4:2 C4:1 C4:1 D4:2 E4:3 D4:2~1.5 C4:1~.5 C4:1~2' },
      { id: 'brilha', nome: 'Brilha, brilha', bpm: 100,
        dica: 'Nas notas repetidas, solta a tecla e toca de novo.',
        passos: 'C4 C4 G4 G4 A4 A4 G4~2 F4 F4 E4 E4 D4 D4 C4~2 ' +
                'G4 G4 F4 F4 E4 E4 D4~2 G4 G4 F4 F4 E4 E4 D4~2 ' +
                'C4 C4 G4 G4 A4 A4 G4~2 F4 F4 E4 E4 D4 D4 C4~2' },
      { id: 'escala-do', nome: 'Escala de Dó', bpm: 80,
        dica: 'Depois do Mi, o polegar passa por baixo e cai no Fá. Na volta, o médio cruza por cima.',
        passos: 'C4:1 D4:2 E4:3 F4:1 G4:2 A4:3 B4:4 C5:5 B4:4 A4:3 G4:2 F4:1 E4:3 D4:2 C4:1~2' },
      { id: 'frei', nome: 'Frei Martinho', bpm: 100,
        dica: 'O Sol do fim é o de baixo, à esquerda do Dó central.',
        passos: 'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4~2 E4 F4 G4~2 ' +
                'G4~.5 A4~.5 G4~.5 F4~.5 E4 C4 G4~.5 A4~.5 G4~.5 F4~.5 E4 C4 ' +
                'C4 G3 C4~2 C4 G3 C4~2' }
    ]
  },
  {
    nome: 'Acordes',
    aulas: [
      { id: 'do-maior', nome: 'Dó maior', bpm: 80,
        dica: 'Dedos 1, 3 e 5. Pode tocar as três juntas ou uma de cada vez.',
        passos: 'C4:1 E4:3 G4:5 C4:1+E4:3+G4:5~2 C4:1 E4:3 G4:5 C4:1+E4:3+G4:5~2 ' +
                'C4:1+E4:3+G4:5 C4:1+E4:3+G4:5 C4:1+E4:3+G4:5~2' },
      { id: 'fa-e-sol', nome: 'Fá e Sol', bpm: 80,
        dica: 'O mesmo formato do Dó maior, só que a mão muda de lugar.',
        passos: 'F4:1 A4:3 C5:5 F4:1+A4:3+C5:5~2 G4:1 B4:3 D5:5 G4:1+B4:3+D5:5~2 ' +
                'C4:1+E4:3+G4:5~2 F4:1+A4:3+C5:5~2 G4:1+B4:3+D5:5~2 C4:1+E4:3+G4:5~4' },
      { id: 'la-menor', nome: 'Lá menor', bpm: 80,
        dica: 'Soa mais triste. Tem duas notas iguais às do Dó maior.',
        passos: 'A3:1 C4:3 E4:5 A3:1+C4:3+E4:5~2 C4:1+E4:3+G4:5~2 A3:1+C4:3+E4:5~2 ' +
                'C4:1+E4:3+G4:5~2 A3:1+C4:3+E4:5~4 A3:1 C4:3 E4:5 C4:3 A3:1+C4:3+E4:5~4' },
      { id: 'pop', nome: 'Progressão do pop', bpm: 72,
        dica: 'Dó, Sol, Lá menor e Fá: essa sequência aparece em centenas de músicas.',
        passos: 'C4:1+E4:3+G4:5~4 G3:1+B3:3+D4:5~4 A3:1+C4:3+E4:5~4 F3:1+A3:3+C4:5~4 ' +
                'C4:1+E4:3+G4:5~4 G3:1+B3:3+D4:5~4 A3:1+C4:3+E4:5~4 F3:1+A3:3+C4:5~4 ' +
                'C4:1+E4:3+G4:5~4 G3:1+B3:3+D4:5~4 A3:1+C4:3+E4:5~4 F3:1+A3:3+C4:5~4 C4:1+E4:3+G4:5~4' },
      { id: 'inversoes', nome: 'Inversões', bpm: 72,
        dica: 'Os mesmos acordes com a mão quase parada: só alguns dedos trocam de tecla.',
        passos: 'C4:1+E4:3+G4:5~4 B3:1+D4:2+G4:5~4 A3:1+C4:2+E4:4~4 A3:1+C4:2+F4:5~4 ' +
                'C4:1+E4:3+G4:5~4 B3:1+D4:2+G4:5~4 A3:1+C4:2+E4:4~4 A3:1+C4:2+F4:5~4 ' +
                'C4:1+E4:3+G4:5~4 B3:1+D4:2+G4:5~4 A3:1+C4:2+E4:4~4 A3:1+C4:2+F4:5~4 C4:1+E4:3+G4:5~4' }
    ]
  },
  // As próximas unidades precisam de tipos novos de exercício (ritmo no tempo, partitura).
  { nome: 'Ritmo', aulas: [] },
  { nome: 'Leitura', aulas: [] },
  { nome: 'Mão esquerda', aulas: [] },
  { nome: 'Duas mãos', aulas: [] },
  { nome: 'Tons e sustenidos', aulas: [] }
];
