/* Low-poly paper dioramas: seven Persona-5-flavoured palaces, all built from code. */
import * as THREE from 'three';
import { puppet } from './textures.js';

const P = {
  red: '#d40000',
  crimson: '#9c0010',
  ink: '#0e0e11',
  black: '#191a1f',
  white: '#f4f1e6',
  paper: '#e7dfcb',
  gold: '#c9a96a',
  goldDeep: '#a9863f',
  blue: '#2e6ea8',
  navy: '#1b2b45',
  steel: '#9aa0a6',
  sand: '#cf8f52',
  skin: '#f7e8d2',
};

function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness: 0.94,
    metalness: 0,
    flatShading: true,
    ...opts,
  });
}

function box(parent, w, h, d, color, x, y, z, opts = {}) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, opts));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function card(parent, w, h, color, x, y, z, ry = 0, opts = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat(color, { side: THREE.DoubleSide, ...opts }));
  m.position.set(x, y, z);
  m.rotation.y = ry;
  m.castShadow = true;
  parent.add(m);
  return m;
}

function cyl(parent, rt, rb, h, color, x, y, z, seg = 10) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(color));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function cone(parent, r, h, color, x, y, z, seg = 8) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat(color));
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function checker(parent, cols, rows, tw, td, c1, c2, y, colorFor) {
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const c = colorFor ? colorFor(i, j) : (i + j) % 2 ? c1 : c2;
      box(parent, tw, 0.012, td, c, (i - (cols - 1) / 2) * tw, y, (j - (rows - 1) / 2) * td);
    }
  }
}

function radialTexture(text, fill = '#d40000', ink = '#f4f1e6') {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = fill;
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = ink;
  g.font = '800 92px Georgia, serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 64, 70);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* flat paper character: head + body + tail */
function character(kind, scale) {
  const g = new THREE.Group();
  const part = (name, w, h, y, z) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({
        map: puppet(kind, name),
        transparent: true,
        alphaTest: 0.35,
        roughness: 1,
        side: THREE.DoubleSide,
      }),
    );
    m.position.set(0, y, z);
    m.castShadow = true;
    g.add(m);
    return m;
  };
  const tail = part('tail', 0.13, 0.13, 0.075, -0.015);
  const body = part('body', 0.17, 0.2, 0.1, 0);
  const head = part('head', 0.15, 0.15, 0.225, 0.005);
  // pale paper halo so black coats still read on black tiles
  const halo = new THREE.Mesh(
    new THREE.CircleGeometry(0.145, 20).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#f4f1e6'), transparent: true, opacity: 0.46, depthWrite: false }),
  );
  halo.position.y = 0.002;
  g.add(halo);
  g.scale.setScalar(scale * 1.28);
  return { group: g, body, head, tail };
}

function place(g, fig, x, z, ry = 0) {
  fig.group.position.set(x, 0, z);
  // keep the flat card readable: never turn it past a three-quarter view
  fig.group.rotation.y = Math.max(-0.42, Math.min(0.42, ry));
  g.add(fig.group);
  return fig;
}

