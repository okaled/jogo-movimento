const quadra = document.getElementById("quadra");
const jogador1 = document.getElementById("jogador1");
const jogador2 = document.getElementById("jogador2");
const bola = document.getElementById("bola");
const tempoDisplay = document.getElementById("tempo");
const p1Display = document.getElementById("p1");
const p2Display = document.getElementById("p2");
const resetBtn = document.getElementById("reset");
const pauseBtn = document.getElementById("pause");
const verClassificacaoBtn = document.getElementById("verClassificacao");

const quadraAltura = quadra.clientHeight;
const quadraLargura = quadra.clientWidth;
const jogadorAltura = 60;
const jogadorLargura = 20;
const velocidadeJogador = 30;

let pos1Top = 20;
let pos1Left = 20;
let pos2Top = quadraAltura / 2 - jogadorAltura / 2;
let pos2Left = quadraLargura - jogadorLargura - 20;

let bolaLeft = quadraLargura / 2 - 20;
let bolaTop = quadraAltura / 2 - 20;
let velocidadeBolaX = 5;
let velocidadeBolaY = 5;

let pontos1 = 0;
let pontos2 = 0;
let tempoRestante = 180;
let tempoAtual = 1;
let jogoAtivo = false;

let jogador1Nome = prompt("Nome do Jogador 1:");
let jogador2Nome = prompt("Nome do Jogador 2:");
p1Display.textContent = `${jogador1Nome}: 0`;
p2Display.textContent = `${jogador2Nome}: 0`;

alert("Prepare-se para começar!");
jogoAtivo = true;

function atualizarPosicoes() {
  jogador1.style.top = pos1Top + "px";
  jogador1.style.left = pos1Left + "px";
  jogador2.style.top = pos2Top + "px";
  jogador2.style.left = pos2Left + "px";
  bola.style.left = bolaLeft + "px";
  bola.style.top = bolaTop + "px";
}

document.addEventListener("keydown", (event) => {
  if (!jogoAtivo) return;
  const tecla = event.key.toLowerCase();

  if (tecla === "w") pos1Top -= velocidadeJogador;
  if (tecla === "s") pos1Top += velocidadeJogador;
  if (tecla === "arrowup") pos2Top -= velocidadeJogador;
  if (tecla === "arrowdown") pos2Top += velocidadeJogador;

  pos1Top = Math.max(0, Math.min(quadraAltura - jogadorAltura, pos1Top));
  pos2Top = Math.max(0, Math.min(quadraAltura - jogadorAltura, pos2Top));
  atualizarPosicoes();
});

function resetarBola(direcao = 1) {
  bolaLeft = quadraLargura / 2 - bola.offsetWidth / 2;
  bolaTop = quadraAltura / 2 - bola.offsetHeight / 2;
  velocidadeBolaX = 5 * direcao;
  velocidadeBolaY = (Math.random() > 0.5 ? 1 : -1) * 5;
}

function atualizarPlacar() {
  p1Display.textContent = `${jogador1Nome}: ${pontos1}`;
  p2Display.textContent = `${jogador2Nome}: ${pontos2}`;
}

function verificarColisaoParedes() {
  const bolaDireita = bolaLeft + bola.offsetWidth;
  const bolaBaixo = bolaTop + bola.offsetHeight;

  const paredeDir1 = {
    left: quadraLargura * 0.45,
    top: quadraAltura * 0.1,
    width: 8,
    height: 60,
  };
  const paredeDir2 = {
    left: quadraLargura * 0.45,
    top: quadraAltura * 0.425,
    width: 8,
    height: 60,
  };
  const paredeDir3 = {
    left: quadraLargura * 0.45,
    top: quadraAltura * 0.75,
    width: 8,
    height: 60,
  };
  const paredeEsq1 = {
    left: quadraLargura * 0.52,
    top: quadraAltura * 0.1,
    width: 8,
    height: 60,
  };
  const paredeEsq2 = {
    left: quadraLargura * 0.52,
    top: quadraAltura * 0.425,
    width: 8,
    height: 60,
  };
  const paredeEsq3 = {
    left: quadraLargura * 0.52,
    top: quadraAltura * 0.75,
    width: 8,
    height: 60,
  };

  const paredes = [
    paredeDir1,
    paredeDir2,
    paredeDir3,
    paredeEsq1,
    paredeEsq2,
    paredeEsq3,
  ];

  paredes.forEach((parede) => {
    if (
      bolaLeft < parede.left + parede.width &&
      bolaDireita > parede.left &&
      bolaTop < parede.top + parede.height &&
      bolaBaixo > parede.top
    ) {
      const centroBolaX = bolaLeft + bola.offsetWidth / 2;
      const centroParedeX = parede.left + parede.width / 2;

      if (
        Math.abs(centroBolaX - centroParedeX) >
        Math.abs(
          bolaTop + bola.offsetHeight / 2 - parede.top - parede.height / 2
        )
      ) {
        velocidadeBolaX *= -1;
      } else {
        velocidadeBolaY *= -1;
      }
    }
  });
}

