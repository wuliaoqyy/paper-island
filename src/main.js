import * as THREE from 'three';
import { spreadTexture } from './textures.js';
import { buildChapter } from './diorama.js';

/* ---------------- chapter data ---------------- */
const CHAPTERS = [
  {
    id: 'velvet',
    no: '01',
    name: '天鹅绒房间',
    en: 'THE VELVET ROOM',
    region: '更生的囚人',
    quote: '更生，就是把自己重新捏一遍。',
    hint: '点一下铁门，里面关着你的第一个面具。',
    story: '红黑格子的地板一直延伸到栏杆外。蓝衣老人说，这里不是牢房，是让你重新捏自己的地方。',
    note: '铁门后面蹲着 Arsène。翅膀被叠成纸片，还是想飞。',
    prop: '推开铁门',
    table: '#1a1018',
  },
  {
    id: 'castle',
    no: '02',
    name: '虚荣古城',
    en: 'CASTLE OF LUST',
    region: '鸭志田的殿堂',
    quote: '把别人当台阶的人，最后都住在城堡里。',
    hint: '点一下塔顶的王冠，它会掉下来。',
    story: '城墙刷得雪白，屋顶漆成血一样的红。整座城堡只为一顶王冠服务，连风都不敢从正面吹。',
    note: '王冠砸在地上的声音，比钟还响。士兵从门里冲出来，队列整齐得像纸片。',
    prop: '让王冠坠落',
    table: '#3a0c12',
  },
  {
    id: 'museum',
    no: '03',
    name: '虚荣美术馆',
    en: 'MUSEUM OF VANITY',
    region: '斑目的殿堂',
    quote: '挂在墙上的不是画，是他偷来的人生。',
    hint: '点一下中间那幅画，画会翻转。',
    story: '黑白格子铺到墙根，金框里全是别人的脸。中间那尊马头人身的雕像，转着头找自己的影子。',
    note: '把画翻过来，背面藏着冠冕。真正的宝物从来不肯正面见人。',
    prop: '翻转画框',
    table: '#1c1a16',
  },
  {
    id: 'pyramid',
    no: '04',
    name: '愤怒金字塔',
    en: 'PYRAMID OF WRATH',
    region: '双叶的殿堂',
    quote: '恨到最后，只剩一间没有门的地下室。',
    hint: '点一下塔顶，塔身会裂开。',
    story: '红沙一直吹到天边，金字塔上刻满看不懂的字。秃鹫绕着塔飞，像在等谁认输。',
    note: '塔顶掀开后是一颗蓝色的核心。外面造得越大，里面越小。',
    prop: '掀开塔顶',
    table: '#3a2412',
  },
  {
    id: 'space',
    no: '05',
    name: '暴食宇宙基地',
    en: 'SPACE STATION OF GLUTTONY',
    region: '奥村的殿堂',
    quote: '想要全部的人，最后连自己都吞下去。',
    hint: '点一下火箭，它会点火升空。',
    story: '金属网格铺在虚无上，红色星球悬在右后方。火箭一直待命，像一张还没端上桌的菜单。',
    note: '点火以后它没有变轻，只是离地面更远。宇航员飘在原地，看着它走。',
    prop: '点燃火箭',
    table: '#101018',
  },
  {
    id: 'casino',
    no: '06',
    name: '嫉妒赌场',
    en: 'CASINO OF ENVY',
    region: '冴的殿堂',
    quote: '赌桌不问你要什么，只问你敢押多少。',
    hint: '拉一下老虎机的拉杆，会停在 777。',
    story: '扑克牌铺成的地毯一直通到轮盘。筹码堆得比人高，吊灯把每一张脸照得发红。',
    note: '三个七连在一起的时候，筹码塔倒了。赢来的东西，最后都是别人的。',
    prop: '拉动拉杆',
    table: '#2a0c12',
  },
  {
    id: 'ship',
    no: '07',
    name: '傲慢客轮',
    en: 'CRUISE SHIP OF PRIDE',
    region: '狮童的殿堂',
    quote: '船越大，越听不见水下的声音。',
    hint: '点一下船头的狮头，海会翻起来。',
    story: '黑海被折成一层一层的纸。红色客轮挂满金线，狮头朝着前方，谁也不敢挡它的路。',
    note: '风暴起来时，旗帜才升上去。整片甲板都在倾斜，只有它装作没事。',
    prop: '唤醒风暴',
    table: '#0c1018',
  },
];