/* ---------------- 01 · velvet room prison ---------------- */
function buildVelvet() {
  const g = new THREE.Group();
  checker(g, 9, 7, 0.24, 0.22, P.red, P.ink, 0.006);

  // blue cage at the back
  for (let i = 0; i < 9; i++) {
    cyl(g, 0.006, 0.006, 0.46, P.blue, -0.64 + i * 0.16, 0.23, -0.55, 6);
  }
  box(g, 1.42, 0.03, 0.03, P.blue, 0, 0.46, -0.55);
  box(g, 1.42, 0.03, 0.03, P.blue, 0, 0.05, -0.55);

  // prison tower
  box(g, 0.54, 0.06, 0.46, P.black, 0, 0.035, -0.22);
  box(g, 0.42, 0.62, 0.34, P.paper, 0, 0.37, -0.22);
  for (let i = 0; i < 3; i++) {
    card(g, 0.06, 0.1, P.ink, -0.1 + i * 0.1, 0.62, -0.048);
    card(g, 0.06, 0.1, P.ink, -0.1 + i * 0.1, 0.44, -0.048);
  }
  cone(g, 0.32, 0.22, P.red, 0, 0.79, -0.22, 4);
  cyl(g, 0.01, 0.01, 0.2, P.gold, 0, 0.99, -0.22, 5);

  // hinged doors
  const doorL = new THREE.Group();
  doorL.position.set(-0.13, 0.15, -0.046);
  box(doorL, 0.13, 0.22, 0.014, P.gold, 0.065, 0, 0);
  g.add(doorL);
  const doorR = new THREE.Group();
  doorR.position.set(0.13, 0.15, -0.046);
  box(doorR, 0.13, 0.22, 0.014, P.gold, -0.065, 0, 0);
  g.add(doorR);

  // Arsène behind the door
  const wings = new THREE.Group();
  wings.position.set(0, 0.2, -0.02);
  [-1, 1].forEach((d) => {
    const w = card(wings, 0.22, 0.26, P.crimson, d * 0.11, 0.06, 0, d * 0.9);
    w.rotation.z = d * 0.4;
  });
  cyl(wings, 0.02, 0.02, 0.2, P.ink, 0, -0.02, 0, 6);
  const mask = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), mat(P.white));
  mask.position.set(0, 0.12, 0.02);
  wings.add(mask);
  g.add(wings);

  const joker = place(g, character('joker', 1.15), -0.5, 0.2, 0.5);
  const mona = place(g, character('mona', 1.08), 0.52, 0.22, -0.5);

  let open = 0;
  return {
    group: g,
    hotspots: [doorL, doorR],
    trigger: () => {
      open = 1;
    },
    update: (dt, t) => {
      open = Math.max(0, open - dt * 0.32);
      const o = open > 0 ? Math.min(1, (1.5 - open) * 2.2) : 0;
      doorL.rotation.y = -o * 1.9;
      doorR.rotation.y = o * 1.9;
      wings.rotation.y = Math.sin(t * 1.4) * 0.16;
      wings.scale.setScalar(0.85 + Math.sin(t * 2.2) * 0.05 + o * 0.3);
      joker.head.rotation.z = Math.sin(t * 1.6) * 0.06;
      mona.tail.rotation.z = Math.sin(t * 2.8) * 0.3;
    },
  };
}

/* ---------------- 02 · castle of lust ---------------- */
function buildCastle() {
  const g = new THREE.Group();
  box(g, 2.2, 0.02, 1.2, P.ink, 0, 0.01, 0);
  checker(g, 8, 5, 0.26, 0.22, P.crimson, P.black, 0.02);

  // keep
  box(g, 0.44, 0.52, 0.36, P.paper, 0, 0.28, -0.3);
  for (let i = 0; i < 5; i++) {
    box(g, 0.06, 0.07, 0.06, P.paper, -0.2 + i * 0.1, 0.56, -0.3);
  }
  box(g, 0.16, 0.2, 0.02, P.ink, 0, 0.16, -0.115);
  cone(g, 0.1, 0.16, P.red, 0, 0.66, -0.3, 4);

  // side towers
  [-1, 1].forEach((d) => {
    cyl(g, 0.09, 0.1, 0.46, P.paper, d * 0.42, 0.25, -0.28, 8);
    cone(g, 0.13, 0.22, P.red, d * 0.42, 0.59, -0.28, 6);
    card(g, 0.04, 0.07, P.ink, d * 0.42, 0.3, -0.19);
  });

  // crown above the keep
  const crown = new THREE.Group();
  crown.position.set(0, 0.79, -0.3);
  cyl(crown, 0.08, 0.07, 0.05, P.gold, 0, 0, 0, 10);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    cone(crown, 0.022, 0.09, P.gold, Math.cos(a) * 0.07, 0.06, Math.sin(a) * 0.07, 4);
  }
  g.add(crown);

  // gate + soldiers
  const gate = box(g, 0.2, 0.18, 0.03, P.gold, 0, 0.1, 0.06);
  const soldiers = [];
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Group();
    box(s, 0.05, 0.05, 0.05, P.black, 0, 0.03, 0);
    box(s, 0.07, 0.05, 0.05, P.white, 0, 0.08, 0);
    s.position.set((i - 1) * 0.03, 0, 0.1);
    s.scale.setScalar(0.001);
    g.add(s);
    soldiers.push(s);
  }

  const joker = place(g, character('joker', 1.12), -0.56, 0.2, 0.7);
  const skull = place(g, character('skull', 1.05), 0.58, 0.18, -0.8);

  let fall = 0;
  let rush = 0;
  return {
    group: g,
    hotspots: [gate, crown],
    trigger: () => {
      fall = 1;
      rush = 1;
    },
    update: (dt, t) => {
      if (fall > 0) {
        fall = Math.max(0, fall - dt * 0.55);
        const p = 1 - fall;
        crown.position.y = 0.79 - Math.min(1, p * 1.4) * 0.5 - Math.abs(Math.sin(p * 16)) * 0.05 * fall;
        crown.rotation.z = Math.sin(p * 12) * 0.2 * fall;
      }
      if (rush > 0) {
        rush = Math.max(0, rush - dt * 0.5);
        soldiers.forEach((s, i) => {
          const k = 1 - rush;
          s.scale.setScalar(Math.min(1, k * 3));
          s.position.z = 0.1 + k * (0.35 + i * 0.04);
          s.position.x = (i - 1) * (0.05 + k * 0.16);
        });
      }
      joker.head.rotation.z = Math.sin(t * 1.5) * 0.06;
      skull.head.rotation.z = Math.sin(t * 1.9 + 1) * 0.07;
    },
  };
}

