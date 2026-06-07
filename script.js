/* ═══════════════════════════════════════════════════════
   OUR FOREVER – LOVE MEMORY WEBSITE
   Full Interactive Script
═══════════════════════════════════════════════════════ */

'use strict';

// ── Photo / Video placeholders (swap your real files here) ──
const PHOTOS = [
  { src: 'photo1.jpg',  caption: 'Our first smile together 💕' },
  { src: 'photo2.jpg',  caption: 'That magical evening 🌙' },
  { src: 'photo3.jpg',  caption: 'When we got lost and loved it ✨' },
  { src: 'photo4.jpg',  caption: 'Our secret spot 🌸' },
  { src: 'photo5.jpg',  caption: 'Dancing like no one watched 💃' },
  { src: 'photo6.jpg',  caption: 'Sunrise we never forgot 🌅' },
  { src: 'photo7.jpg',  caption: 'You + Me + Laughter = Everything 😂' },
  { src: 'photo8.jpg',  caption: 'Holding hands, holding hearts 🤝' },
  { src: 'photo9.jpg',  caption: 'The night sky was ours 🌌' },
  { src: 'photo10.jpg', caption: 'Forever starts here ❤️' },
];

const TIMELINE_DATA = [
  { title: 'Our First Hello',  date: 'Day 1', body: 'A moment so simple, yet it changed everything. One hello and the universe rearranged itself around us.',      photo: 'photo1.jpg' },
  { title: 'First Date',       date: 'Week 2', body: 'Nervous laughs, spilled coffee, and a sunset neither of us could stop talking about.',                         photo: 'photo2.jpg' },
  { title: 'Our First Fight',  date: 'Month 2', body: 'We learned that love is not just the pretty parts — it's choosing to come back, every time.',                  photo: 'photo3.jpg' },
  { title: 'The Trip',         date: 'Month 4', body: 'Suitcases, bad maps, and the best memories. I realized you're the adventure I always needed.',                  photo: 'photo4.jpg' },
  { title: 'I Said I Love You',date: 'Month 5', body: 'Three words that felt too small for everything I felt, but they were all I had and I meant every one.',         photo: 'photo5.jpg' },
];

// ─────────────────────────────────────────────────────────
// 1. CUSTOM CURSOR
// ─────────────────────────────────────────────────────────
const cursorDot  = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
const trailCanvas= document.getElementById('cursor-trail');
const trailCtx   = trailCanvas.getContext('2d');
let mx = -100, my = -100;
let trailPoints = [];

function resizeTrail() {
  trailCanvas.width  = window.innerWidth;
  trailCanvas.height = window.innerHeight;
}
resizeTrail();
window.addEventListener('resize', resizeTrail);

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursorDot.style.left  = mx + 'px';
  cursorDot.style.top   = my + 'px';
  cursorRing.style.left = mx + 'px';
  cursorRing.style.top  = my + 'px';

  // Spawn small heart at cursor
  if (Math.random() < 0.3) spawnCursorHeart(mx, my);

  trailPoints.push({ x: mx, y: my, alpha: 1 });
  if (trailPoints.length > 30) trailPoints.shift();
});

document.querySelectorAll('button, a, .polaroid, .crystal-frame').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

// Sparkle trail at cursor
const cursorSparkles = [];
function spawnCursorHeart(x, y) {
  const s = document.createElement('div');
  s.style.cssText = `
    position:fixed;left:${x}px;top:${y}px;
    font-size:${8+Math.random()*8}px;
    pointer-events:none;z-index:9996;
    color:hsl(${320+Math.random()*40},100%,${70+Math.random()*20}%);
    transform:translate(-50%,-50%);
    transition:all 0.8s ease;
    opacity:1;
  `;
  s.textContent = ['❤','♡','✦','✧','⋆'][Math.floor(Math.random()*5)];
  document.body.appendChild(s);
  requestAnimationFrame(() => {
    s.style.transform = `translate(${(Math.random()-0.5)*60}px, ${-30-Math.random()*40}px) scale(0)`;
    s.style.opacity = '0';
  });
  setTimeout(() => s.remove(), 800);
}