const MAP_PINS = [
  [150, 172],
  [244, 108],
  [344, 150],
  [432, 100],
  [300, 208],
  [176, 232],
  [404, 212],
];

/* ---------------- scene ---------------- */
const B = 2.4;
const H = 1.6;
const L = B / 2;
const DECK = 0.075;

const canvas = document.getElementById('stage');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
} catch (err) {
  showFallback();
  throw err;
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.16;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#0a0a0c');

const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
camera.position.set(0, 1.3, 2.02);
camera.lookAt(0, 0.1, 0.02);

const hemi = new THREE.HemisphereLight(0xfff3e2, 0x2a1e23, 1.02);
scene.add(hemi);

const key = new THREE.DirectionalLight(0xfff0d4, 2.75);
key.position.set(-2.4, 3.2, 1.7);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
key.shadow.camera.left = -2.6;
key.shadow.camera.right = 2.6;
key.shadow.camera.top = 2.2;
key.shadow.camera.bottom = -2.2;
key.shadow.camera.near = 0.2;
key.shadow.camera.far = 9;
key.shadow.bias = -0.0012;
key.shadow.radius = 3;
scene.add(key);

const fill = new THREE.DirectionalLight(0xd8d2c6, 0.5);
fill.position.set(2.4, 1.6, -1.6);
scene.add(fill);

/* table */
const tableMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#1c1216'), roughness: 0.94 });
const table = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), tableMat);
table.rotation.x = -Math.PI / 2;
table.receiveShadow = true;
scene.add(table);

/* ---------------- book ---------------- */
const book = new THREE.Group();
scene.add(book);

const coverMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#6d3227'), roughness: 0.82 });
const cover = new THREE.Mesh(new THREE.BoxGeometry(B + 0.09, 0.028, H + 0.09), coverMat);
cover.position.y = 0.014;
cover.castShadow = true;
cover.receiveShadow = true;
book.add(cover);

const stackMat = new THREE.MeshStandardMaterial({ color: new THREE.Color('#e7d9b6'), roughness: 0.95 });
const stack = new THREE.Mesh(new THREE.BoxGeometry(B + 0.02, 0.045, H + 0.03), stackMat);
stack.position.y = 0.0455;
stack.castShadow = true;
stack.receiveShadow = true;
book.add(stack);

const spine = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, H + 0.02), new THREE.MeshStandardMaterial({ color: new THREE.Color('#4b2118'), roughness: 0.9 }));
spine.position.set(0, 0.05, 0);
book.add(spine);

const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.006, 0.34), new THREE.MeshStandardMaterial({ color: new THREE.Color('#b03a2b'), roughness: 0.9 }));
ribbon.position.set(0.02, DECK + 0.004, H / 2 - 0.14);
book.add(ribbon);

const pageMatL = new THREE.MeshStandardMaterial({ roughness: 0.97 });
const pageMatR = new THREE.MeshStandardMaterial({ roughness: 0.97 });
const pageGeo = new THREE.PlaneGeometry(L - 0.02, H - 0.02).rotateX(-Math.PI / 2);
const leftPage = new THREE.Mesh(pageGeo, pageMatL);
leftPage.position.set(-L / 2, DECK, 0);
leftPage.receiveShadow = true;
book.add(leftPage);
const rightPage = new THREE.Mesh(pageGeo.clone(), pageMatR);
rightPage.position.set(L / 2, DECK, 0);
rightPage.receiveShadow = true;
book.add(rightPage);

/* turning sheet */
const turnGeo = new THREE.PlaneGeometry(L - 0.02, H - 0.02, 36, 1);
turnGeo.translate((L - 0.02) / 2, 0, 0);
turnGeo.rotateX(-Math.PI / 2);
const turnBase = Float32Array.from(turnGeo.attributes.position.array);

const pageFrontMat = new THREE.MeshStandardMaterial({ roughness: 0.97, side: THREE.FrontSide });
const pageBackMat = new THREE.MeshStandardMaterial({ roughness: 0.97, side: THREE.BackSide });
const pageFront = new THREE.Mesh(turnGeo, pageFrontMat);
const pageBack = new THREE.Mesh(turnGeo, pageBackMat);
pageFront.castShadow = true;
pageFront.visible = false;
pageBack.visible = false;
book.add(pageFront, pageBack);

/* ---------------- state ---------------- */
const BASE_ROT = (25 * Math.PI) / 180;
const state = {
  index: 0,
  current: null,
  turn: { active: false, dir: 1, p: 0, auto: false, target: 0 },
  drag: null,
  bookRot: BASE_ROT,
  reduced: false,
};