/* ---------------- 03 · museum of vanity ---------------- */
function buildMuseum() {
  const g = new THREE.Group();
  checker(g, 9, 7, 0.23, 0.2, P.black, P.white, 0.006);

  // back wall with gold frames
  box(g, 1.5, 0.6, 0.03, P.paper, 0, 0.3, -0.5);
  const frames = [];
  for (let i = 0; i < 3; i++) {
    const fr = new THREE.Group();
    fr.position.set(-0.36 + i * 0.36, 0.32, -0.47);
    box(fr, 0.24, 0.3, 0.02, P.gold, 0, 0, 0);
    card(fr, 0.19, 0.25, i === 1 ? P.white : P.ink, 0, 0, 0.012);
    g.add(fr);
    frames.push(fr);
  }
  // the secret treasure behind frame 2
  const crown = new THREE.Group();
  crown.position.set(0, 0.32, -0.46);
  cyl(crown, 0.05, 0.045, 0.035, P.gold, 0, 0, 0, 10);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    cone(crown, 0.014, 0.055, P.gold, Math.cos(a) * 0.042, 0.04, Math.sin(a) * 0.042, 4);
  }
  g.add(crown);

  // twisted statue: horse head on a human body
  const statue = new THREE.Group();
  statue.position.set(0, 0, -0.1);
  box(statue, 0.22, 0.08, 0.22, P.black, 0, 0.04, 0);
  box(statue, 0.1, 0.24, 0.1, P.white, 0, 0.2, 0);
  const head = new THREE.Group();
  head.position.set(0, 0.38, 0);
  box(head, 0.11, 0.1, 0.12, P.white, 0, 0, 0);
  box(head, 0.07, 0.06, 0.14, P.gold, 0, -0.02, 0.11);
  cone(head, 0.02, 0.06, P.white, -0.04, 0.08, -0.02, 4);
  cone(head, 0.02, 0.06, P.white, 0.04, 0.08, -0.02, 4);
  statue.add(head);
  g.add(statue);

  // spotlights
  for (let i = 0; i < 3; i++) {
    const beam = new THREE.Mesh(
      new THREE.ConeGeometry(0.1, 0.4, 8, 1, true),
      new THREE.MeshBasicMaterial({ color: P.gold, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }),
    );
    beam.position.set(-0.36 + i * 0.36, 0.5, -0.44);
    g.add(beam);
  }

  const joker = place(g, character('joker', 1.1), -0.54, 0.18, 0.8);
  const fox = place(g, character('fox', 1.05), 0.56, 0.18, -0.7);

  let flip = 0;
  return {
    group: g,
    hotspots: [frames[1], statue],
    trigger: () => {
      flip = 1;
    },
    update: (dt, t) => {
      flip = Math.max(0, flip - dt * 0.45);
      const p = 1 - flip;
      frames[1].rotation.y = p < 0.5 ? p * 2 * Math.PI : Math.PI * 2 * p;
      crown.visible = p > 0.35 || flip > 0;
      crown.scale.setScalar(0.8 + Math.sin(t * 2) * 0.05);
      head.rotation.y = Math.sin(t * 0.7 + p * 4) * 0.5;
      statue.rotation.z = Math.sin(t * 0.5) * 0.02;
      joker.head.rotation.z = Math.sin(t * 1.5) * 0.05;
      fox.head.rotation.z = Math.sin(t * 1.4 + 2) * 0.06;
    },
  };
}