function animateTrail() {
  trailCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
  for (let i = 1; i < trailPoints.length; i++) {
    const p = trailPoints[i], pp = trailPoints[i-1];
    trailCtx.beginPath();
    trailCtx.moveTo(pp.x, pp.y);
    trailCtx.lineTo(p.x, p.y);
    trailCtx.strokeStyle = `rgba(255,110,180,${(i/trailPoints.length)*0.25})`;
    trailCtx.lineWidth = (i/trailPoints.length)*3;
    trailCtx.stroke();
    trailPoints[i].alpha -= 0.04;
  }
  trailPoints = trailPoints.filter(p => p.alpha > 0);
  requestAnimationFrame(animateTrail);
}
animateTrail();

// ─────────────────────────────────────────────────────────
// 2. THREE.JS BACKGROUND SCENE
// ─────────────────────────────────────────────────────────
const threeCanvas = document.getElementById('three-canvas');
const renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000, 0);

const scene  = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 50);

// Starfield
function createStarField(count, spread, color) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i++) {
    pos[i] = (Math.random() - 0.5) * spread;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const mat = new THREE.PointsMaterial({ color, size: 0.3, transparent: true, opacity: 0.8 });
  return new THREE.Points(geo, mat);
}

const stars1 = createStarField(2000, 300, 0xffd6e7);
const stars2 = createStarField(1000, 200, 0xb56eff);
const stars3 = createStarField(500,  150, 0xff6eb4);
scene.add(stars1, stars2, stars3);