const texturesL = CHAPTERS.map((ch, i) => spreadTexture(ch.id, i, 'L'));
const texturesR = CHAPTERS.map((ch, i) => spreadTexture(ch.id, i, 'R'));

function buildDiorama(i) {
  if (state.current?.group) {
    book.remove(state.current.group);
    state.current.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m) => {
          if (m.map) m.map.dispose();
          m.dispose();
        });
      }
    });
  }
  state.current = buildChapter(CHAPTERS[i].id);
  const g = state.current.group;
  g.position.set(0, DECK + 0.004, 0);
  g.scale.set(1, 0.02, 1);
  g.userData.pop = 0;
  book.add(g);
}

function applyChapter(i, { animate = false } = {}) {
  state.index = Math.max(0, Math.min(CHAPTERS.length - 1, i));
  pageMatL.map = texturesL[state.index];
  pageMatR.map = texturesR[state.index];
  pageMatL.needsUpdate = true;
  pageMatR.needsUpdate = true;

  buildDiorama(state.index);
  updateUI();
  animateTable(CHAPTERS[state.index].table);
  if (animate) rustle();
}

/* ---------------- page turning ---------------- */
function setCurl(p, sign) {
  const pos = turnGeo.attributes.position;
  const a = Math.PI * p;
  const base = turnBase;
  for (let i = 0; i < pos.count; i++) {
    const x0 = base[i * 3];
    const z = base[i * 3 + 2];
    const s = x0 / L;

    // rigid rotation about the spine
    const xr = L * s * Math.cos(a);
    const yr = L * s * Math.sin(a);

    // curled-paper shape: the sheet wraps along an arc of radius L / a
    const xa = a > 0.001 ? (L / a) * Math.sin(a * s) : L * s;
    const ya = a > 0.001 ? (L / a) * (1 - Math.cos(a * s)) : 0;

    // blend, so the sheet is round in the middle of the turn and flat at both ends
    const w = Math.sin(a);
    pos.array[i * 3] = sign * (xr + (xa - xr) * w);
    pos.array[i * 3 + 1] = yr + (ya - yr) * w;
    pos.array[i * 3 + 2] = z;
  }
  pos.needsUpdate = true;
  turnGeo.computeVertexNormals();
}

function beginTurn(dir, auto = true) {
  if (state.turn.active) return false;
  const next = state.index + dir;
  if (next < 0 || next >= CHAPTERS.length) return false;

  const t = state.turn;
  t.active = true;
  t.dir = dir;
  t.p = 0;
  t.auto = auto;
  t.target = auto ? 1 : 0;

  if (dir > 0) {
    pageFrontMat.map = texturesR[state.index];
    pageBackMat.map = texturesL[next];
  } else {
    pageFrontMat.map = texturesL[state.index];
    pageBackMat.map = texturesR[next];
  }
  pageFrontMat.needsUpdate = true;
  pageBackMat.needsUpdate = true;

  pageFront.visible = true;
  pageBack.visible = true;
  rightPage.visible = dir > 0 ? false : true;
  leftPage.visible = dir > 0 ? true : false;
  setCurl(0, dir);
  return true;
}

function commitTurn() {
  const t = state.turn;
  const next = state.index + t.dir;
  t.active = false;
  t.p = 0;
  pageFront.visible = false;
  pageBack.visible = false;
  rightPage.visible = true;
  leftPage.visible = true;
  pageMatL.map = texturesL[next];
  pageMatR.map = texturesR[next];
  pageMatL.needsUpdate = true;
  pageMatR.needsUpdate = true;
  state.index = next;
  buildDiorama(next);
  updateUI();
  animateTable(CHAPTERS[next].table);
  if (t.dir > 0) rustle();
  else rustle();
  history.pushState({ chapter: CHAPTERS[next].id }, '', '#' + CHAPTERS[next].id);
}

function cancelTurn() {
  const t = state.turn;
  t.active = false;
  t.p = 0;
  pageFront.visible = false;
  pageBack.visible = false;
  rightPage.visible = true;
  leftPage.visible = true;
}

/* ---------------- table colour ---------------- */
const tableTarget = new THREE.Color('#1c1216');
let tableFrom = new THREE.Color('#1c1216');
let tableT = 1;

function animateTable(hex) {
  tableFrom = tableMat.color.clone();
  tableTarget.set(hex);
  tableT = 0;
}

/* ---------------- audio ---------------- */
let audioCtx = null;
let soundOn = false;