/* ---------------- 04 · pyramid of wrath ---------------- */
function buildPyramid() {
  const g = new THREE.Group();
  box(g, 2.3, 0.02, 1.25, P.sand, 0, 0.01, 0);
  // dunes
  [-1, 1].forEach((d) => {
    cone(g, 0.42, 0.1, '#c07f45', d * 0.72, 0.03, 0.32, 6);
  });

  // pyramid: lower body + liftable cap
  const body = cone(g, 0.4, 0.5, P.gold, 0, 0.26, -0.18, 4);
  body.rotation.y = Math.PI / 4;
  const cap = new THREE.Group();
  cap.position.set(0, 0.44, -0.18);
  const capMesh = cone(cap, 0.085, 0.11, P.gold, 0, 0, 0, 4);
  capMesh.rotation.y = Math.PI / 4;
  g.add(cap);

  // hieroglyph strips
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    box(g, 0.02, 0.06, 0.012, P.ink, Math.cos(a) * 0.22, 0.2 + (i % 3) * 0.05, -0.18 + Math.sin(a) * 0.22);
  }

  // glowing core
  const core = new THREE.Mesh(
    new THREE.SphereGeometry(0.06, 10, 8),
    new THREE.MeshStandardMaterial({ color: P.blue, emissive: new THREE.Color(P.blue), emissiveIntensity: 0.4, roughness: 0.4 }),
  );
  core.position.set(0, 0.3, -0.18);
  core.scale.setScalar(0.001);
  g.add(core);

  // sun disc + vultures
  const sun = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), mat(P.red, { side: THREE.DoubleSide, emissive: new THREE.Color(P.red), emissiveIntensity: 0.3 }));
  sun.position.set(0.55, 0.62, -0.55);
  g.add(sun);
  const birds = [];
  [-1, 1].forEach((d) => {
    const b = new THREE.Group();
    const wL = card(b, 0.06, 0.022, P.ink, -0.03, 0.012, 0);
    wL.rotation.z = 0.42;
    const wR = card(b, 0.06, 0.022, P.ink, 0.03, 0.012, 0);
    wR.rotation.z = -0.42;
    b.position.set(d * 0.4, 0.55, -0.42);
    g.add(b);
    birds.push(b);
  });

  const joker = place(g, character('joker', 1.12), -0.58, 0.2, 0.8);
  const panther = place(g, character('panther', 1.05), 0.54, 0.2, -0.6);

  let split = 0;
  return {
    group: g,
    hotspots: [cap, core],
    trigger: () => {
      split = 1;
    },
    update: (dt, t) => {
      split = Math.max(0, split - dt * 0.4);
      const p = split;
      cap.position.y = 0.44 + Math.min(1, p * 1.6) * 0.32;
      cap.rotation.y = p * 0.6;
      core.scale.setScalar(Math.max(0.001, Math.min(1, p * 2) * (1 + Math.sin(t * 5) * 0.08)));
      sun.scale.setScalar(1 + Math.sin(t * 1.2) * 0.04);
      birds.forEach((b, i) => {
        b.position.x = Math.sin(t * 0.6 + i * 2) * 0.55;
        b.position.y = 0.55 + Math.sin(t * 1.4 + i) * 0.05;
        b.rotation.z = Math.sin(t * 1.2 + i) * 0.2;
      });
      joker.head.rotation.z = Math.sin(t * 1.5) * 0.05;
      panther.tail.rotation.z = Math.sin(t * 3) * 0.25;
    },
  };
}