// Floating 3D heart (centre decoration)
function createHeart3D() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.5);
  shape.bezierCurveTo(0, 0.85, 0.5, 1, 0.5, 0.5);
  shape.bezierCurveTo(0.5, 0.1, 0, 0, 0, -0.5);
  shape.bezierCurveTo(0, 0, -0.5, 0.1, -0.5, 0.5);
  shape.bezierCurveTo(-0.5, 1, 0, 0.85, 0, 0.5);
  const settings = { depth: 0.2, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05 };
  const geo = new THREE.ExtrudeGeometry(shape, settings);
  const mat = new THREE.MeshPhongMaterial({
    color: 0xff2d78, emissive: 0xff0055, emissiveIntensity: 0.5,
    transparent: true, opacity: 0.9, shininess: 100,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.scale.setScalar(4);
  mesh.position.set(0, 2, -20);
  return mesh;
}

const bigHeart = createHeart3D();
scene.add(bigHeart);

// Ambient + Point lights
scene.add(new THREE.AmbientLight(0xffd6e7, 0.6));
const pl1 = new THREE.PointLight(0xff6eb4, 2, 100);
pl1.position.set(0, 10, 10);
scene.add(pl1);
const pl2 = new THREE.PointLight(0xb56eff, 1.5, 100);
pl2.position.set(-20, -10, 5);
scene.add(pl2);

// Particle system (hearts in 3D space)
function create3DHeartParticles(n) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const colors = [[1,0.43,0.7],[0.71,0.43,1],[1,0.84,0.91],[1,0.57,0.71]];
  for (let i = 0; i < n; i++) {
    pos[i*3]   = (Math.random()-0.5)*100;
    pos[i*3+1] = (Math.random()-0.5)*100;
    pos[i*3+2] = (Math.random()-0.5)*50;
    const c = colors[Math.floor(Math.random()*colors.length)];
    col[i*3]=c[0]; col[i*3+1]=c[1]; col[i*3+2]=c[2];
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color',    new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({ size: 0.6, vertexColors: true, transparent: true, opacity: 0.7 });
  return new THREE.Points(geo, mat);
}

const heartParticles = create3DHeartParticles(800);
scene.add(heartParticles);

// Three.js animation loop
let threeT = 0;
function threeAnimate() {
  requestAnimationFrame(threeAnimate);
  threeT += 0.005;

  stars1.rotation.y += 0.0002;
  stars2.rotation.x += 0.0001;
  stars3.rotation.z += 0.0003;

  bigHeart.rotation.y = Math.sin(threeT * 0.5) * 0.3;
  bigHeart.rotation.x = Math.sin(threeT * 0.3) * 0.15;
  bigHeart.position.y = 2 + Math.sin(threeT) * 1.5;

  const positions = heartParticles.geometry.attributes.position.array;
  for (let i = 0; i < positions.length; i += 3) {
    positions[i+1] += 0.04;
    if (positions[i+1] > 50) positions[i+1] = -50;
  }
  heartParticles.geometry.attributes.position.needsUpdate = true;

  // Gentle camera parallax
  camera.position.x += (mx/window.innerWidth * 6 - 3 - camera.position.x) * 0.02;
  camera.position.y += (-my/window.innerHeight * 6 + 3 - camera.position.y) * 0.02;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}
threeAnimate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ─────────────────────────────────────────────────────────
// 3. LANDING ENTRANCE ANIMATION
// ─────────────────────────────────────────────────────────
const landing   = document.getElementById('landing');
const enterBtn  = document.getElementById('enter-btn');
const mainWorld = document.getElementById('main-world');
const tunnelOverlay = document.getElementById('tunnel-overlay');
const tunnelCanvas  = document.getElementById('tunnel-canvas');

// Show stars after a brief moment
setTimeout(() => landing.classList.add('stars-visible'), 500);

// Audio setup
const music = document.getElementById('bg-music');
function startMusic() {
  music.volume = 0;
  music.play().catch(() => {});
  let v = 0;
  const fade = setInterval(() => {
    v = Math.min(v + 0.01, 0.4);
    music.volume = v;
    if (v >= 0.4) clearInterval(fade);
  }, 150);
}

// Enter button click
enterBtn.addEventListener('click', () => {
  startMusic();
  enterBtn.style.pointerEvents = 'none';

  // GSAP: land out
  gsap.to(landing, {
    opacity: 0, scale: 1.1, duration: 0.8, ease: 'power2.inOut',
    onComplete: () => {
      landing.classList.add('hidden');
      showTunnel();
    }
  });
});

// ─────────────────────────────────────────────────────────
// 4. MEMORY TUNNEL
// ─────────────────────────────────────────────────────────
function showTunnel() {
  tunnelOverlay.classList.remove('hidden');

  const ctx = tunnelCanvas.getContext('2d');
  tunnelCanvas.width  = window.innerWidth;
  tunnelCanvas.height = window.innerHeight;

  let t = 0, rings = 0, maxRings = 80;

  function drawTunnel() {
    ctx.fillStyle = 'rgba(6,0,16,0.15)';
    ctx.fillRect(0, 0, tunnelCanvas.width, tunnelCanvas.height);

    const cx = tunnelCanvas.width/2, cy = tunnelCanvas.height/2;
    const maxR = Math.min(cx, cy) * 1.5;

    for (let i = 0; i < 20; i++) {
      const r = ((t * 4 + i * maxR/20) % maxR);
      const alpha = 1 - r/maxR;
      const hue = 320 + (i*6);
      ctx.strokeStyle = `hsla(${hue}, 80%, 70%, ${alpha * 0.6})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();

      // Heart tunnel ring
      const s = r / maxR;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s * 0.8, s * 0.8);
      heartPath(ctx, 0, 0, 80);
      ctx.restore();
      ctx.stroke();
    }

    // Floating particles in tunnel
    for (let i = 0; i < 5; i++) {
      const px = cx + (Math.random()-0.5)*200;
      const py = cy + (Math.random()-0.5)*200;
      ctx.fillStyle = `rgba(255,110,180,${Math.random()*0.5})`;
      ctx.font = `${8+Math.random()*12}px serif`;
      ctx.fillText('❤', px, py);
    }

    t += 0.5;
    rings++;
    if (rings < maxRings * 3) {
      requestAnimationFrame(drawTunnel);
    } else {
      endTunnel();
    }
  }

  function heartPath(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.35);
    ctx.bezierCurveTo(x, y - size*0.1, x + size*0.5, y - size*0.5, x + size*0.5, y);
    ctx.bezierCurveTo(x + size*0.5, y + size*0.4, x, y + size*0.8, x, y + size*0.35);
    ctx.bezierCurveTo(x, y + size*0.8, x - size*0.5, y + size*0.4, x - size*0.5, y);
    ctx.bezierCurveTo(x - size*0.5, y - size*0.5, x, y - size*0.1, x, y + size*0.35);
  }

  drawTunnel();
}

function endTunnel() {
  gsap.to(tunnelOverlay, {
    opacity: 0, duration: 0.8, ease: 'power2.inOut',
    onComplete: () => {
      tunnelOverlay.classList.add('hidden');
      mainWorld.classList.remove('hidden');
      initMainWorld();
      gsap.from(mainWorld, { opacity: 0, duration: 1, ease: 'power2.out' });
    }
  });
}

// ─────────────────────────────────────────────────────────
// 5. MAIN WORLD INIT
// ─────────────────────────────────────────────────────────
function initMainWorld() {
  buildPolaroids();
  buildTimeline();
  initLoveMeter();
  initSkyCanvas();
  initGalaxyCanvas();
  initEndingStars();
  initVideoObserver();
  initScrollAnimations();
  initFloatingHearts();
  initFloatingRoses();
  initFireflies();
  initMagneticButtons();
}

// ─────────────────────────────────────────────────────────
// 6. POLAROID GALLERY
// ─────────────────────────────────────────────────────────
const PLACEHOLDER_COLORS = [
  ['#ff6eb4','#b56eff'], ['#b56eff','#ff2d78'], ['#ff9de2','#6a0dad'],
  ['#ffd6e7','#ff6eb4'], ['#e8b4ff','#b56eff'], ['#ff2d78','#ff9de2'],
  ['#6a0dad','#ffd6e7'], ['#ff6eb4','#ff2d78'], ['#b56eff','#e8b4ff'],
  ['#ff9de2','#6a0dad']
];

function makePlaceholderSrc(i) {
  const [c1, c2] = PLACEHOLDER_COLORS[i % PLACEHOLDER_COLORS.length];
  const icons = ['💕','🌸','✨','🌙','❤️','🌹','🦋','🌟','💖','🌺'];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180">
    <defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
    </linearGradient></defs>
    <rect width="180" height="180" fill="url(#g)"/>
    <text x="90" y="100" text-anchor="middle" dominant-baseline="middle" font-size="60">${icons[i % icons.length]}</text>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(svg);
}

function buildPolaroids() {
  const stage = document.getElementById('polaroid-stage');
  PHOTOS.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'polaroid';
    const rot = (Math.random()-0.5)*16;
    div.style.cssText = `
      --rot:${rot}deg;
      --float-dur:${4+Math.random()*4}s;
      --float-delay:${Math.random()*3}s;
    `;

    const img = document.createElement('img');
    img.width = 180; img.height = 180;
    img.alt = p.caption;
    img.src = p.src;
    img.onerror = () => { img.src = makePlaceholderSrc(i); };

    const cap = document.createElement('div');
    cap.className = 'polaroid-caption';
    cap.textContent = p.caption;

    const glow = document.createElement('div');
    glow.className = 'polaroid-glow';

    div.append(img, cap, glow);
    div.addEventListener('click', () => openPopup(p, img.src));
    stage.appendChild(div);
  });
}

// Popup
const popup     = document.getElementById('photo-popup');
const popupImg  = document.getElementById('popup-img');
const popupCap  = document.getElementById('popup-caption');
const popupClose= document.getElementById('popup-close');

function openPopup(photo, srcUsed) {
  popupImg.src = srcUsed;
  popupCap.textContent = photo.caption;
  popup.classList.remove('hidden');
  burstHearts(popup.querySelector('.popup-particles'));
  document.body.style.overflow = 'hidden';
}

function closePopup() {
  gsap.to(popup.querySelector('.popup-content'), {
    opacity: 0, scale: 0.9, duration: 0.3, ease: 'power2.in',
    onComplete: () => {
      popup.classList.add('hidden');
      popup.querySelector('.popup-content').style.opacity = '';
      popup.querySelector('.popup-content').style.transform = '';
      document.body.style.overflow = '';
    }
  });
}

popupClose.addEventListener('click', closePopup);
popup.querySelector('.popup-backdrop').addEventListener('click', closePopup);

function burstHearts(container) {
  container.innerHTML = '';
  for (let i = 0; i < 20; i++) {
    const h = document.createElement('div');
    const angle = Math.random() * 360;
    const dist  = 60 + Math.random() * 120;
    h.style.cssText = `
      position:absolute;left:50%;top:50%;
      font-size:${12+Math.random()*16}px;
      pointer-events:none;
      transform:translate(-50%,-50%);
      transition:all ${0.5+Math.random()*0.5}s ease;
      opacity:1;
    `;
    h.textContent = '❤';
    container.appendChild(h);
    requestAnimationFrame(() => {
      const dx = Math.cos(angle*Math.PI/180)*dist;
      const dy = Math.sin(angle*Math.PI/180)*dist;
      h.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0)`;
      h.style.opacity = '0';
    });
    setTimeout(() => h.remove(), 1100);
  }
}