function moveBola() {
  if (!jogoAtivo) return;

  bolaLeft += velocidadeBolaX;
  bolaTop += velocidadeBolaY;

  if (bolaTop <= 0 || bolaTop + bola.offsetHeight >= quadraAltura)
    velocidadeBolaY *= -1;

  verificarColisaoParedes();

  const bolaDireita = bolaLeft + bola.offsetWidth;
  const bolaBaixo = bolaTop + bola.offsetHeight;

  const j1Direita = pos1Left + jogadorLargura;
  const j1Baixo = pos1Top + jogadorAltura;
  const j2Direita = pos2Left + jogadorLargura;
  const j2Baixo = pos2Top + jogadorAltura;

  if (
    bolaLeft <= j1Direita &&
    bolaDireita >= pos1Left &&
    bolaBaixo >= pos1Top &&
    bolaTop <= j1Baixo
  ) {
    velocidadeBolaX = Math.abs(velocidadeBolaX);
  }

  if (
    bolaDireita >= pos2Left &&
    bolaLeft <= j2Direita &&
    bolaBaixo >= pos2Top &&
    bolaTop <= j2Baixo
  ) {
    velocidadeBolaX = -Math.abs(velocidadeBolaX);
  }

  if (bolaLeft <= 0) {
    pontos2++;
    atualizarPlacar();
    resetarBola(1);
  }

  if (bolaDireita >= quadraLargura) {
    pontos1++;
    atualizarPlacar();
    resetarBola(-1);
  }

  atualizarPosicoes();
}

setInterval(moveBola, 30);

function atualizarTempo() {
  if (!jogoAtivo) return;

  tempoRestante--;
  const minutos = String(Math.floor(tempoRestante / 60)).padStart(2, "0");
  const segundos = String(tempoRestante % 60).padStart(2, "0");
  tempoDisplay.textContent = `${minutos}:${segundos}`;

  if (tempoRestante <= 0) {
    if (tempoAtual === 1) {
      jogoAtivo = false;
      alert("Intervalo! Prepare-se para o segundo tempo!");
      tempoAtual = 2;
      tempoRestante = 180;
      setTimeout(() => {
        jogoAtivo = true;
      }, 2000);
    } else {
      jogoAtivo = false;
      tempoDisplay.textContent = "Fim de jogo!";
      declararVencedor();
    }
  }
}

setInterval(atualizarTempo, 1000);

function declararVencedor() {
  let msg = "";
  if (pontos1 > pontos2) msg = `${jogador1Nome} venceu!`;
  else if (pontos2 > pontos1) msg = `${jogador2Nome} venceu!`;
  else msg = "Empate!";

  alert(msg);
  salvarResultado();
  exibirClassificacao();
}

function salvarResultado() {
  let jogadores = JSON.parse(localStorage.getItem("classificacao")) || {};

  function atualizarJogador(nome, golsFeitos, golsSofridos, venceu, empatou) {
    if (!jogadores[nome]) {
      jogadores[nome] = {
        vitorias: 0,
        empates: 0,
        derrotas: 0,
        golsFeitos: 0,
        golsSofridos: 0,
      };
    }
    jogadores[nome].golsFeitos += golsFeitos;
    jogadores[nome].golsSofridos += golsSofridos;
    if (venceu) jogadores[nome].vitorias++;
    else if (empatou) jogadores[nome].empates++;
    else jogadores[nome].derrotas++;
  }

  if (pontos1 > pontos2) {
    atualizarJogador(jogador1Nome, pontos1, pontos2, true, false);
    atualizarJogador(jogador2Nome, pontos2, pontos1, false, false);
  } else if (pontos2 > pontos1) {
    atualizarJogador(jogador2Nome, pontos2, pontos1, true, false);
    atualizarJogador(jogador1Nome, pontos1, pontos2, false, false);
  } else {
    atualizarJogador(jogador1Nome, pontos1, pontos2, false, true);
    atualizarJogador(jogador2Nome, pontos2, pontos1, false, true);
  }

  localStorage.setItem("classificacao", JSON.stringify(jogadores));
}

function exibirClassificacao() {
  const data = JSON.parse(localStorage.getItem("classificacao")) || {};
  const lista = Object.entries(data).map(([nome, j]) => ({
    nome,
    ...j,
    pontos: j.vitorias * 3 + j.empates,
    saldo: j.golsFeitos - j.golsSofridos,
  }));

  lista.sort(
    (a, b) =>
      b.pontos - a.pontos || b.vitorias - a.vitorias || b.saldo - a.saldo
  );

  let tabela = "🏅 CLASSIFICAÇÃO 🏅\n\n";
  lista.forEach((j, i) => {
    tabela += `${i + 1}. ${j.nome} — ${j.pontos} pts | V:${j.vitorias} E:${
      j.empates
    } D:${j.derrotas} | GF:${j.golsFeitos} GS:${j.golsSofridos}\n`;
  });

  alert(tabela);
}

pauseBtn.onclick = () => {
  jogoAtivo = !jogoAtivo;
  pauseBtn.textContent = jogoAtivo ? "Pause" : "Continuar";
};

resetBtn.onclick = () => {
  pontos1 = pontos2 = 0;
  tempoRestante = 180;
  jogoAtivo = true;
  atualizarPlacar();
  resetarBola();
  tempoDisplay.textContent = "03:00";
};

verClassificacaoBtn.onclick = exibirClassificacao;