/* ---------------- 05 · space station of gluttony ---------------- */
function buildSpace() {
  const g = new THREE.Group();
  box(g, 2.3, 0.02, 1.25, P.ink, 0, 0.01, 0);
  // grid platform
  for (let i = 0; i < 9; i++) {
    box(g, 2.1, 0.012, 0.012, P.steel, 0, 0.03, -0.5 + i * 0.125);
  }
  for (let i = 0; i < 13; i++) {
    box(g, 0.012, 0.012, 1.1, P.steel, -1.0 + i * 0.17, 0.03, 0);
  }

  // rocket
  const rocket = new THREE.Group();
  rocket.position.set(0, 0.06, -0.14);
  cyl(rocket, 0.075, 0.085, 0.34, P.white, 0, 0.17, 0, 10);
  cone(rocket, 0.077, 0.16, P.red, 0, 0.42, 0, 10);
  [-1, 1].forEach((d) => {
    box(rocket, 0.03, 0.12, 0.07, P.red, d * 0.085, 0.08, 0);
  });
  box(rocket, 0.03, 0.12, 0.07, P.red, 0, 0.08, 0.085);
  cyl(rocket, 0.04, 0.05, 0.03, P.gold, 0, 0.34, 0, 10);
  const flame = cone(rocket, 0.06, 0.22, P.gold, 0, -0.06, 0, 8);
  flame.rotation.x = Math.PI;
  flame.scale.set(0.001, 0.001, 0.001);
  rocket.scale.setScalar(1.55);
  g.add(rocket);

  // gantry towers + stars
  [-0.3, 0.3].forEach((x) => {
    box(g, 0.02, 0.62, 0.02, P.steel, x, 0.31, -0.14);
    box(g, 0.09, 0.012, 0.012, P.red, x * 0.75, 0.5, -0.14);
  });
  for (let i = 0; i < 9; i++) {
    const sx = -0.9 + ((i * 37) % 100) / 100 * 1.8;
    const sy = 0.6 + ((i * 53) % 100) / 100 * 0.28;
    card(g, 0.018, 0.018, P.white, sx, sy, -0.5);
  }

  // red planet with ring
  const planet = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), mat(P.crimson, { emissive: new THREE.Color(P.crimson), emissiveIntensity: 0.18 }));
  planet.scale.setScalar(1.15);
  planet.position.set(0.66, 0.56, -0.55);
  g.add(planet);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.012, 6, 24), mat(P.gold));
  ring.position.copy(planet.position);
  ring.rotation.set(1.2, 0.4, 0);
  g.add(ring);

  // astronaut cards
  const astros = [];
  [-1, 1].forEach((d, i) => {
    const a = new THREE.Group();
    box(a, 0.06, 0.06, 0.03, P.white, 0, 0, 0);
    box(a, 0.04, 0.03, 0.03, P.steel, 0, 0, 0.03);
    a.position.set(d * 0.55, 0.42 + i * 0.1, 0.18);
    g.add(a);
    astros.push(a);
  });

  const joker = place(g, character('joker', 1.1), -0.6, 0.2, 0.9);
  const fox = place(g, character('fox', 1.02), 0.6, 0.2, -0.7);

  let launch = 0;
  return {
    group: g,
    hotspots: [rocket],
    trigger: () => {
      launch = 1;
    },
    update: (dt, t) => {
      launch = Math.max(0, launch - dt * 0.28);
      const k = 1 - launch;
      rocket.position.y = 0.06 + k * 0.34;
      rocket.rotation.z = Math.sin(k * 6) * 0.05 * launch;
      flame.scale.setScalar(launch > 0 ? 0.7 + Math.sin(t * 22) * 0.2 : 0.001);
      planet.rotation.y += dt * (0.2 + k * 1.4);
      ring.rotation.z += dt * 0.3;
      astros.forEach((a, i) => {
        a.position.y = 0.42 + i * 0.1 + Math.sin(t * 0.9 + i * 2) * 0.04;
        a.rotation.z = Math.sin(t * 0.7 + i) * 0.2;
      });
      joker.head.rotation.z = Math.sin(t * 1.5) * 0.05;
      fox.head.rotation.z = Math.sin(t * 1.3 + 1) * 0.06;
    },
  };
}