// ─────────────────────────────────────────────────────────
// 7. TIMELINE ISLANDS
// ─────────────────────────────────────────────────────────
function buildTimeline() {
  const container = document.getElementById('timeline-islands');
  TIMELINE_DATA.forEach((item, i) => {
    const island = document.createElement('div');
    island.className = 'island';

    const content = document.createElement('div');
    content.className = 'island-content';

    const img = document.createElement('img');
    img.src = item.photo;
    img.alt = item.title;
    img.onerror = () => { img.src = makePlaceholderSrc(i); };

    const title = document.createElement('div');
    title.className = 'island-title';
    title.textContent = item.title;

    const date = document.createElement('div');
    date.className = 'island-date';
    date.textContent = '📅 ' + item.date;

    const body = document.createElement('p');
    body.className = 'island-body';
    body.textContent = item.body;

    const hb = document.createElement('div');
    hb.innerHTML = '<span style="color:#ff6eb4;animation:heartBeat 1.2s infinite">❤</span>';

    content.append(img, title, date, body, hb);

    const dot   = document.createElement('div');
    dot.className = 'island-dot';

    const empty = document.createElement('div');
    empty.className = 'island-empty';

    // Alternate left/right
    if (i % 2 === 0) {
      island.append(content, dot, empty);
    } else {
      island.append(empty, dot, content);
    }
    container.appendChild(island);
  });

  // Observe for animation
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.island-content').forEach(el => el.classList.add('visible'));
      }
    });
  }, { threshold: 0.3 });
  container.querySelectorAll('.island').forEach(el => observer.observe(el));
}

