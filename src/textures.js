/* Canvas-made paper textures: comic-print spread maps and flat cut-card thieves. */
import * as THREE from 'three';

const CREAM = '#f2efe6';
const INK = '#15161a';
const RED = '#c8102e';

function cv(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function tex(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function rng(seed) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

/* spread artwork: pale comic paper, red ink blocks, halftone */
const ART = {
  velvet: {
    base: '#111119',
    dark: true,
    blobs: [
      [300, 380, 250, 165, '#1b2b4a'],
      [780, 300, 235, 155, '#3a0c14'],
      [520, 600, 350, 110, '#08080d'],
      [940, 520, 150, 95, '#c8102e'],
    ],
    path: [[110, 570], [320, 470], [540, 405], [780, 325], [950, 245]],
    accent: '#f4f1e6',
  },
  castle: {
    base: '#ece5d4',
    blobs: [
      [320, 360, 250, 155, '#ffffff'],
      [720, 300, 260, 175, '#c8102e'],
      [520, 590, 340, 105, '#1a1b20'],
      [140, 250, 140, 100, '#b8b1a1'],
    ],
    path: [[110, 560], [330, 470], [540, 415], [760, 345], [950, 260]],
    accent: '#c8102e',
  },
  museum: {
    base: '#e8e2d4',
    blobs: [
      [300, 340, 240, 160, '#1a1b20'],
      [760, 330, 250, 165, '#c8102e'],
      [520, 580, 360, 105, '#cfc7b4'],
      [930, 520, 140, 95, '#c9a96a'],
    ],
    path: [[110, 565], [320, 470], [540, 415], [770, 340], [950, 255]],
    accent: '#a9863f',
  },
  pyramid: {
    base: '#dcab73',
    blobs: [
      [300, 350, 260, 165, '#c8102e'],
      [760, 300, 250, 170, '#1a1b20'],
      [520, 590, 350, 105, '#b07a44'],
      [130, 240, 130, 95, '#e8c8a0'],
    ],
    path: [[110, 560], [330, 465], [540, 410], [760, 340], [950, 250]],
    accent: '#1a1b20',
  },
  space: {
    base: '#0c0c12',
    dark: true,
    blobs: [
      [760, 320, 260, 180, '#8c0a18'],
      [300, 380, 240, 160, '#1a1b28'],
      [520, 610, 360, 95, '#06060a'],
      [930, 240, 130, 90, '#c9a96a'],
    ],
    path: [[110, 570], [330, 470], [540, 405], [770, 325], [950, 240]],
    accent: '#f4f1e6',
  },
  casino: {
    base: '#efe9da',
    blobs: [
      [300, 350, 250, 160, '#c8102e'],
      [770, 320, 250, 170, '#1a1b20'],
      [520, 585, 350, 110, '#ddd4c0'],
      [130, 250, 135, 100, '#c9a96a'],
    ],
    path: [[110, 560], [330, 465], [540, 410], [760, 340], [950, 250]],
    accent: '#a9863f',
  },
  ship: {
    base: '#0f141c',
    dark: true,
    blobs: [
      [520, 360, 330, 175, '#8c0a18'],
      [240, 320, 190, 130, '#1b2b3c'],
      [860, 330, 190, 130, '#1b2b3c'],
      [520, 600, 360, 100, '#080b10'],
    ],
    path: [[110, 560], [330, 470], [540, 415], [770, 335], [950, 250]],
    accent: '#c9a96a',
  },
};

const META = {
  velvet: { en: 'THE VELVET ROOM', cn: '更 生 的 囚 人' },
  castle: { en: 'CASTLE OF LUST', cn: '虚 荣 的 古 城' },
  museum: { en: 'MUSEUM OF VANITY', cn: '虚 荣 的 美 术 馆' },
  pyramid: { en: 'PYRAMID OF WRATH', cn: '愤 怒 的 金 字 塔' },
  space: { en: 'SPACE STATION', cn: '暴 食 的 宇 宙 基 地' },
  casino: { en: 'CASINO OF ENVY', cn: '嫉 妒 的 赌 场' },
  ship: { en: 'CRUISE SHIP', cn: '傲 慢 的 客 轮' },
};

export function spreadTexture(chapterId, index, side = 'R') {
  const art = ART[chapterId] || ART.gate;
  const c = cv(552, 720);
  const g = c.getContext('2d');
  const rand = rng(index * 7 + (side === 'R' ? 1 : 2));
  const shift = side === 'R' ? 0 : 550;

  g.fillStyle = art.base;
  g.fillRect(0, 0, 552, 720);

  // paper grain
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = `rgba(40,36,30,${0.02 + rand() * 0.03})`;
    g.fillRect(rand() * 552, rand() * 720, 1.5, 1.5);
  }

  g.save();
  g.translate(-shift, 0);

  // ink blocks with torn comic edges
  art.blobs.forEach(([x, y, rx, ry, color], i) => {
    g.save();
    g.beginPath();
    const n = 18;
    for (let k = 0; k <= n; k++) {
      const a = (k / n) * Math.PI * 2;
      const wob = 1 + Math.sin(a * 4 + i) * 0.06 + (rand() - 0.5) * 0.09;
      const px = x + Math.cos(a) * rx * wob;
      const py = y + Math.sin(a) * ry * wob;
      k === 0 ? g.moveTo(px, py) : g.lineTo(px, py);
    }
    g.closePath();
    g.fillStyle = color;
    g.globalAlpha = 0.94;
    g.fill();
    g.restore();
  });

  // halftone dots over the whole spread
  g.globalAlpha = art.dark ? 0.16 : 0.12;
  g.fillStyle = art.dark ? '#f2efe6' : '#15161a';
  for (let y = 0; y < 720; y += 9) {
    for (let x = (y / 9) % 2 ? 4 : 0; x < 1100; x += 9) {
      g.beginPath();
      g.arc(x, y, 1.4, 0, Math.PI * 2);
      g.fill();
    }
  }
  g.globalAlpha = 1;

  // diagonal ink slashes
  g.strokeStyle = art.dark ? 'rgba(200,16,46,.55)' : 'rgba(21,22,26,.35)';
  for (let i = 0; i < 3; i++) {
    const x0 = 120 + i * 340 + rand() * 60;
    g.lineWidth = art.dark ? 10 : 5;
    g.beginPath();
    g.moveTo(x0, 120 + rand() * 120);
    g.lineTo(x0 + 190, 560 + rand() * 90);
    g.stroke();
  }

  // dashed route
  g.save();
  g.setLineDash([13, 15]);
  g.lineWidth = 4;
  g.strokeStyle = art.accent;
  g.globalAlpha = 0.7;
  g.beginPath();
  const p = art.path;
  g.moveTo(p[0][0], p[0][1]);
  for (let i = 1; i < p.length; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    g.quadraticCurveTo((x0 + x1) / 2 + 22, (y0 + y1) / 2 - 26, x1, y1);
  }
  g.stroke();
  g.restore();
  g.restore();

  // page frame
  g.strokeStyle = art.dark ? 'rgba(242,239,230,.28)' : 'rgba(21,22,26,.28)';
  g.lineWidth = 3;
  g.beginPath();
  g.moveTo(6, 30);
  g.lineTo(546, 30);
  g.moveTo(6, 690);
  g.lineTo(546, 690);
  if (side === 'R') {
    g.moveTo(546, 30);
    g.lineTo(546, 690);
  } else {
    g.moveTo(6, 30);
    g.lineTo(6, 690);
  }
  g.stroke();

  // lettering: English headline, Chinese subtitle, chapter marks
  const meta = META[chapterId] || META.velvet;
  const ink = art.dark ? '#f4f1e6' : '#15161a';
  g.textAlign = 'center';
  g.fillStyle = ink;
  g.font = '800 26px Georgia, "Times New Roman", serif';
  g.fillText(meta.en, 276, 640);
  g.globalAlpha = 0.85;
  g.fillStyle = '#c8102e';
  g.font = '700 15px "Songti SC", "Noto Serif SC", Georgia, serif';
  g.fillText(meta.cn, 276, 664);
  g.globalAlpha = 0.65;
  g.font = '800 12px Georgia, serif';
  g.fillStyle = ink;
  g.textAlign = 'left';
  g.fillText(`CHAPTER 0${index + 1}`, side === 'R' ? 16 : 16, 56);
  g.textAlign = 'right';
  g.fillText(`0${index + 1} / 07`, side === 'R' ? 536 : 536, 690);

  return tex(c);
}



/* ---------- cut-card thieves ---------- */
const THIEF = {
  joker: {
    hair: '#15161a', style: 'shards', face: '#f7e8d2',
    mask: '#f2efe6', lens: '#d81f30', eye: '#d81f30',
    coat: '#1a1b20', accent: '#c8102e', glove: '#c8102e',
    collar: 'high', buttons: false, ears: null,
  },
  crow: {
    hair: '#3a2b2b', style: 'sweep', face: '#f7e8d2',
    mask: '#c8102e', lens: '#2a1518', eye: '#2a1518',
    coat: '#e3ded2', accent: '#c8102e', glove: '#f2efe6',
    collar: 'scarf', buttons: true, ears: null,
  },
  mona: {
    hair: '#1b1b21', style: 'cat', face: '#1b1b21',
    mask: null, lens: '#f2efe6', eye: '#f2efe6',
    coat: '#23263a', accent: '#f2efe6', glove: '#f2efe6',
    collar: 'high', buttons: false, ears: 'cat',
  },
  skull: {
    hair: '#e8c34a', style: 'blunt', face: '#f7e8d2',
    mask: '#f2efe6', lens: '#15161a', eye: '#15161a',
    coat: '#1b1b21', accent: '#c8102e', glove: '#c8102e',
    collar: 'v', buttons: false, ears: null,
  },
  panther: {
    hair: '#e8c34a', style: 'twin', face: '#f7e8d2',
    mask: '#15161a', lens: '#2fa79f', eye: '#2fa79f',
    coat: '#c8102e', accent: '#15161a', glove: '#15161a',
    collar: 'v', buttons: false, ears: 'cat',
  },
  fox: {
    hair: '#2b3a55', style: 'long', face: '#f7e8d2',
    mask: '#2b3a55', lens: '#dfe6ef', eye: '#2b3a55',
    coat: '#f2efe6', accent: '#c8102e', glove: '#c8102e',
    collar: 'v', buttons: false, ears: null,
  },
  violet: {
    hair: '#7a1f2b', style: 'long', face: '#f7e8d2',
    mask: '#15161a', lens: '#c8102e', eye: '#c8102e',
    coat: '#c8102e', accent: '#15161a', glove: '#15161a',
    collar: 'v', buttons: false, ears: 'cat',
  },
};

const BORDER = 13;

function card(w, h, paint) {
  const c = cv(w, h);
  const g = c.getContext('2d');
  g.lineJoin = 'round';
  g.lineCap = 'round';
  paint(g, w, h);
  return tex(c);
}

function shape(g, path, fill, strokeWidth = BORDER) {
  g.strokeStyle = CREAM;
  g.lineWidth = strokeWidth;
  path();
  g.stroke();
  g.fillStyle = fill;
  path();
  g.fill();
}

function poly(g, pts) {
  g.beginPath();
  g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
}

function drawHair(g, t) {
  if (t.style === 'shards') {
    shape(g, () => poly(g, [
      [44, 146], [52, 96], [70, 116], [76, 54], [96, 100], [112, 34],
      [126, 96], [146, 30], [158, 96], [178, 50], [186, 104], [206, 88], [212, 146],
      [188, 118], [128, 128], [66, 118],
    ]), t.hair, 12);
    // fringe shards over the forehead
    [-1, 1].forEach((d) => {
      shape(g, () => poly(g, [
        [128 + d * 18, 112], [128 + d * 52, 104], [128 + d * 40, 140],
      ]), t.hair, 8);
    });
  } else if (t.style === 'sweep') {
    shape(g, () => poly(g, [
      [42, 138], [52, 90], [74, 60], [104, 46], [140, 42], [174, 52],
      [198, 80], [206, 138], [188, 106], [168, 86], [140, 90],
      [110, 100], [84, 104], [70, 160], [56, 140],
    ]), t.hair, 12);
    shape(g, () => poly(g, [
      [74, 104], [120, 96], [138, 116], [98, 122],
    ]), t.hair, 7);
  } else if (t.style === 'blunt') {
    shape(g, () => poly(g, [
      [48, 148], [54, 92], [86, 62], [128, 52], [170, 62], [202, 92], [208, 148],
      [186, 112], [150, 104], [128, 128], [106, 104], [70, 112],
    ]), t.hair, 12);
  } else if (t.style === 'twin') {
    [-1, 1].forEach((d) => {
      shape(g, () => poly(g, [
        [128 + d * 50, 104], [128 + d * 98, 118], [128 + d * 88, 190], [128 + d * 56, 146],
      ]), t.hair, 11);
    });
    shape(g, () => poly(g, [
      [50, 146], [56, 92], [88, 62], [128, 54], [168, 62], [200, 92], [206, 146],
      [184, 112], [148, 108], [128, 128], [108, 108], [72, 112],
    ]), t.hair, 12);
  } else if (t.style === 'long') {
    [-1, 1].forEach((d) => {
      shape(g, () => poly(g, [
        [128 + d * 52, 108], [128 + d * 88, 132], [128 + d * 82, 224],
        [128 + d * 58, 176],
      ]), t.hair, 10);
    });
    shape(g, () => poly(g, [
      [48, 146], [54, 92], [86, 60], [128, 50], [170, 60], [202, 92], [208, 146],
      [186, 110], [148, 102], [128, 122], [108, 102], [70, 110],
    ]), t.hair, 12);
  } else {
    // cat
    shape(g, () => poly(g, [
      [50, 148], [62, 96], [92, 74], [128, 68], [164, 74], [194, 96], [206, 148],
      [182, 116], [150, 112], [128, 128], [106, 112], [74, 116],
    ]), t.hair, 12);
  }
}

function drawMask(g, t) {
  if (!t.mask) return;
  const pts = [
    [44, 142], [92, 122], [128, 140], [164, 122], [212, 142],
    [206, 160], [162, 148], [128, 170], [94, 148], [50, 160],
  ];
  shape(g, () => poly(g, pts), t.mask, 8);
  // light masks need an ink edge or they melt into the paper face
  const light = t.mask === '#f2efe6' || t.mask === '#e3ded2';
  if (light) {
    g.strokeStyle = '#15161a';
    g.lineWidth = 2.6;
    poly(g, pts);
    g.stroke();
  }
}

function drawEyes(g, t) {
  if (t.style === 'cat') {
    [-1, 1].forEach((d) => {
      g.fillStyle = CREAM;
      g.beginPath();
      g.ellipse(128 + d * 26, 146, 15, 17, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#15161a';
      g.beginPath();
      g.ellipse(128 + d * 26, 146, 6, 12, 0, 0, Math.PI * 2);
      g.fill();
    });
    return;
  }
  [-1, 1].forEach((d) => {
    g.fillStyle = t.lens;
    g.beginPath();
    g.ellipse(128 + d * 26, 148, 15, 10, d * 0.18, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.82)';
    g.beginPath();
    g.ellipse(128 + d * 26 - 4, 145, 4.5, 3, 0, 0, Math.PI * 2);
    g.fill();
  });
}

export function puppet(kind, part) {
  const t = THIEF[kind] || THIEF.joker;

  if (part === 'head') {
    return card(256, 256, (g) => {
      if (t.ears === 'cat') {
        [-1, 1].forEach((d) => {
          shape(g, () => poly(g, [
            [128 + d * 48, 74], [128 + d * 82, 20], [128 + d * 94, 84],
          ]), t.hair, 11);
        });
      }

      shape(g, () => {
        g.beginPath();
        g.ellipse(128, 150, 60, 66, 0, 0, Math.PI * 2);
      }, t.face);

      if (t.style === 'long') {
        [-1, 1].forEach((d) => {
          shape(g, () => poly(g, [
            [128 + d * 56, 112], [128 + d * 80, 148], [128 + d * 70, 214], [128 + d * 50, 170],
          ]), t.hair, 10);
        });
      }

      drawHair(g, t);
      drawMask(g, t);
      drawEyes(g, t);

      // smirk
      g.strokeStyle = t.face === '#1b1b21' ? CREAM : '#15161a';
      g.lineWidth = 4.5;
      g.beginPath();
      g.moveTo(108, 190);
      g.quadraticCurveTo(132, 202, 154, 186);
      g.stroke();
    });
  }

  if (part === 'body') {
    return card(256, 300, (g) => {
      // high collar behind the neck
      if (t.collar === 'high') {
        shape(g, () => poly(g, [
          [86, 54], [72, 2], [104, 30], [128, 56], [152, 30], [184, 2], [170, 54],
        ]), t.coat, 11);
      }

      // legs + boots
      [-1, 1].forEach((d) => {
        shape(g, () => {
          g.beginPath();
          g.rect(128 + d * 18 - 13, 232, 26, 52);
        }, '#15161a', 8);
        shape(g, () => {
          g.beginPath();
          g.ellipse(128 + d * 20, 282, 21, 12, 0, 0, Math.PI * 2);
        }, '#15161a', 8);
      });

      // coat
      shape(g, () => poly(g, [
        [62, 54], [194, 54], [202, 176], [184, 232], [128, 246], [72, 232], [54, 176],
      ]), t.coat);

      // sleeves + gloves
      [-1, 1].forEach((d) => {
        shape(g, () => poly(g, [
          [128 + d * 66, 60], [128 + d * 96, 74], [128 + d * 92, 176], [128 + d * 66, 170],
        ]), t.coat, 11);
        shape(g, () => {
          g.beginPath();
          g.ellipse(128 + d * 82, 190, 18, 20, 0, 0, Math.PI * 2);
        }, t.glove, 9);
      });

      if (t.collar === 'scarf') {
        shape(g, () => poly(g, [
          [96, 44], [160, 44], [148, 96], [128, 116], [108, 96],
        ]), t.accent, 9);
      } else {
        shape(g, () => poly(g, [
          [98, 46], [128, 130], [158, 46],
        ]), t.accent, 9);
      }

      // gold buttons down the placket
      if (t.buttons) {
        [-1, 1].forEach((d) => {
          for (let i = 0; i < 4; i++) {
            g.fillStyle = '#c8a13a';
            g.strokeStyle = CREAM;
            g.lineWidth = 3;
            g.beginPath();
            g.arc(128 + d * 22, 112 + i * 30, 5.5, 0, Math.PI * 2);
            g.stroke();
            g.fill();
          }
        });
      }

      // sash
      shape(g, () => poly(g, [
        [58, 172], [198, 154], [202, 180], [62, 198],
      ]), t.accent, 8);

      // coat split
      g.strokeStyle = CREAM;
      g.lineWidth = 4;
      g.beginPath();
      g.moveTo(128, 132);
      g.lineTo(128, 244);
      g.stroke();
    });
  }

  // tail
  return card(200, 200, (g) => {
    if (t.ears === 'cat' || kind === 'mona') {
      shape(g, () => {
        g.beginPath();
        g.moveTo(52, 156);
        g.quadraticCurveTo(58, 60, 138, 58);
        g.quadraticCurveTo(172, 62, 168, 88);
        g.quadraticCurveTo(98, 84, 86, 168);
        g.closePath();
      }, t.hair, 10);
    } else {
      shape(g, () => {
        g.beginPath();
        g.moveTo(44, 96);
        g.quadraticCurveTo(104, 44, 168, 96);
        g.quadraticCurveTo(108, 136, 44, 96);
        g.closePath();
      }, t.accent, 9);
    }
  });
}