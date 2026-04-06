import logoEmblem from './assets/logo-emblem.png';
import logoWordmark from './assets/logo-wordmark.png';
import engenhoDeDentroImg from './assets/engenho-de-dentro.png';
import engenhoDaRainhaImg from './assets/engenho-da-rainha.png';
import cajuImg from './assets/caju.png';
import mariaDaGracaImg from './assets/maria-da-graca.png';
import pilaresImg from './assets/pilares.png';
import todosOsSantosImg from './assets/todos-os-santos.png';
import grajauImg from './assets/grajau.png';

export const brandAssets = {
  emblem: logoEmblem,
  wordmark: logoWordmark,
};

export const unitImages = {
  'engenho-de-dentro': engenhoDeDentroImg,
  'engenho-da-rainha': engenhoDaRainhaImg,
  caju: cajuImg,
  'maria-da-graca': mariaDaGracaImg,
  pilares: pilaresImg,
  'todos-os-santos': todosOsSantosImg,
  grajau: grajauImg,
} as const;

export const modalityGroupImages = {
  'main-training': engenhoDeDentroImg,
  'group-classes': mariaDaGracaImg,
  'martial-arts': cajuImg,
  kids: grajauImg,
  special: engenhoDaRainhaImg,
  aquatic: engenhoDeDentroImg,
} as const;

export const homeImages = {
  hero: engenhoDeDentroImg,
  institutional: grajauImg,
  gallery: [engenhoDeDentroImg, pilaresImg, cajuImg],
};