// ─────────────────────────────────────────────────────────
// 8. LOVE METER
// ─────────────────────────────────────────────────────────
function initLoveMeter() {
  const pctEl  = document.getElementById('love-percent');
  const barEl  = document.getElementById('meter-bar');
  const labelEl= document.getElementById('meter-label');
  let started  = false;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      animateMeter();
    }
  }, { threshold: 0.4 });
  observer.observe(document.getElementById('section-lovemeter'));

  function animateMeter() {
    let n = 0;
    const interval = setInterval(() => {
      n++;
      pctEl.textContent = n;
      barEl.style.width  = n + '%';
      labelEl.textContent = n < 50 ? 'Loading love…' : n < 100 ? 'Love overflowing…' : 'Calculating infinity…';
      if (n >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          pctEl.parentElement.innerHTML = '<span style="font-family:var(--font-display);font-size:5rem;background:linear-gradient(135deg,#ff6eb4,#b56eff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 20px rgba(255,110,180,0.6))">∞</span>';
          labelEl.textContent = 'Forever ❤️';
          barEl.style.width = '100%';
          barEl.style.boxShadow = '0 0 40px rgba(255,110,180,1), 0 0 80px rgba(181,110,255,0.6)';
        }, 600);
      }
    }, 25);
  }
}

// ─────────────────────────────────────────────────────────
// 9. SKY CANVAS (Section 1)
// ─────────────────────────────────────────────────────────
function initSkyCanvas() {
  const canvas = document.getElementById('sky-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const fireflies = Array.from({length: 30}, () => ({
    x: Math.random(), y: Math.random(),
    vx: (Math.random()-.5)*0.002, vy: (Math.random()-.5)*0.002,
    r: 1+Math.random()*2, a: Math.random()*Math.PI*2,
  }));

  let skyT = 0;
  function drawSky() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Aurora gradient
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    const hue1 = 270 + Math.sin(skyT*0.3)*30;
    const hue2 = 320 + Math.sin(skyT*0.2+1)*20;
    grad.addColorStop(0,   `hsla(${hue1},70%,10%,0.8)`);
    grad.addColorStop(0.4, `hsla(${hue2},60%,15%,0.5)`);
    grad.addColorStop(1,   'rgba(6,0,16,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Aurora waves
    for (let a = 0; a < 3; a++) {
      ctx.beginPath();
      ctx.moveTo(0, h*0.2);
      for (let x = 0; x <= w; x += 5) {
        const y = h*(0.2 + a*0.08) + Math.sin(x/w*Math.PI*3 + skyT + a) * h*0.06;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, 0); ctx.lineTo(0, 0);
      ctx.fillStyle = `hsla(${290+a*20+Math.sin(skyT)*20},80%,60%,0.04)`;
      ctx.fill();
    }

    // Fireflies
    fireflies.forEach(f => {
      f.x += f.vx; f.y += f.vy;
      if (f.x<0) f.x=1; if (f.x>1) f.x=0;
      if (f.y<0) f.y=1; if (f.y>1) f.y=0;
      f.a += 0.05;
      const alpha = (Math.sin(f.a)*0.5+0.5)*0.8;
      ctx.beginPath();
      ctx.arc(f.x*w, f.y*h, f.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,220,150,${alpha})`;
      ctx.fill();
      // Glow
      const g = ctx.createRadialGradient(f.x*w, f.y*h, 0, f.x*w, f.y*h, f.r*6);
      g.addColorStop(0, `rgba(255,220,100,${alpha*0.4})`);
      g.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(f.x*w, f.y*h, f.r*6, 0, Math.PI*2);
      ctx.fillStyle = g;
      ctx.fill();
    });

    skyT += 0.01;
    requestAnimationFrame(drawSky);
  }
  drawSky();
}

// ─────────────────────────────────────────────────────────
// 10. GALAXY CANVAS (Future section)
// ─────────────────────────────────────────────────────────
function initGalaxyCanvas() {
  const canvas = document.getElementById('galaxy-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({length: 200}, () => ({
    x: Math.random(), y: Math.random(),
    r: 0.5 + Math.random()*2,
    a: Math.random()*Math.PI*2,
    speed: 0.01 + Math.random()*0.03,
  }));

  let gt = 0;
  function drawGalaxy() {
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Deep space bg
    const bg = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w*0.8);
    bg.addColorStop(0, 'rgba(30,0,60,0.4)');
    bg.addColorStop(1, 'rgba(2,0,8,0.9)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Nebula
    for (let n = 0; n < 3; n++) {
      const nx = w*(0.3 + n*0.2), ny = h*0.5;
      const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, 200);
      const hue = 280 + n*30 + Math.sin(gt+n)*20;
      ng.addColorStop(0, `hsla(${hue},70%,40%,0.08)`);
      ng.addColorStop(1, 'transparent');
      ctx.fillStyle = ng;
      ctx.fillRect(0, 0, w, h);
    }

    // Stars
    stars.forEach(s => {
      s.a += s.speed * 0.1;
      const flicker = (Math.sin(s.a)*0.5+0.5);
      ctx.beginPath();
      ctx.arc(s.x*w, s.y*h, s.r*flicker, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,220,240,${0.4+flicker*0.6})`;
      ctx.fill();
    });

    gt += 0.005;
    requestAnimationFrame(drawGalaxy);
  }
  drawGalaxy();
}

