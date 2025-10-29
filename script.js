// Dados fictícios das notícias
const noticias = {
  1: {
    titulo: "Novo Módulo de Treinamento Liberado",
    texto: "A mais recente atualização adiciona modos de treinamento avançados, inimigos modificados e novas armas experimentais. Os jogadores agora podem testar sua precisão em ambientes caóticos.",
    
  },
  2: {
    titulo: "Evento: Massacre de Halloween",
    texto: "O evento global de Halloween está ativo! Derrote hordas temáticas e conquiste recompensas únicas por tempo limitado. Os melhores jogadores aparecerão no ranking ULTRAKILL.",
  },
  3: {
    titulo: "Servidores Renovados",
    texto: "Agora com servidores aprimorados, o sistema promete 50% mais estabilidade e latência reduzida. Além disso, suporte para partidas cooperativas foi adicionado.",
  },
  4: {
    titulo: "Atualização: Sangue Sintético e IA Aprimorada",
    texto: "A mais recente atualização de ULTRAKILL introduz o sistema de Sangue Sintético, uma nova mecânica que altera completamente a forma como o jogador se cura. Agora, inimigos mecânicos e demoníacos liberam fluidos diferentes, exigindo precisão para absorver o tipo correto de energia.",
  },
  5: {
    titulo: "desenvolvedora Hakita Industries anunciou oficialmente o próximo ato de ULTRAKILL.",
    texto: "Segundo o comunicado, essa atualização trará novas camadas infernais inspiradas em Dante’s Inferno, inimigos com inteligência reativa e um novo tipo de arma experimental chamada “Blood Resonator”, que amplifica o dano quanto mais sangue é derramado em combate.",
  }
  
};

// Elementos
const listaNoticias = document.getElementById("noticias");
const detalhe = document.getElementById("noticia-detalhe");
const tituloDetalhe = document.getElementById("titulo-detalhe");
const textoDetalhe = document.getElementById("texto-detalhe");
const voltarBtn = document.getElementById("voltar");

// Som de navegação
function playBeep() {
  const audio = new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");
  audio.volume = 0.2;
  audio.play();
}


listaNoticias.addEventListener("click", e => {
  const artigo = e.target.closest(".noticia");
  if (!artigo) return;

  const id = artigo.dataset.id;
  const dados = noticias[id];
  if (!dados) return;

  playBeep();

  document.getElementById("noticias").classList.add("hidden");
  detalhe.classList.add("active");
  tituloDetalhe.textContent = dados.titulo;
  textoDetalhe.textContent = dados.texto;
});


voltarBtn.addEventListener("click", () => {
  playBeep();
  detalhe.classList.remove("active");
  document.getElementById("noticias").classList.remove("hidden");
});

const music = new Audio("audio/musica.mp3");
music.loop = true;
music.volume = 0.3;
music.play().catch(() => {
  console.log("O navegador bloqueou o autoplay até interação do usuário.");
});

const playPauseBtn = document.getElementById("playPause");
const volUpBtn = document.getElementById("volUp");
const volDownBtn = document.getElementById("volDown");
const muteBtn = document.getElementById("mute");

let isPlaying = true;

playPauseBtn.addEventListener("click", () => {
  if (isPlaying) {
    music.pause();
    playPauseBtn.textContent = "⏸️";
  } else {
    music.play();
    playPauseBtn.textContent = "▶️";
  }
  isPlaying = !isPlaying;
});

volUpBtn.addEventListener("click", () => {
  music.volume = Math.min(1, music.volume + 0.1);
  showVolume();
});

volDownBtn.addEventListener("click", () => {
  music.volume = Math.max(0, music.volume - 0.1);
  showVolume();
});

muteBtn.addEventListener("click", () => {
  music.muted = !music.muted;
  muteBtn.textContent = music.muted ? "🔈" : "🔇";
});

function showVolume() {
  console.log(`Volume atual: ${Math.round(music.volume * 100)}%`);
}