/* ---------------- 06 · casino of envy ---------------- */
function buildCasino() {
  const g = new THREE.Group();
  checker(g, 9, 7, 0.23, 0.2, P.red, P.black, 0.006);

  // slot machine
  const slot = new THREE.Group();
  slot.position.set(-0.5, 0, -0.28);
  slot.scale.setScalar(1.35);
  box(slot, 0.2, 0.3, 0.14, P.gold, 0, 0.15, 0);
  box(slot, 0.22, 0.05, 0.16, P.red, 0, 0.32, 0);
  const reels = [];
  for (let i = 0; i < 3; i++) {
    const r = card(slot, 0.05, 0.07, P.white, -0.06 + i * 0.06, 0.2, 0.075);
    r.material = new THREE.MeshStandardMaterial({ map: radialTexture('7'), roughness: 0.9 });
    reels.push(r);
  }
  const lever = box(slot, 0.012, 0.14, 0.012, P.steel, 0.12, 0.2, 0.02);
  g.add(slot);

  // roulette table
  const table = new THREE.Group();
  table.position.set(0.42, 0, -0.18);
  cyl(table, 0.2, 0.2, 0.03, P.black, 0, 0.16, 0, 16);
  cyl(table, 0.02, 0.03, 0.16, P.gold, 0, 0.08, 0, 8);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    box(table, 0.05, 0.004, 0.05, i % 2 ? P.red : P.white, Math.cos(a) * 0.13, 0.178, Math.sin(a) * 0.13);
  }
  table.scale.setScalar(1.2);
  g.add(table);

  // chip tower
  const chips = [];
  for (let i = 0; i < 7; i++) {
    const c = cyl(g, 0.06, 0.06, 0.03, i % 2 ? P.red : P.white, 0.02, 0.024 + i * 0.031, 0.16, 12);
    chips.push(c);
  }

  // chandelier
  const lamp = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.012, 6, 18), mat(P.gold));
  lamp.position.set(0, 0.62, 0);
  lamp.rotation.x = Math.PI / 2;
  g.add(lamp);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    cone(g, 0.015, 0.05, P.gold, Math.cos(a) * 0.14, 0.58, Math.sin(a) * 0.14, 4);
  }

  const joker = place(g, character('joker', 1.1), -0.72, 0.2, 0.9);
  const violet = place(g, character('violet', 1.05), 0.68, 0.18, -0.5);

  let spin = 0;
  return {
    group: g,
    hotspots: [lever, chips[6]],
    trigger: () => {
      spin = 1;
    },
    update: (dt, t) => {
      if (spin > 0) {
        spin = Math.max(0, spin - dt * 0.5);
        const k = 1 - spin;
        reels.forEach((r, i) => {
          r.position.y = 0.2 + Math.sin(t * 26 + i) * 0.012 * spin;
        });
        if (spin === 0) reels.forEach((r) => (r.position.y = 0.2));
        lever.rotation.z = -Math.sin(Math.min(1, k * 2) * Math.PI) * 0.9;
        chips.forEach((c, i) => {
          if (k > 0.45) {
            c.position.y = Math.max(0.02, c.position.y - dt * (0.5 + i * 0.1));
            c.rotation.z += dt * (2 + i);
          }
        });
      }
      lamp.rotation.z = Math.sin(t * 0.8) * 0.05;
      table.rotation.y = t * 0.4;
      joker.head.rotation.z = Math.sin(t * 1.6) * 0.05;
      violet.head.rotation.z = Math.sin(t * 1.4 + 1) * 0.06;
    },
  };
}