// ─────────────────────────────────────────────────────────
// 11. ENDING STARS
// ─────────────────────────────────────────────────────────
function initEndingStars() {
  const canvas = document.getElementById('ending-stars');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({length: 300}, () => ({
    x: Math.random(), y: Math.random(),
    r: 0.3+Math.random()*2, a: Math.random()*Math.PI*2, speed: 0.02+Math.random()*0.05
  }));

  let et = 0;
  function draw() {
    const w=canvas.width, h=canvas.height;
    ctx.clearRect(0,0,w,h);

    // Dark sky
    ctx.fillStyle='rgba(2,0,8,0.95)';
    ctx.fillRect(0,0,w,h);

    // Shooting stars occasionally
    if (Math.random()<0.02) {
      const sx=Math.random()*w, sy=Math.random()*h*0.5;
      ctx.beginPath();
      ctx.moveTo(sx,sy);
      ctx.lineTo(sx+80, sy+30);
      ctx.strokeStyle='rgba(255,200,220,0.6)';
      ctx.lineWidth=1.5;
      ctx.stroke();
    }

    stars.forEach(s => {
      s.a += s.speed;
      const f = Math.sin(s.a)*0.5+0.5;
      ctx.beginPath();
      ctx.arc(s.x*w, s.y*h, s.r*(0.5+f*0.5), 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,210,230,${0.3+f*0.7})`;
      ctx.fill();
    });

    et += 0.01;
    requestAnimationFrame(draw);
  }
  draw();

  // Trigger ending animation when section is visible
  const endingSection = document.getElementById('section-ending');
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      startEndingAnimation();
    }
  }, { threshold: 0.3 });
  obs.observe(endingSection);
}

function startEndingAnimation() {
  const texts = document.querySelectorAll('.ending-text');
  texts.forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 1000);
  });
  // Rain hearts in ending section
  const rain = document.getElementById('ending-hearts');
  setInterval(() => {
    const h = document.createElement('div');
    h.style.cssText = `
      position:absolute;
      left:${Math.random()*100}%;
      top:-30px;
      font-size:${12+Math.random()*20}px;
      animation: floatDown ${3+Math.random()*4}s ease-in forwards;
      opacity:${0.4+Math.random()*0.5};
      color: hsl(${320+Math.random()*40},80%,${65+Math.random()*20}%);
      filter: drop-shadow(0 0 5px currentColor);
    `;
    h.textContent = ['❤','♡','💕','💖'][Math.floor(Math.random()*4)];
    rain.appendChild(h);
    setTimeout(() => h.remove(), 7000);
  }, 200);
}

// Add floatDown keyframe dynamically
const styleEl = document.createElement('style');
styleEl.textContent = `
@keyframes floatDown {
  0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(105vh) rotate(360deg); opacity: 0; }
}`;
document.head.appendChild(styleEl);

// ─────────────────────────────────────────────────────────
// 12. VIDEO OBSERVER (autoplay on scroll)
// ─────────────────────────────────────────────────────────
function initVideoObserver() {
  const videos = document.querySelectorAll('.memory-video');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.play().catch(() => {});
        video.parentElement.style.opacity = '1';
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.5 });

  videos.forEach(v => {
    v.style.opacity = '0.4';
    v.parentElement.style.transition = 'opacity 0.5s';
    obs.observe(v);
  });
}

// ─────────────────────────────────────────────────────────
// 13. SCROLL ANIMATIONS
// ─────────────────────────────────────────────────────────
function initScrollAnimations() {
  // Float-in elements
  const floatEls = document.querySelectorAll('.float-in, .glass-container, .section-title, .promise-card, .adventure-card, .future-planet');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.15 });

  floatEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = `opacity 0.7s ease ${i*0.05}s, transform 0.7s ease ${i*0.05}s`;
    obs.observe(el);
  });
}

// ─────────────────────────────────────────────────────────
// 14. FLOATING HEARTS
// ─────────────────────────────────────────────────────────
function initFloatingHearts() {
  const layer = document.getElementById('floating-hearts-layer');
  const hearts = ['❤','♡','💕','💗','💖','💝','🌹'];
  const colors = ['#ff6eb4','#b56eff','#ff2d78','#ffd6e7','#ff9de2','#e8b4ff'];

  function spawnHeart() {
    const h = document.createElement('div');
    h.className = 'float-heart';
    const size = 0.7 + Math.random()*1.8;
    const drift = (Math.random()-.5)*200;
    const spin  = (Math.random()-.5)*720;
    h.textContent = hearts[Math.floor(Math.random()*hearts.length)];
    h.style.cssText = `
      left: ${Math.random()*100}%;
      --size: ${size}rem;
      --color: ${colors[Math.floor(Math.random()*colors.length)]};
      --op: ${0.3+Math.random()*0.5};
      --dur: ${6+Math.random()*8}s;
      --delay: 0s;
      --drift: ${drift}px;
      --spin: ${spin}deg;
      --glow: ${size*3}px;
    `;
    layer.appendChild(h);
    setTimeout(() => h.remove(), 15000);
  }

  setInterval(spawnHeart, 300);
  // Initial batch
  for (let i = 0; i < 20; i++) setTimeout(spawnHeart, i*100);
}

// ─────────────────────────────────────────────────────────
// 15. FLOATING ROSES
// ─────────────────────────────────────────────────────────
function initFloatingRoses() {
  const layer = document.getElementById('floating-roses-layer');
  const roses = ['🌹','🌸','🌺','🏵️','🌷'];

  function spawnRose() {
    const r = document.createElement('div');
    r.className = 'float-rose';
    const x0 = Math.random()*100 + 'vw';
    const y0 = 20 + Math.random()*80 + 'vh';
    const x1 = (Math.random()-0.5)*300 + 'px';
    const y1 = (Math.random()-0.5)*300 + 'px';
    const spin = (Math.random()-.5)*360;
    r.textContent = roses[Math.floor(Math.random()*roses.length)];
    r.style.cssText = `
      left: ${x0}; top: ${y0};
      --size: ${1+Math.random()*1.5}rem;
      --dur: ${10+Math.random()*15}s;
      --delay: 0s;
      --x0: 0; --y0: 0;
      --x1: ${x1}; --y1: ${y1};
      --spin: ${spin}deg;
      font-size: ${1+Math.random()*1.5}rem;
    `;
    layer.appendChild(r);
    setTimeout(() => r.remove(), 25000);
  }

  setInterval(spawnRose, 2000);
  for (let i = 0; i < 8; i++) setTimeout(spawnRose, i*500);
}

// ─────────────────────────────────────────────────────────
// 16. FIREFLIES
// ─────────────────────────────────────────────────────────
function initFireflies() {
  const canvas = document.getElementById('fireflies-canvas');
  const ctx    = canvas.getContext('2d');

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const flies = Array.from({length: 50}, () => ({
    x: Math.random()*window.innerWidth,
    y: Math.random()*window.innerHeight,
    vx: (Math.random()-.5)*0.8,
    vy: (Math.random()-.5)*0.8,
    r: 1+Math.random()*2,
    phase: Math.random()*Math.PI*2,
    speed: 0.02+Math.random()*0.04,
  }));

  function drawFlies() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    flies.forEach(f => {
      f.x += f.vx; f.y += f.vy;
      f.phase += f.speed;
      if (f.x < 0) f.x = canvas.width;
      if (f.x > canvas.width) f.x = 0;
      if (f.y < 0) f.y = canvas.height;
      if (f.y > canvas.height) f.y = 0;

      const alpha = (Math.sin(f.phase)*0.5+0.5)*0.9;
      // Core
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,240,120,${alpha})`;
      ctx.fill();
      // Halo
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r*8);
      g.addColorStop(0, `rgba(255,240,100,${alpha*0.5})`);
      g.addColorStop(1, 'transparent');
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r*8, 0, Math.PI*2);
      ctx.fillStyle = g;
      ctx.fill();
    });
    requestAnimationFrame(drawFlies);
  }
  drawFlies();
}