/* P5-ish turn: kick drum + short guitar stab */
function rustle() {
  if (!soundOn || !audioCtx) return;
  const t0 = audioCtx.currentTime;

  const kick = audioCtx.createOscillator();
  const kg = audioCtx.createGain();
  kick.frequency.setValueAtTime(150, t0);
  kick.frequency.exponentialRampToValueAtTime(46, t0 + 0.15);
  kg.gain.setValueAtTime(0.34, t0);
  kg.gain.exponentialRampToValueAtTime(0.001, t0 + 0.26);
  kick.connect(kg).connect(audioCtx.destination);
  kick.start(t0);
  kick.stop(t0 + 0.28);

  [0, 4, 7].forEach((semi, i) => {
    const o = audioCtx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = 196 * Math.pow(2, semi / 12);
    const f = audioCtx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 2400;
    const g = audioCtx.createGain();
    const t = t0 + i * 0.014;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.1, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    o.connect(f).connect(g).connect(audioCtx.destination);
    o.start(t);
    o.stop(t + 0.44);
  });
}

/* short paper clack for机关 clicks */
function clack() {
  if (!soundOn || !audioCtx) return;
  const t0 = audioCtx.currentTime;
  const o = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  o.type = 'square';
  o.frequency.setValueAtTime(320, t0);
  o.frequency.exponentialRampToValueAtTime(120, t0 + 0.08);
  g.gain.setValueAtTime(0.16, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.1);
  o.connect(g).connect(audioCtx.destination);
  o.start(t0);
  o.stop(t0 + 0.12);
}

/* ---------------- UI ---------------- */
const $ = (id) => document.getElementById(id);

function updateUI() {
  const ch = CHAPTERS[state.index];
  $('ch-num').textContent = `CHAPTER ${ch.no} / 0${CHAPTERS.length}`;
  $('ch-title').textContent = ch.name;
  $('ch-en').textContent = ch.en;
  $('ch-region').textContent = ch.region;
  $('ch-hint').textContent = ch.hint;
  $('ch-story').textContent = ch.story;
  $('turn-count').textContent = `${ch.no} / 0${CHAPTERS.length}`;
  document.querySelectorAll('#dots .dot').forEach((d, i) => d.classList.toggle('on', i === state.index));
  $('card-kick').textContent = `CHAPTER ${ch.no} · ${ch.region}`;
  $('card-title').textContent = ch.name;
  $('card-en').textContent = `${ch.en} · ${ch.quote}`;
  $('card-story').textContent = ch.story;
  $('card-note').textContent = ch.note;
  $('card-prop').querySelector('span').textContent = ch.prop;
  document.querySelectorAll('#mapsvg .pin').forEach((p, i) => {
    p.querySelector('circle.pin-dot').setAttribute('fill', i === state.index ? '#c9a96a' : '#d40000');
  });
}

CHAPTERS.forEach((ch, i) => {
  const d = document.createElement('button');
  d.className = 'dot' + (i === 0 ? ' on' : '');
  d.setAttribute('aria-label', `第 ${ch.no} 页：${ch.name}`);
  d.addEventListener('click', () => goTo(i));
  $('dots').appendChild(d);
});

function goTo(i) {
  if (state.turn.active || i === state.index) return;
  closeCard();
  const dir = i > state.index ? 1 : -1;
  const steps = Math.abs(i - state.index);
  let done = 0;
  const step = () => {
    if (done >= steps) return;
    if (!beginTurn(dir, true)) return;
    done++;
    const wait = () => {
      if (state.turn.active) return requestAnimationFrame(wait);
      if (done < steps) return step();
    };
    requestAnimationFrame(wait);
  };
  step();
}

/* map */
const svg = $('mapsvg');
svg.innerHTML = `
  <rect x="14" y="14" width="532" height="272" fill="#f4f1e6" stroke="#0c0c0f" stroke-width="3"/>
  <path d="M14 96 L546 62 M14 190 L546 156" stroke="#d40000" stroke-width="10" opacity="0.14"/>
  <path d="M120 250 C200 210 260 230 330 196 C400 162 470 178 512 140" fill="none" stroke="#d40000" stroke-width="2.5" stroke-dasharray="9 8"/>
  ${CHAPTERS.map((ch, i) => {
    const [x, y] = MAP_PINS[i];
    return `<g class="pin" data-i="${i}" transform="translate(${x} ${y})">
      <rect x="-15" y="-15" width="30" height="30" fill="#0c0c0f" transform="rotate(-10)"/>
      <circle class="pin-dot" r="10" fill="#d40000"/>
      <text x="0" y="5" text-anchor="middle" font-size="12" font-weight="700" font-family="Arial, sans-serif" fill="#f4f1e6">${i + 1}</text>
    </g>`;
  }).join('')}
  <text x="24" y="278" font-size="11" letter-spacing="4" font-family="Arial, sans-serif" fill="#0c0c0f" opacity="0.6">PAPER THIEVES · 七座殿堂</text>
`;
svg.querySelectorAll('.pin').forEach((p) =>
  p.addEventListener('click', () => {
    closeMap();
    goTo(Number(p.dataset.i));
  }),
);