/* ---------------- 07 · cruise ship of pride ---------------- */
function buildShip() {
  const g = new THREE.Group();
  box(g, 2.4, 0.02, 1.3, '#0a0d14', 0, 0.01, 0);
  // paper waves
  const waves = [];
  for (let i = 0; i < 14; i++) {
    const w = cone(g, 0.09, 0.06, i % 3 ? '#16202c' : '#1e2b3a', -1.05 + i * 0.16, 0.03, 0.34 + (i % 3) * 0.09, 4);
    w.rotation.y = i;
    waves.push(w);
  }

  const ship = new THREE.Group();
  ship.position.set(0, 0.05, -0.14);
  ship.scale.setScalar(1.35);
  box(ship, 0.9, 0.1, 0.28, P.paper, 0, 0.0, 0);
  box(ship, 0.9, 0.12, 0.28, P.red, 0, 0.09, 0);
  box(ship, 0.62, 0.1, 0.22, P.crimson, 0.08, 0.16, 0);
  box(ship, 0.4, 0.1, 0.18, P.paper, 0.06, 0.26, 0);
  box(ship, 0.94, 0.02, 0.3, P.gold, 0, 0.125, 0);
  for (let i = 0; i < 7; i++) {
    box(ship, 0.03, 0.02, 0.02, P.gold, -0.34 + i * 0.1, 0.22, 0.12);
  }
  [-1, 1].forEach((d) => {
    cyl(ship, 0.03, 0.035, 0.12, P.goldDeep, d * 0.14, 0.36, -0.02, 8);
  });
  // bow lion
  const lion = new THREE.Group();
  lion.position.set(-0.44, 0.12, 0);
  const headM = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), mat(P.gold));
  lion.add(headM);
  const mane = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.014, 5, 12), mat(P.goldDeep));
  mane.rotation.y = Math.PI / 2;
  lion.add(mane);
  ship.add(lion);
  // flag
  const flag = card(ship, 0.1, 0.06, P.red, 0.1, 0.4, 0);
  flag.scale.set(0.001, 0.001, 0.001);
  cyl(ship, 0.006, 0.006, 0.22, P.ink, 0.1, 0.36, 0, 5);
  g.add(ship);

  // paper storm clouds
  const clouds = [];
  [-0.55, 0.05, 0.62].forEach((x, i) => {
    const cl = new THREE.Group();
    const cm = mat(i % 2 ? '#2a3140' : '#202634', { flatShading: true });
    [
      [0, 0, 0, 0.1],
      [0.11, 0.02, 0.01, 0.075],
      [-0.1, 0.01, 0.02, 0.07],
    ].forEach(([dx, dy, dz, r]) => {
      const s = new THREE.Mesh(new THREE.SphereGeometry(r, 7, 5), cm);
      s.position.set(dx, dy, dz);
      s.scale.y = 0.55;
      s.castShadow = true;
      cl.add(s);
    });
    cl.position.set(x, 0.6 + i * 0.04, -0.58);
    g.add(cl);
    clouds.push(cl);
  });
  const bolt = card(g, 0.05, 0.22, P.white, 0.42, 0.5, -0.55, 0, { emissive: new THREE.Color(P.white), emissiveIntensity: 0 });
  bolt.material.transparent = true;
  bolt.material.opacity = 0;

  const joker = place(g, character('joker', 1.1), -0.56, 0.24, 0.9);
  const crow = place(g, character('crow', 1.06), 0.56, 0.24, -0.6);

  let storm = 0;
  return {
    group: g,
    hotspots: [lion, ship],
    trigger: () => {
      storm = 1;
    },
    update: (dt, t) => {
      storm = Math.max(0, storm - dt * 0.3);
      const k = 1 - storm;
      ship.rotation.z = Math.sin(t * 2.2) * (0.02 + k * 0.12);
      ship.position.y = 0.05 + Math.sin(t * 1.8) * 0.01 + k * 0.01;
      waves.forEach((w, i) => {
        w.position.y = 0.03 + Math.sin(t * 2.4 + i * 0.7) * (0.01 + k * 0.03);
        w.rotation.z = Math.sin(t * 2 + i) * 0.12;
      });
      flag.scale.setScalar(k > 0.15 ? 1 : 0.001);
      flag.rotation.y = Math.sin(t * 6) * 0.2;
      bolt.material.opacity = storm > 0 ? Math.max(0, Math.sin(storm * 22)) * 0.9 : 0;
      clouds.forEach((c, i) => { c.position.x += Math.sin(t * 0.3 + i) * 0.0002; });
      lion.rotation.x = Math.sin(t * 2.4) * 0.06;
      joker.head.rotation.z = Math.sin(t * 1.5) * 0.05;
      crow.head.rotation.z = Math.sin(t * 1.3 + 1) * 0.06;
    },
  };
}

const BUILDERS = {
  velvet: buildVelvet,
  castle: buildCastle,
  museum: buildMuseum,
  pyramid: buildPyramid,
  space: buildSpace,
  casino: buildCasino,
  ship: buildShip,
};

export function buildChapter(id) {
  const make = BUILDERS[id] || buildVelvet;
  return make();
}