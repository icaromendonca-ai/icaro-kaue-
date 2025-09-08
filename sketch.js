let inputIdade;
let botaoVerificar;
let textoRecomendacao;
let containerPrincipal;
let botaoTrocarPagina;
let capaFilme;
let idadeUsuario;
let generoEscolhido;

let paginaAtual = 'inicio'; // 'inicio', 'quiz'

function setup() {
  createCanvas(800, 600);
  
  // Criar container principal
  containerPrincipal = createDiv('');
  containerPrincipal.style('position', 'absolute');
  containerPrincipal.style('top', '50%');
  containerPrincipal.style('left', '50%');
  containerPrincipal.style('transform', 'translate(-50%, -50%)');
  containerPrincipal.style('text-align', 'center');
  containerPrincipal.style('background-color', 'rgba(255, 255, 255, 0.9)');
  containerPrincipal.style('padding', '30px');
  containerPrincipal.style('border-radius', '15px');
  containerPrincipal.style('box-shadow', '0 8px 32px rgba(0, 0, 0, 0.1)');
  containerPrincipal.style('backdrop-filter', 'blur(10px)');
  containerPrincipal.style('min-width', '400px');
  containerPrincipal.style('font-family', 'Arial, sans-serif');

  atualizarPagina();
}

function draw() {
  // Criar um fundo gradiente
  for (let i = 0; i <= height; i++) {
    let inter = map(i, 0, height, 0, 1);
    let c = lerpColor(color(135, 206, 250), color(25, 25, 112), inter);
    stroke(c);
    line(0, i, width, i);
  }
  
  // Adicionar estrelas no fundo
  fill(255, 255, 255, 150);
  noStroke();
  for (let i = 0; i < 50; i++) {
    let x = random(width);
    let y = random(height);
    ellipse(x, y, random(1, 3));
  }
}

function atualizarPagina() {
  containerPrincipal.html('');

  if (paginaAtual === 'inicio') {
    mostrarPaginaInicio();
  } else if (paginaAtual === 'quiz') {
    mostrarPaginaQuiz();
  }
}

function mostrarPaginaInicio() {
  // Título principal
  let titulo = createElement('h1', '🎬 Quiz de Filmes');
  titulo.style('color', '#2c3e50');
  titulo.style('margin-bottom', '20px');
  titulo.style('font-size', '2.5em');
  containerPrincipal.child(titulo);

  // Carregar e exibir capa do filme
  if (!capaFilme) {
    capaFilme = createImg('https://i.postimg.cc/bwgxsFmc/images-1.png', 'Capa do Filme');
    capaFilme.style('width', '300px');
    capaFilme.style('height', 'auto');
    capaFilme.style('border-radius', '10px');
    capaFilme.style('margin', '20px 0');
    capaFilme.style('box-shadow', '0 4px 15px rgba(0, 0, 0, 0.3)');
  }
  containerPrincipal.child(capaFilme);

  // Descrição
  let descricao = createP('Descubra qual filme perfeito para você assistir baseado na sua idade e preferências de gênero!');
  descricao.style('color', '#34495e');
  descricao.style('font-size', '1.2em');
  descricao.style('margin', '20px 0');
  descricao.style('line-height', '1.6');
  containerPrincipal.child(descricao);

  // Botão para iniciar o quiz
  let botaoIniciar = createButton('🚀 Iniciar Quiz');
  botaoIniciar.style('background-color', '#3498db');
  botaoIniciar.style('color', 'white');
  botaoIniciar.style('border', 'none');
  botaoIniciar.style('padding', '15px 30px');
  botaoIniciar.style('font-size', '1.1em');
  botaoIniciar.style('border-radius', '25px');
  botaoIniciar.style('cursor', 'pointer');
  botaoIniciar.style('transition', 'all 0.3s ease');
  botaoIniciar.style('margin-top', '20px');
  
  botaoIniciar.mouseOver(() => {
    botaoIniciar.style('background-color', '#2980b9');
    botaoIniciar.style('transform', 'scale(1.05)');
  });
  
  botaoIniciar.mouseOut(() => {
    botaoIniciar.style('background-color', '#3498db');
    botaoIniciar.style('transform', 'scale(1)');
  });
  
  botaoIniciar.mousePressed(() => {
    paginaAtual = 'quiz';
    atualizarPagina();
  });
  
  containerPrincipal.child(botaoIniciar);
}