function openMap() {
  $('map').classList.add('show');
}
function closeMap() {
  $('map').classList.remove('show');
}
function openCard() {
  $('card').classList.add('show');
}
function closeCard() {
  $('card').classList.remove('show');
}

$('readpage').addEventListener('click', () => {
  openCard();
  rustle();
});
$('card-close').addEventListener('click', closeCard);
$('card-prop').addEventListener('click', () => triggerProp(true));
$('mapbtn').addEventListener('click', openMap);
$('map-close').addEventListener('click', closeMap);
$('map').addEventListener('click', (e) => {
  if (e.target === $('map')) closeMap();
});
$('next').addEventListener('click', () => beginTurn(1, true));
$('prev').addEventListener('click', () => beginTurn(-1, true));
$('reset').addEventListener('click', () => {
  state.bookRot = BASE_ROT;
  book.rotation.y = BASE_ROT;
  frameBook();
  toast('已复位视角');
});
$('sound').addEventListener('click', () => {
  soundOn = !soundOn;
  if (soundOn && !audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (soundOn && audioCtx.state === 'suspended') audioCtx.resume();
  $('sound').querySelector('span').textContent = soundOn ? '声音：开' : '声音：关';
  $('sound').classList.toggle('on', soundOn);
  $('sound').setAttribute('aria-pressed', String(soundOn));
});

$('motion').addEventListener('click', () => {
  state.reduced = !state.reduced;
  document.body.classList.toggle('reduce', state.reduced);
  $('motion').querySelector('span').textContent = state.reduced ? '动效：关' : '减少动效';
  $('motion').classList.toggle('on', state.reduced);
  $('motion').setAttribute('aria-pressed', String(state.reduced));
  toast(state.reduced ? '已关闭翻页卷曲' : '已恢复翻页卷曲');
});
let toastTimer = 0;
function toast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1600);
}

/* ---------------- props ---------------- */
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function triggerProp(fromCard = false) {
  if (!state.current) return;
  state.current.trigger();
  clack();
  if (!fromCard) toast(CHAPTERS[state.index].prop);
}

/* ---------------- pointer ---------------- */
let downX = 0;
let downY = 0;
let mode = null;
let dragStartRot = BASE_ROT;

canvas.addEventListener('pointerdown', (e) => {
  downX = e.clientX;
  downY = e.clientY;
  mode = null;
  dragStartRot = state.bookRot;

  const rect = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);

  if (state.current) {
    const hits = raycaster.intersectObjects(state.current.hotspots || [], true);
    if (hits.length) {
      triggerProp();
      mode = 'prop';
      return;
    }
  }
  const pageHits = raycaster.intersectObjects([leftPage, rightPage], false);
  if (pageHits.length && !state.turn.active) {
    mode = pageHits[0].object === rightPage ? 'turnF' : 'turnB';
  } else {
    mode = 'table';
  }
  canvas.setPointerCapture(e.pointerId);
});

canvas.addEventListener('pointermove', (e) => {
  if (!mode) return;
  const dx = e.clientX - downX;

  if (mode === 'table') {
    state.bookRot = Math.max(-0.95, Math.min(0.95, dragStartRot + dx * 0.0016));
    book.rotation.y = state.bookRot;
    return;
  }

  if (mode === 'turnF' || mode === 'turnB') {
    const dir = mode === 'turnF' ? 1 : -1;
    const amount = Math.max(0, (dir === 1 ? -dx : dx) / 280);
    if (!state.turn.active) {
      if (amount <= 0.02) return;
      if (!beginTurn(dir, false)) return;
    }
    state.turn.p = Math.min(1, amount);
  }
});

