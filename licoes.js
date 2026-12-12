// Trilha de lições do Chordy. Cada aula é uma sequência de passos tocados no modo espera:
// o app acende a tecla e só anda quando a nota certa é tocada.
//
// Como escrever os passos (separados por espaço):
//   E4          uma nota (Mi da oitava 4; o Dó central é C4)
//   E4:3        nota com o dedo (1 = polegar, 5 = mindinho)
//   C3:5e E4:3d nota com o dedo e a mão (e = esquerda, d = direita)
//   C4+E4+G4    acorde (as notas podem vir juntas ou uma de cada vez; vale juntar as duas mãos)
//   G4~2        duração em tempos, pro "Ouvir" e o metrônomo (padrão 1; ~.5 = colcheia)
//   R~1         pausa (também só pro "Ouvir")
//   |           separa as frases de uma aula "de ouvido"
// Opções da aula:
//   quiz: true     a tecla certa fica escondida até o primeiro erro
//   ouvido: true   o app toca cada frase e tu repete de ouvido (a tecla aparece se errar)
//   metro: true    o metrônomo liga sozinho na primeira nota; compasso: 2, 3 ou 4 tempos (padrão 4)
//   cifra: true    o acorde aparece como cifra (G, Em, D...)
// O id de cada aula é o que fica salvo no celular: não trocar depois de publicado.
// Unidades 4 a 7 seguem a ordem do livro "Iniciação ao Teclado e Piano para Crianças"
// (Balzan e Pizzato, 2022); a 8 segue a ideia de tocar por cifra. As musiquinhas são nossas.
window.CHORDY_TRILHA = [
  {
    nome: 'Primeiros passos',
    aulas: [
      { id: 'do-central', nome: 'Dó central', bpm: 72,
        dica: 'O Dó fica logo à esquerda das duas teclas pretas. O do meio do teclado é o Dó central.',
        passos: 'C4:1 C4:1 C4:1 C4:1 C5:1 C4:1 C3:1 C4:1 C5:1 C3:1 C4:1~2' },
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
        passos: 'C4:1 C#4:3 D4:1 D#4:3 E4:1 F4:2 F#4:3 G4:1 G#4:3 A4:1 A#4:3 B4:1 C5:2~2' },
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
        dica: 'Nas notas repetidas, solta a tecla e toca de novo. No Lá, a mão abre um pouquinho.',
        passos: 'C4:1 C4:1 G4:4 G4:4 A4:5 A4:5 G4:4~2 F4:4 F4:4 E4:3 E4:3 D4:2 D4:2 C4:1~2 ' +
                'G4:5 G4:5 F4:4 F4:4 E4:3 E4:3 D4:2~2 G4:5 G4:5 F4:4 F4:4 E4:3 E4:3 D4:2~2 ' +
                'C4:1 C4:1 G4:4 G4:4 A4:5 A4:5 G4:4~2 F4:4 F4:4 E4:3 E4:3 D4:2 D4:2 C4:1~2' },
      { id: 'escala-do', nome: 'Escala de Dó', bpm: 80,
        dica: 'Depois do Mi, o polegar passa por baixo e cai no Fá. Na volta, o médio cruza por cima.',
        passos: 'C4:1 D4:2 E4:3 F4:1 G4:2 A4:3 B4:4 C5:5 B4:4 A4:3 G4:2 F4:1 E4:3 D4:2 C4:1~2' },
      { id: 'frei', nome: 'Frei Martinho', bpm: 100,
        dica: 'No fim, a mão desce: polegar no Sol de baixo, à esquerda do Dó central.',
        passos: 'C4:1 D4:2 E4:3 C4:1 C4:1 D4:2 E4:3 C4:1 E4:3 F4:4 G4:5~2 E4:3 F4:4 G4:5~2 ' +
                'G4:4~.5 A4:5~.5 G4:4~.5 F4:3~.5 E4:2 C4:1 G4:4~.5 A4:5~.5 G4:4~.5 F4:3~.5 E4:2 C4:1 ' +
                'C4:4 G3:1 C4:4~2 C4:4 G3:1 C4:4~2' }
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
  {
    nome: 'Mão esquerda',
    aulas: [
      { id: 'esq-do-si-la', mao: 'e', nome: 'Dó, Si e Lá', bpm: 80,
        dica: 'Mão esquerda, polegar no Dó central. Indicador no Si, médio no Lá.',
        passos: 'C4:1 B3:2 A3:3 B3:2 C4:1 C4:1 B3:2 A3:3 A3:3 B3:2 C4:1~2' },
      { id: 'esq-escada', mao: 'e', nome: 'Descendo a escada', bpm: 80,
        dica: 'Musiquinha só com Dó, Si e Lá.',
        passos: 'C4:1 B3:2 A3:3 R B3:2 B3:2 C4:1~2 C4:1 B3:2 A3:3 B3:2 C4:1 B3:2 A3:3~2' },
      { id: 'esq-ouvido-1', mao: 'e', nome: 'De ouvido: Dó, Si e Lá', bpm: 80, ouvido: true,
        dica: 'O app toca quatro notas. Toca igual, sem ver a tecla.',
        passos: 'C4 B3 C4 C4 | C4 B3 A3 A3 | A3 B3 C4 B3 | B3 A3 B3 C4' },
      { id: 'esq-sol', mao: 'e', nome: 'Mais o Sol', bpm: 80,
        dica: 'O anelar desce pro Sol. A mão continua parada.',
        passos: 'C4:1 B3:2 A3:3 G3:4 A3:3 B3:2 C4:1 G3:4 A3:3 G3:4 B3:2 G3:4 C4:1~2' },
      { id: 'esq-hot-cross', mao: 'e', nome: 'Hot Cross Buns', bpm: 90,
        dica: 'Cantiga inglesa, só com Si, Lá e Sol.',
        passos: 'B3:2 A3:3 G3:4~2 B3:2 A3:3 G3:4~2 G3:4~.5 G3:4~.5 G3:4~.5 G3:4~.5 A3:3~.5 A3:3~.5 A3:3~.5 A3:3~.5 B3:2 A3:3 G3:4~2' },
      { id: 'esq-fa', mao: 'e', nome: 'Mais o Fá', bpm: 80,
        dica: 'O mindinho vai no Fá. São cinco notas, do Dó central até o Fá.',
        passos: 'C4:1 B3:2 A3:3 G3:4 F3:5 G3:4 A3:3 B3:2 C4:1 F3:5 A3:3 C4:1 A3:3 F3:5~2' },
      { id: 'esq-valsinha', mao: 'e', nome: 'Valsinha da esquerda', bpm: 90, compasso: 3,
        dica: 'Em três tempos, como uma valsa.',
        passos: 'C4:1 A3:3 A3:3 B3:2 G3:4 G3:4 A3:3 F3:5 A3:3 C4:1~3 ' +
                'C4:1 A3:3 A3:3 B3:2 G3:4 G3:4 A3:3 B3:2 G3:4 F3:5~3' },
      { id: 'esq-ouvido-2', mao: 'e', nome: 'De ouvido: até o Fá', bpm: 80, ouvido: true,
        dica: 'Agora com as cinco notas da mão esquerda.',
        passos: 'C4 A3 G3 F3 | F3 G3 A3 C4 | C4 B3 A3 G3 | A3 G3 F3 G3' }
    ]
  },
  {
    nome: 'Uma mão de cada vez',
    aulas: [
      { id: 'meio-polegares', nome: 'Polegares no Dó', bpm: 80,
        dica: 'Os dois polegares no Dó central. A direita sobe até o Sol, a esquerda desce até o Fá.',
        passos: 'C4:1d D4:2d E4:3d F4:4d G4:5d C4:1e B3:2e A3:3e G3:4e F3:5e G4:5d F3:5e E4:3d A3:3e C4:1d~2' },
      { id: 'meio-pergunta', nome: 'Pergunta e resposta', bpm: 80, metro: true,
        dica: 'A direita pergunta, a esquerda responde. Tenta tocar junto com o metrônomo.',
        passos: 'C4:1d D4:2d E4:3d R C4:1e B3:2e A3:3e R E4:3d F4:4d G4:5d R A3:3e G3:4e F3:5e R ' +
                'G4:5d E4:3d C4:1d R F3:5e A3:3e C4:1e~2' },
      { id: 'meio-valsa', nome: 'Valsa das duas mãos', bpm: 90, metro: true, compasso: 3,
        dica: 'Três tempos: um, dois, três. O "um" do metrônomo é mais forte.',
        passos: 'C4:1d E4:3d G4:5d E4:3d~3 C4:1e A3:3e F3:5e A3:3e~3 G4:5d F4:4d E4:3d D4:2d~3 G3:4e A3:3e B3:2e C4:1d~3' },
      { id: 'meio-marcha', nome: 'Marcha', bpm: 90, metro: true, compasso: 2,
        dica: 'Dois tempos, como uma marcha: um, dois.',
        passos: 'C4:1d G4:5d C4:1e F3:5e E4:3d G4:5d A3:3e F3:5e D4:2d F4:4d B3:2e G3:4e C4:1d~2 C4:1e~2' },
      { id: 'meio-ouvido', nome: 'De ouvido: as duas mãos', bpm: 80, ouvido: true,
        dica: 'As notas vão do Fá ao Sol, com os polegares no Dó central.',
        passos: 'C4:d D4:d E4:d C4:d | C4:e B3:e A3:e C4:e | E4:d F4:d G4:d E4:d | C4:e A3:e F3:e A3:e' },
      { id: 'meio-parabens', nome: 'Parabéns a você', bpm: 90, compasso: 3,
        dica: 'As notas graves são da esquerda, as agudas da direita.',
        passos: 'G3:4e~.75 G3:4e~.25 A3:3e G3:4e C4:1d B3:2e~2 ' +
                'G3:4e~.75 G3:4e~.25 A3:3e G3:4e D4:2d C4:1d~2 ' +
                'G3:4e~.75 G3:4e~.25 G4:5d E4:3d C4:1d B3:2e A3:3e ' +
                'F4:4d~.75 F4:4d~.25 E4:3d C4:1d D4:2d C4:1d~3' },
      { id: 'meio-ode', nome: 'Ode à Alegria completa', bpm: 100,
        dica: 'Beethoven, agora inteira. O Sol grave do meio é da esquerda.',
        passos: 'E4:3d E4:3d F4:4d G4:5d G4:5d F4:4d E4:3d D4:2d C4:1d C4:1d D4:2d E4:3d E4:3d~1.5 D4:2d~.5 D4:2d~2 ' +
                'E4:3d E4:3d F4:4d G4:5d G4:5d F4:4d E4:3d D4:2d C4:1d C4:1d D4:2d E4:3d D4:2d~1.5 C4:1d~.5 C4:1d~2 ' +
                'D4:2d D4:2d E4:3d C4:1d D4:2d E4:3d~.5 F4:4d~.5 E4:3d C4:1d D4:2d E4:3d~.5 F4:4d~.5 E4:3d D4:2d C4:1d D4:2d G3:4e~2 ' +
                'E4:3d E4:3d F4:4d G4:5d G4:5d F4:4d E4:3d D4:2d C4:1d C4:1d D4:2d E4:3d D4:2d~1.5 C4:1d~.5 C4:1d~2' }
    ]
  },
  {
    nome: 'Duas mãos juntas',
    aulas: [
      { id: 'esq-posicao-do', nome: 'Esquerda em Dó', bpm: 80,
        dica: 'A mão esquerda desce uma oitava: mindinho no Dó, polegar no Sol.',
        passos: 'C3:5e D3:4e E3:3e F3:2e G3:1e F3:2e E3:3e D3:4e C3:5e E3:3e G3:1e E3:3e C3:5e~2' },
      { id: 'espelho', nome: 'Espelho', bpm: 70,
        dica: 'As duas mãos tocam a mesma nota, uma oitava de distância. Os dedos andam ao contrário.',
        passos: 'C3:5e+C4:1d D3:4e+D4:2d E3:3e+E4:3d F3:2e+F4:4d G3:1e+G4:5d F3:2e+F4:4d E3:3e+E4:3d D3:4e+D4:2d C3:5e+C4:1d ' +
                'E3:3e+E4:3d G3:1e+G4:5d E3:3e+E4:3d C3:5e+C4:1d~2' },
      { id: 'mary', nome: 'Mary had a little lamb', bpm: 90,
        dica: 'A esquerda toca junto só no começo de cada compasso.',
        passos: 'C3:5e+E4:3d D4:2d C4:1d D4:2d C3:5e+E4:3d E4:3d E4:3d~2 G3:1e+D4:2d D4:2d D4:2d~2 C3:5e+E4:3d G4:5d G4:5d~2 ' +
                'C3:5e+E4:3d D4:2d C4:1d D4:2d C3:5e+E4:3d E4:3d E4:3d E4:3d G3:1e+D4:2d D4:2d E4:3d D4:2d C3:5e+C4:1d~4' },
      { id: 'ode-baixo', nome: 'Ode à Alegria com baixo', bpm: 90,
        dica: 'Dó ou Sol na esquerda, no começo de cada compasso.',
        passos: 'C3:5e+E4:3d E4:3d F4:4d G4:5d G3:1e+G4:5d F4:4d E4:3d D4:2d C3:5e+C4:1d C4:1d D4:2d E4:3d G3:1e+E4:3d~1.5 D4:2d~.5 D4:2d~2 ' +
                'C3:5e+E4:3d E4:3d F4:4d G4:5d G3:1e+G4:5d F4:4d E4:3d D4:2d C3:5e+C4:1d C4:1d D4:2d E4:3d G3:1e+D4:2d~1.5 C4:1d~.5 C3:5e+C4:1d~2' },
      { id: 'jingle', nome: 'Jingle Bells', bpm: 110,
        dica: 'A esquerda toca Dó, Fá ou Sol no começo de cada compasso.',
        passos: 'C3:5e+E4:3d E4:3d E4:3d~2 C3:5e+E4:3d E4:3d E4:3d~2 C3:5e+E4:3d G4:5d C4:1d~1.5 D4:2d~.5 C3:5e+E4:3d~4 ' +
                'F3:2e+F4:4d F4:4d F4:4d~1.5 F4:4d~.5 C3:5e+F4:4d E4:3d E4:3d E4:3d~.5 E4:3d~.5 G3:1e+E4:3d D4:2d D4:2d E4:3d G3:1e+D4:2d~2 G4:5d~2 ' +
                'C3:5e+E4:3d E4:3d E4:3d~2 C3:5e+E4:3d E4:3d E4:3d~2 C3:5e+E4:3d G4:5d C4:1d~1.5 D4:2d~.5 C3:5e+E4:3d~4 ' +
                'F3:2e+F4:4d F4:4d F4:4d~1.5 F4:4d~.5 C3:5e+F4:4d E4:3d E4:3d E4:3d~.5 E4:3d~.5 G3:1e+G4:5d G4:5d F4:4d D4:2d C3:5e+C4:1d~4' }
    ]
  },
  {
    nome: 'Posição de Sol',
    aulas: [
      { id: 'pos-sol', nome: 'Posição de Sol', bpm: 80,
        dica: 'A mão direita sobe: polegar no Sol, mindinho no Ré.',
        passos: 'G4:1 A4:2 B4:3 C5:4 D5:5 C5:4 B4:3 A4:2 G4:1 B4:3 D5:5 B4:3 G4:1~2' },
      { id: 'pos-sol-ouvido', nome: 'De ouvido: posição de Sol', bpm: 80, ouvido: true,
        dica: 'As notas vão do Sol ao Ré.',
        passos: 'G4 A4 B4 G4 | B4 A4 G4 G4 | D5 C5 B4 A4 | G4 B4 D5 G4' },
      { id: 'lightly-row', nome: 'Lightly Row', bpm: 100,
        dica: 'Cantiga alemã. A mão fica na posição de Sol o tempo todo.',
        passos: 'D5:5 B4:3 B4:3~2 C5:4 A4:2 A4:2~2 G4:1 A4:2 B4:3 C5:4 D5:5 D5:5 D5:5~2 ' +
                'D5:5 B4:3 B4:3~2 C5:4 A4:2 A4:2~2 G4:1 B4:3 D5:5 D5:5 G4:1~4 ' +
                'A4:2 A4:2 A4:2 A4:2 A4:2 B4:3 C5:4~2 B4:3 B4:3 B4:3 B4:3 B4:3 C5:4 D5:5~2 ' +
                'D5:5 B4:3 B4:3~2 C5:4 A4:2 A4:2~2 G4:1 B4:3 D5:5 D5:5 G4:1~4' },
      { id: 'sol-baixo', nome: 'Lightly Row com baixo', bpm: 90,
        dica: 'Esquerda em Dó: o polegar toca Sol e o dedo 4 toca Ré.',
        passos: 'G3:1e+D5:5d B4:3d B4:3d~2 D3:4e+C5:4d A4:2d A4:2d~2 G3:1e+G4:1d A4:2d B4:3d C5:4d G3:1e+D5:5d D5:5d D5:5d~2 ' +
                'G3:1e+D5:5d B4:3d B4:3d~2 D3:4e+C5:4d A4:2d A4:2d~2 G3:1e+G4:1d B4:3d D5:5d D5:5d G3:1e+G4:1d~4' },
      { id: 'do-e-sol', nome: 'Do Dó pro Sol', bpm: 80,
        dica: 'A mão troca de lugar: do Dó pro Sol e de volta. O Sol fica nas duas posições.',
        passos: 'C4:1 D4:2 E4:3 F4:4 G4:5~2 G4:1 A4:2 B4:3 C5:4 D5:5~2 D5:5 C5:4 B4:3 A4:2 G4:1~2 G4:5 F4:4 E4:3 D4:2 C4:1~2' }
    ]
  },
  {
    nome: 'Tocar por cifra',
    aulas: [
      { id: 'cifra-g-d', nome: 'Sol e Ré', bpm: 70, cifra: true,
        dica: 'G é Sol e D é Ré. Os dois acordes ficam pertinho: a mão quase não anda.',
        passos: 'G4:1+B4:3+D5:5~4 A4:1+D5:3+F#5:5~4 G4:1+B4:3+D5:5~4 A4:1+D5:3+F#5:5~4 G4:1+B4:3+D5:5~2 A4:1+D5:3+F#5:5~2 G4:1+B4:3+D5:5~4' },
      { id: 'cifra-c', nome: 'Dó (C)', bpm: 70, cifra: true,
        dica: 'C é Dó: tirando o Sol do lugar, só dois dedos sobem.',
        passos: 'G4:1+B4:3+D5:5~4 G4:1+C5:3+E5:5~4 G4:1+B4:3+D5:5~4 A4:1+D5:3+F#5:5~4 G4:1+B4:3+D5:5~4 G4:1+C5:3+E5:5~4 A4:1+D5:3+F#5:5~4 G4:1+B4:3+D5:5~4' },
      { id: 'cifra-menores', nome: 'Mi menor e Lá menor', bpm: 70, cifra: true,
        dica: 'O "m" da cifra quer dizer menor: Em é Mi menor, Am é Lá menor.',
        passos: 'G4:1+B4:3+D5:5~4 G4:1+B4:2+E5:5~4 A4:1+C5:3+E5:5~4 A4:1+D5:3+F#5:5~4 G4:1+B4:2+E5:5~4 A4:1+C5:3+E5:5~4 A4:1+D5:3+F#5:5~4 G4:1+B4:3+D5:5~4' },
      { id: 'cifra-baixo', nome: 'Baixo na esquerda', bpm: 70, cifra: true,
        dica: 'A esquerda toca a nota que dá nome ao acorde, dobrada: mindinho e polegar.',
        passos: 'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4 C3:5e+C4:1e+G4:1d+C5:3d+E5:5d~4 D3:5e+D4:1e+A4:1d+D5:3d+F#5:5d~4 G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4 ' +
                'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4 C3:5e+C4:1e+G4:1d+C5:3d+E5:5d~4 D3:5e+D4:1e+A4:1d+D5:3d+F#5:5d~4 G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4' },
      { id: 'cifra-pop', nome: 'G, D, Em, C', bpm: 70, cifra: true,
        dica: 'A progressão do pop, agora em Sol e com baixo.',
        passos: 'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4 D3:5e+D4:1e+A4:1d+D5:3d+F#5:5d~4 E3:5e+E4:1e+G4:1d+B4:2d+E5:5d~4 C3:5e+C4:1e+G4:1d+C5:3d+E5:5d~4 ' +
                'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4 D3:5e+D4:1e+A4:1d+D5:3d+F#5:5d~4 E3:5e+E4:1e+G4:1d+B4:2d+E5:5d~4 C3:5e+C4:1e+G4:1d+C5:3d+E5:5d~4 ' +
                'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4 D3:5e+D4:1e+A4:1d+D5:3d+F#5:5d~4 E3:5e+E4:1e+G4:1d+B4:2d+E5:5d~4 C3:5e+C4:1e+G4:1d+C5:3d+E5:5d~4 ' +
                'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4' },
      { id: 'cifra-g-em-am-d', nome: 'G, Em, Am, D', bpm: 70, cifra: true,
        dica: 'Outra sequência clássica, que gira e volta pro Sol.',
        passos: 'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4 E3:5e+E4:1e+G4:1d+B4:2d+E5:5d~4 A2:5e+A3:1e+A4:1d+C5:3d+E5:5d~4 D3:5e+D4:1e+A4:1d+D5:3d+F#5:5d~4 ' +
                'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4 E3:5e+E4:1e+G4:1d+B4:2d+E5:5d~4 A2:5e+A3:1e+A4:1d+C5:3d+E5:5d~4 D3:5e+D4:1e+A4:1d+D5:3d+F#5:5d~4 ' +
                'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4 E3:5e+E4:1e+G4:1d+B4:2d+E5:5d~4 A2:5e+A3:1e+A4:1d+C5:3d+E5:5d~4 D3:5e+D4:1e+A4:1d+D5:3d+F#5:5d~4 ' +
                'G2:5e+G3:1e+G4:1d+B4:3d+D5:5d~4' }
    ]
  },
  // Próximas unidades (ver docs/roadmap.md): precisam de tipos novos de exercício.
  { nome: 'Ritmo no tempo', aulas: [] },
  { nome: 'Leitura', aulas: [] },
  { nome: 'Sustenidos e tons', aulas: [] },
  { nome: 'Escalas com as duas mãos', aulas: [] },
  { nome: 'Peças clássicas', aulas: [] },
  { nome: 'Cifra com ritmo', aulas: [] }
];