function mostrarPaginaQuiz() {
  // Botão para voltar ao início
  let botaoVoltar = createButton('← Voltar ao Início');
  botaoVoltar.style('background-color', '#95a5a6');
  botaoVoltar.style('color', 'white');
  botaoVoltar.style('border', 'none');
  botaoVoltar.style('padding', '8px 15px');
  botaoVoltar.style('border-radius', '20px');
  botaoVoltar.style('cursor', 'pointer');
  botaoVoltar.style('margin-bottom', '20px');
  botaoVoltar.mousePressed(() => {
    paginaAtual = 'inicio';
    idadeUsuario = undefined;
    generoEscolhido = undefined;
    atualizarPagina();
  });
  containerPrincipal.child(botaoVoltar);

  // Pergunta sobre idade
  if (idadeUsuario === undefined) {
    let titulo = createElement('h2', '📅 Qual é a sua idade?');
    titulo.style('color', '#2c3e50');
    titulo.style('margin-bottom', '20px');
    containerPrincipal.child(titulo);

    inputIdade = createInput('');
    inputIdade.attribute('placeholder', 'Digite sua idade');
    inputIdade.attribute('type', 'number');
    inputIdade.attribute('min', '1');
    inputIdade.attribute('max', '120');
    inputIdade.style('padding', '12px');
    inputIdade.style('border', '2px solid #bdc3c7');
    inputIdade.style('border-radius', '8px');
    inputIdade.style('font-size', '1.1em');
    inputIdade.style('width', '200px');
    inputIdade.style('margin', '10px');
    containerPrincipal.child(inputIdade);

    let botaoConfirmarIdade = createButton('Confirmar');
    estilizarBotao(botaoConfirmarIdade, '#27ae60');
    botaoConfirmarIdade.mousePressed(confirmarIdade);
    containerPrincipal.child(botaoConfirmarIdade);
  }
  // Pergunta sobre gênero
  else if (generoEscolhido === undefined) {
    let titulo = createElement('h2', '🎭 Qual gênero você prefere?');
    titulo.style('color', '#2c3e50');
    titulo.style('margin-bottom', '20px');
    containerPrincipal.child(titulo);

    let generos = [
      { nome: 'Ação', emoji: '💥' },
      { nome: 'Romance', emoji: '💕' },
      { nome: 'Comédia', emoji: '😂' },
      { nome: 'Aventura', emoji: '🗺️' },
      { nome: 'Terror', emoji: '👻' }
    ];

    let containerGeneros = createDiv('');
    containerGeneros.style('display', 'flex');
    containerGeneros.style('flex-wrap', 'wrap');
    containerGeneros.style('justify-content', 'center');
    containerGeneros.style('gap', '10px');
    containerGeneros.style('margin-top', '20px');

    for (let genero of generos) {
      let botaoGenero = createButton(`${genero.emoji} ${genero.nome}`);
      botaoGenero.style('background-color', '#9b59b6');
      botaoGenero.style('color', 'white');
      botaoGenero.style('border', 'none');
      botaoGenero.style('padding', '12px 20px');
      botaoGenero.style('border-radius', '20px');
      botaoGenero.style('cursor', 'pointer');
      botaoGenero.style('font-size', '1em');
      botaoGenero.style('transition', 'all 0.3s ease');
      botaoGenero.style('margin', '5px');
      
      botaoGenero.mouseOver(() => {
        botaoGenero.style('background-color', '#8e44ad');
        botaoGenero.style('transform', 'scale(1.05)');
      });
      
      botaoGenero.mouseOut(() => {
        botaoGenero.style('background-color', '#9b59b6');
        botaoGenero.style('transform', 'scale(1)');
      });
      
      botaoGenero.mousePressed(() => escolherGenero(genero.nome));
      containerGeneros.child(botaoGenero);
    }
    
    containerPrincipal.child(containerGeneros);
  }
  // Mostrar recomendação
  else {
    mostrarRecomendacao();
  }
}

function confirmarIdade() {
  let idade = int(inputIdade.value());
  if (isNaN(idade) || idade < 1 || idade > 120) {
    alert('Por favor, digite uma idade válida entre 1 e 120 anos.');
    return;
  }
  idadeUsuario = idade;
  atualizarPagina();
}

function escolherGenero(genero) {
  generoEscolhido = genero;
  atualizarPagina();
}