function endDrag() {
  if (state.turn.active && !state.turn.auto) {
    state.turn.auto = true;
    state.turn.target = state.turn.p > 0.5 ? 1 : 0;
  }
  mode = null;
}
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    beginTurn(1, true);
  }
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    beginTurn(-1, true);
  }
  if (e.key === 'Escape') {
    closeCard();
    closeMap();
  }
});

/* ---------------- routing ---------------- */
function chapterFromHash() {
  const id = location.hash.replace('#', '');
  const i = CHAPTERS.findIndex((c) => c.id === id);
  return i < 0 ? 0 : i;
}
window.addEventListener('popstate', () => {
  const i = chapterFromHash();
  if (i !== state.index) {
    state.turn.active = false;
    pageFront.visible = false;
    pageBack.visible = false;
    rightPage.visible = true;
    leftPage.visible = true;
    applyChapter(i);
  }
});

/* ---------------- resize / loop ---------------- */
function frameBook() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  camera.aspect = w / h;
  camera.fov = w / h < 0.85 ? 38 : 32;
  const vf = (camera.fov * Math.PI) / 180;
  const hf = 2 * Math.atan(Math.tan(vf / 2) * camera.aspect);
  const dist = (B * 1.1) / 2 / Math.tan(hf / 2);
  const ang = (32 * Math.PI) / 180;
  camera.position.set(0, dist * Math.sin(ang) + 0.12, dist * Math.cos(ang));
  camera.lookAt(0, 0.08, 0);
  camera.updateProjectionMatrix();
}

function resize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  renderer.setSize(w, h, false);
  frameBook();
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
let elapsed = 0;

function animate() {
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;

  const t = state.turn;
  if (t.active) {
    if (t.auto) {
      const dirp = t.target > t.p ? 1 : -1;
      t.p += dirp * (dt / (state.reduced ? 0.24 : 0.9));
      if (t.p >= 1) {
        t.p = 1;
        setCurl(1, t.dir);
        commitTurn();
      } else if (t.p <= 0) {
        t.p = 0;
        cancelTurn();
      } else if (!state.reduced) {
        setCurl(t.p * t.p * (3 - 2 * t.p), t.dir);
      }
    } else {
      setCurl(t.p * t.p * (3 - 2 * t.p), t.dir);
    }
  }

  if (tableT < 1) {
    tableT = Math.min(1, tableT + dt / 1.1);
    tableMat.color.copy(tableFrom).lerp(tableTarget, tableT);
    hemi.groundColor.copy(new THREE.Color('#241a1e')).lerp(new THREE.Color('#120a0d'), tableT);
  }

  if (state.current) {
    const g = state.current.group;
    if (g.userData.pop < 1) {
      g.userData.pop = Math.min(1.08, g.userData.pop + dt / 0.42);
      const p = g.userData.pop;
      const s = p < 1 ? 1 - Math.pow(1 - p, 3) * 0.98 : 1 + Math.sin((p - 1) * 12) * 0.04;
      g.scale.set(1, Math.max(0.02, s), 1);
    }
    state.current.update(dt, elapsed);
  }

  if (mode !== 'table' && Math.abs(state.bookRot - BASE_ROT) > 0.002) {
    state.bookRot += (BASE_ROT - state.bookRot) * Math.min(1, dt * 3.4);
    book.rotation.y = state.bookRot;
  }

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

/* fallback when WebGL is unavailable */
function showFallback() {
  const box = document.createElement('div');
  box.style.cssText =
    'position:fixed;inset:0;background:#0c0c0f;color:#f4f1e6;font-family:Georgia,serif;padding:48px 32px;overflow:auto;z-index:99';
  box.innerHTML =
    '<h1 style="font-size:26px;margin:0 0 8px;text-shadow:3px 3px 0 #d40000">纸影怪盗团 · TAKE YOUR HEART</h1><p style="opacity:.7;margin:0 0 22px">你的浏览器暂时无法启动 WebGL，这里先把七座殿堂用文字列出来。</p>' +
    CHAPTERS.map(
      (c) => `<article style="max-width:620px;margin:0 0 20px"><h2 style="font-size:19px;margin:0 0 6px">${c.no}. ${c.name}</h2><p style="margin:0 0 6px;opacity:.85">${c.story}</p><p style="margin:0;opacity:.6;font-size:13px">${c.note}</p></article>`,
    ).join('');
  document.body.appendChild(box);
}

/* boot */
book.rotation.y = BASE_ROT;
applyChapter(chapterFromHash());
if (!location.hash) history.replaceState({ chapter: CHAPTERS[0].id }, '', '#' + CHAPTERS[0].id);
animate();