// ─────────────────────────────────────────────────────────
// 17. MAGNETIC BUTTONS
// ─────────────────────────────────────────────────────────
function initMagneticButtons() {
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width/2;
      const cy = rect.top  + rect.height/2;
      const dx = (e.clientX - cx) * 0.3;
      const dy = (e.clientY - cy) * 0.3;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ─────────────────────────────────────────────────────────
// 18. REPLAY BUTTON
// ─────────────────────────────────────────────────────────
document.getElementById('replay-btn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => {
    location.reload();
  }, 600);
});

// ─────────────────────────────────────────────────────────
// 19. PARALLAX on scroll
// ─────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  // Parallax the Three.js camera slightly
  camera.position.z = 50 - sy * 0.005;
});

// ─────────────────────────────────────────────────────────
// 20. TOUCH support (mobile)
// ─────────────────────────────────────────────────────────
document.addEventListener('touchmove', e => {
  const touch = e.touches[0];
  mx = touch.clientX; my = touch.clientY;
}, { passive: true });

// ─────────────────────────────────────────────────────────
// Done – console love note
// ─────────────────────────────────────────────────────────
console.log('%c❤️ Our Forever ❤️', 'font-size:24px;color:#ff6eb4;font-family:serif;');
console.log('%cBuilt with love, for the one who makes every day worth remembering.', 'color:#b56eff;font-style:italic;');