function mostrarRecomendacao() {
  let titulo = createElement('h2', '🎯 Sua Recomendação Personalizada');
  titulo.style('color', '#2c3e50');
  titulo.style('margin-bottom', '20px');
  containerPrincipal.child(titulo);

  let recomendacao = '';
  let corFundo = '';
  let emoji = '';

  // Lógica de recomendação baseada na idade e gênero
  if (generoEscolhido === 'Ação') {
    if (idadeUsuario < 13) {
      recomendacao = 'Os Incríveis 2, Homem-Aranha no Aranhaverso';
      emoji = '🦸‍♂️';
    } else if (idadeUsuario < 18) {
      recomendacao = 'Vingadores: Ultimato, Homem-Aranha: Longe de Casa';
      emoji = '🦸‍♀️';
    } else {
      recomendacao = 'John Wick, Missão Impossível, Mad Max: Estrada da Fúria';
      emoji = '🔥';
    }
    corFundo = '#e74c3c';
  } else if (generoEscolhido === 'Romance') {
    if (idadeUsuario < 13) {
      recomendacao = 'A Bela e a Fera, Frozen';
      emoji = '❄️';
    } else if (idadeUsuario < 18) {
      recomendacao = 'A Culpa é das Estrelas, Para Todos os Garotos';
      emoji = '💕';
    } else {
      recomendacao = 'Orgulho e Preconceito, Antes do Pôr do Sol';
      emoji = '🌹';
    }
    corFundo = '#e91e63';
  } else if (generoEscolhido === 'Comédia') {
    if (idadeUsuario < 13) {
      recomendacao = 'Meu Malvado Favorito, Shrek';
      emoji = '😄';
    } else if (idadeUsuario < 18) {
      recomendacao = 'Jumanji, Escola de Rock';
      emoji = '🎭';
    } else {
      recomendacao = 'Se Beber, Não Case, Superbad';
      emoji = '😂';
    }
    corFundo = '#f39c12';
  } else if (generoEscolhido === 'Aventura') {
    if (idadeUsuario < 13) {
      recomendacao = 'Moana, O Rei Leão';
      emoji = '🦁';
    } else if (idadeUsuario < 18) {
      recomendacao = 'Harry Potter, Percy Jackson';
      emoji = '⚡';
    } else {
      recomendacao = 'O Senhor dos Anéis, Indiana Jones';
      emoji = '🗺️';
    }
    corFundo = '#3498db';
  } else if (generoEscolhido === 'Terror') {
    if (idadeUsuario < 13) {
      recomendacao = 'A Casa Monstro, Coraline';
      emoji = '🏚️';
    } else if (idadeUsuario < 18) {
      recomendacao = 'Sobrenatural, A Hora do Pesadelo';
      emoji = '👻';
    } else {
      recomendacao = 'O Exorcista, Invocação do Mal, Hereditário';
      emoji = '😱';
    }
    corFundo = '#8e44ad';
  }

  // Container da recomendação
  let containerRecomendacao = createDiv('');
  containerRecomendacao.style('background-color', corFundo);
  containerRecomendacao.style('color', 'white');
  containerRecomendacao.style('padding', '25px');
  containerRecomendacao.style('border-radius', '15px');
  containerRecomendacao.style('margin', '20px 0');
  containerRecomendacao.style('box-shadow', '0 6px 20px rgba(0, 0, 0, 0.2)');

  let textoRecomendacao = createElement('h3', `${emoji} ${recomendacao}`);
  textoRecomendacao.style('margin', '0');
  textoRecomendacao.style('font-size', '1.3em');
  textoRecomendacao.style('line-height', '1.5');
  containerRecomendacao.child(textoRecomendacao);

  containerPrincipal.child(containerRecomendacao);

  // Informações adicionais
  let infoIdade = createP(`Baseado na sua idade: ${idadeUsuario} anos`);
  infoIdade.style('color', '#7f8c8d');
  infoIdade.style('font-style', 'italic');
  containerPrincipal.child(infoIdade);

  // Botão para reiniciar
  let botaoReiniciar = createButton('🔄 Fazer Novo Quiz');
  estilizarBotao(botaoReiniciar, '#e67e22');
  botaoReiniciar.mousePressed(reiniciarQuiz);
  containerPrincipal.child(botaoReiniciar);
}

function reiniciarQuiz() {
  idadeUsuario = undefined;
  generoEscolhido = undefined;
  atualizarPagina();
}

function estilizarBotao(botao, cor) {
  botao.style('background-color', cor);
  botao.style('color', 'white');
  botao.style('border', 'none');
  botao.style('padding', '12px 25px');
  botao.style('border-radius', '25px');
  botao.style('cursor', 'pointer');
  botao.style('font-size', '1em');
  botao.style('transition', 'all 0.3s ease');
  botao.style('margin', '10px');
  
  botao.mouseOver(() => {
    botao.style('transform', 'scale(1.05)');
    botao.style('box-shadow', '0 4px 15px rgba(0, 0, 0, 0.2)');
  });
  
  botao.mouseOut(() => {
    botao.style('transform', 'scale(1)');
    botao.style('box-shadow', 'none');
  });
}