// Dependency-free, perspective-projected 3D neural sphere rendered with Canvas 2D.
// Call the returned cleanup function when the component unmounts.
export function mountNeuralCore(canvas) {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) { canvas.classList.add('tn26-canvas-fallback'); return { setPaused() {}, destroy() {} }; }
  const TAU = Math.PI * 2;
  const R = 158;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const hash = n => { const f = Math.sin(n * 127.1 + 13.7) * 43758.5453; return f - Math.floor(f); };
  const points = Array.from({ length: 2200 }, (_, i) => {
    const y = 1 - 2 * (i + .5) / 2200;
    const a = i * golden;
    const r = Math.sqrt(1 - y * y);
    return { x: Math.cos(a) * r * R, y: y * R, z: Math.sin(a) * r * R, seed: hash(i), phase: hash(i + 3000) * TAU };
  });
  const hubs = points.filter((_, i) => i % 9 === 0);
  const edges = [];
  for (let i = 0; i < hubs.length; i++) {
    const near = [];
    for (let j = i + 1; j < hubs.length; j++) {
      const a = hubs[i], b = hubs[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
      if (d < 43) near.push([j, d]);
    }
    near.sort((a, b) => a[1] - b[1]);
    near.slice(0, 3).forEach(([j]) => edges.push([i, j, hash(i * 31 + j)]));
  }
  const orbits = [
    { r: 207, ax: 1.08, ay: .37, az: -.57, speed: .075, phase: .6, rgb: '38,100,235' },
    { r: 225, ax: .84, ay: -.74, az: .89, speed: -.054, phase: 2.4, rgb: '12,154,219' },
    { r: 242, ax: 1.34, ay: .25, az: -.10, speed: .038, phase: 4.1, rgb: '58,113,237' },
  ];
  let width = 0, height = 0, dpr = 1, time = 0, last = 0, raf = 0;
  let paused = false, inView = true, destroyed = false;
  let pointerX = 0, pointerY = 0, tiltX = 0, tiltY = 0;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const scaleX = () => Math.min(width / 700, height / 600);
  function rotate(p, ax, ay, az = 0) {
    const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay), cz = Math.cos(az), sz = Math.sin(az);
    let x = p.x, y = p.y * cx - p.z * sx, z = p.y * sx + p.z * cx;
    [x, z] = [x * cy + z * sy, -x * sy + z * cy];
    return { x: x * cz - y * sz, y: x * sz + y * cz, z };
  }
  function project(p) {
    const s = 860 / (860 - p.z);
    return { x: p.x * s, y: p.y * s, z: p.z, s };
  }
  function stroke(a, b, color, lineWidth = 1) {
    ctx.strokeStyle = color; ctx.lineWidth = lineWidth;
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }
  function dot(x, y, r, color) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
  }
  function glow(x, y, radius, color, alpha) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, `rgba(${color},${alpha})`); g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g; ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  function orbitPoint(o, a) {
    return project(rotate({ x: o.r * Math.cos(a), y: o.r * Math.sin(a), z: 0 }, o.ax + Math.sin(time * o.speed) * .22 + tiltX, o.ay + time * o.speed * .22 + tiltY, o.az + Math.sin(time * o.speed * .65) * .32));
  }
  function drawOrbits(front) {
    for (const o of orbits) {
      let prev = orbitPoint(o, 0);
      for (let i = 1; i <= 192; i++) {
        const a = i / 192 * TAU;
        const p = orbitPoint(o, a);
        if (((p.z + prev.z) / 2 > 0) === front) {
          const pulse = Math.pow(Math.max(0, Math.cos(a - time * .65 - o.phase)), 55);
          stroke(prev, p, `rgba(${o.rgb},${(front ? .44 : .19) + pulse * .45})`, .75 + pulse * 2.2);
        }
        prev = p;
      }
      for (let j = 0; j < 3; j++) {
        const a = (time * (o.speed > 0 ? .57 : -.44) + o.phase + j * TAU / 3) % TAU;
        const p = orbitPoint(o, a);
        if ((p.z > 0) !== front) continue;
        glow(p.x, p.y, 17, o.rgb, front ? .42 : .16);
        dot(p.x, p.y, front ? 3.2 : 2, `rgba(${o.rgb},${front ? .95 : .46})`);
        dot(p.x, p.y, 1.4, '#f7fdff');
      }
    }
  }
  function draw() {
    if (!width || !height || destroyed) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, width, height);
    const s = scaleX(); ctx.save(); ctx.translate(width / 2, height * .5); ctx.scale(s, s);
    const ax = -.17 + tiltX, ay = time * .13 + tiltY;
    const ambient = ctx.createRadialGradient(0, 0, 30, 0, 0, 272);
    ambient.addColorStop(0, 'rgba(80,164,255,.20)'); ambient.addColorStop(.55, 'rgba(95,170,255,.10)'); ambient.addColorStop(1, 'rgba(99,165,255,0)');
    ctx.fillStyle = ambient; ctx.fillRect(-280, -280, 560, 560);
    // Faint architectural reference circles establish depth and scale.
    ctx.strokeStyle = 'rgba(68,113,185,.11)'; ctx.lineWidth = .8; ctx.setLineDash([2, 6]);
    [188, 266].forEach(r => { ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); }); ctx.setLineDash([]);
    drawOrbits(false);
    const surface = ctx.createRadialGradient(-50, -64, 15, 0, 0, 164);
    surface.addColorStop(0, 'rgba(222,250,255,.75)'); surface.addColorStop(.46, 'rgba(165,214,255,.25)'); surface.addColorStop(.85, 'rgba(65,129,236,.09)'); surface.addColorStop(1, 'rgba(39,98,224,.21)');
    ctx.fillStyle = surface; ctx.beginPath(); ctx.arc(0, 0, 161, 0, TAU); ctx.fill();
    const projected = points.map(p => ({ ...project(rotate(p, ax, ay, .12)), seed: p.seed, phase: p.phase }));
    // Far hemisphere is deliberately visible, creating a hologram rather than a solid ball.
    for (const p of projected) if (p.z < 0 && (width >= 500 || p.seed > .35)) dot(p.x, p.y, p.seed > .96 ? 1.35 : .62, `rgba(77,137,228,${.09 + p.seed * .17})`);
    // Flow of light inside the sphere, with an airy cyan nucleus.
    glow(0, 0, 106, '49,128,246', .29);
    glow(-18, -16, 69, '24,196,242', .29);
    glow(0, 0, 39, '222,250,255', .88);
    for (let i = 0; i < 5; i++) {
      ctx.save(); ctx.rotate(i * Math.PI / 5 + time * .055); ctx.strokeStyle = 'rgba(33,132,231,.16)'; ctx.lineWidth = .8;
      ctx.beginPath(); ctx.ellipse(0, 0, 67 + i * 3, 16 + i * 3, 0, 0, TAU); ctx.stroke(); ctx.restore();
    }
    // Curved meridians and latitude lines: actual rotated spherical coordinates.
    for (let band = 0; band < 15; band++) {
      let prev;
      for (let k = 0; k <= 72; k++) {
        const a = k / 72 * TAU;
        const theta = band * TAU / 15;
        const p = project(rotate({ x: R * Math.sin(a) * Math.cos(theta), y: R * Math.cos(a), z: R * Math.sin(a) * Math.sin(theta) }, ax, ay, .12));
        if (prev && p.z > 0 && prev.z > 0) stroke(prev, p, `rgba(20,94,220,${.075 + .09 * p.z / R})`, .55);
        prev = p;
      }
    }
    for (let j = 1; j < 10; j++) {
      let prev; const phi = Math.PI * j / 10;
      for (let k = 0; k <= 72; k++) {
        const a = k / 72 * TAU;
        const p = project(rotate({ x: R * Math.sin(phi) * Math.cos(a), y: R * Math.cos(phi), z: R * Math.sin(phi) * Math.sin(a) }, ax, ay, .12));
        if (prev && p.z > 0 && prev.z > 0) stroke(prev, p, 'rgba(42,114,229,.10)', .55);
        prev = p;
      }
    }
    // Local neural graph over rotating surface; data packets traverse real edges.
    for (const [i, j, seed] of edges) {
      const a = projected[i * 9], b = projected[j * 9];
      if (a.z < -15 || b.z < -15) continue;
      stroke(a, b, `rgba(28,101,221,${.17 + seed * .26})`, seed > .9 ? 1.05 : .62);
      if (seed > .87) {
        const u = (time * (.35 + seed * .4) + seed * 7) % 1;
        const x = a.x + (b.x - a.x) * u, y = a.y + (b.y - a.y) * u;
        glow(x, y, 9, '20,176,246', .48); dot(x, y, 1.6, '#067fdf');
      }
    }
    for (const p of projected) {
      if (p.z < 0 || (width < 500 && p.seed < .30)) continue;
      const wave = .5 + .5 * Math.sin(time * 1.35 + p.phase + p.y * .029);
      const bright = p.seed > .983;
      const alpha = .26 + p.seed * .43 + wave * .15;
      const radius = (bright ? 2.1 + wave * .5 : .72 + p.seed * .75) * p.s;
      if (bright) glow(p.x, p.y, 13, '0,149,255', .24 + wave * .24);
      dot(p.x, p.y, radius, bright ? '#087dde' : `rgba(22,90,216,${alpha})`);
      if (bright) dot(p.x, p.y, radius * .42, '#e4fbff');
    }
    // Outline accents emphasize the curvature without opaque materials.
    ctx.strokeStyle = 'rgba(36,106,231,.27)'; ctx.lineWidth = .95; ctx.beginPath(); ctx.arc(0, 0, 161, 0, TAU); ctx.stroke();
    drawOrbits(true);
    ctx.restore();
  }
  function active() { return !paused && !reduced.matches && inView && !document.hidden && !destroyed; }
  function tick(now) {
    raf = 0;
    if (!active()) { last = 0; return; }
    const delta = last ? Math.min((now - last) / 1000, .04) : 0;
    last = now; time += delta;
    tiltX += (pointerY * .11 - tiltX) * .055; tiltY += (pointerX * .16 - tiltY) * .055;
    draw(); raf = requestAnimationFrame(tick);
  }
  function sync() { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; draw(); if (active()) raf = requestAnimationFrame(tick); }
  function resize() {
    const rect = canvas.getBoundingClientRect(); width = rect.width; height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, width < 500 ? 1.5 : 2);
    canvas.width = Math.max(1, Math.round(width * dpr)); canvas.height = Math.max(1, Math.round(height * dpr)); sync();
  }
  function pointer(event) { if (event.pointerType === 'touch') return; const b = canvas.getBoundingClientRect(); pointerX = (event.clientX - b.left) / b.width * 2 - 1; pointerY = (event.clientY - b.top) / b.height * 2 - 1; }
  function leave() { pointerX = pointerY = 0; }
  const host = canvas.parentElement;
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null; ro?.observe(canvas); if (!ro) window.addEventListener('resize', resize);
  const io = typeof IntersectionObserver !== 'undefined' ? new IntersectionObserver(entries => { inView = entries[0].isIntersecting; sync(); }) : null; io?.observe(canvas);
  host?.addEventListener('pointermove', pointer); host?.addEventListener('pointerleave', leave);
  document.addEventListener('visibilitychange', sync); reduced.addEventListener?.('change', sync);
  resize();
  return {
    setPaused(value) { paused = value; sync(); },
    destroy() { destroyed = true; if (raf) cancelAnimationFrame(raf); ro?.disconnect(); io?.disconnect(); if (!ro) window.removeEventListener('resize', resize); host?.removeEventListener('pointermove', pointer); host?.removeEventListener('pointerleave', leave); document.removeEventListener('visibilitychange', sync); reduced.removeEventListener?.('change', sync); },
  };
}
