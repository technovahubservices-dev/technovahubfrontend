// Signal paths are aligned to the custom 1672 × 941 hero artwork.
// Each packet runs once during the first 4.55 seconds. Pointer movement
// provides gentle parallax afterward, without a perpetual motion loop.
const ART_W = 1672;
const ART_H = 941;
const MOBILE_W = 941;
const MOBILE_H = 1672;
const MOBILE_PATHS = [
  [[730,60],[664,162],[627,227],[678,296],[713,356],[759,420],[864,528],[906,618],[914,681]],
  [[914,681],[870,790],[750,841],[768,965],[741,1036],[857,1160],[758,1200]],
  [[857,1160],[758,1200],[659,1207],[601,1234],[532,1275],[450,1305]],
  [[750,841],[825,887],[768,965],[741,1036],[857,1160],[758,1200]],
  [[759,420],[864,528],[937,560]],
  [[68,1522],[296,1517],[346,1584],[411,1556],[510,1438],[758,1335]],
  [[133,1655],[251,1604],[346,1584],[412,1557]],
  [[450,1305],[532,1275],[659,1207],[758,1200],[758,1335],[888,1392]],
  [[870,790],[914,681],[906,618],[864,528]],
  [[510,1438],[758,1335],[888,1392],[910,1485],[898,1545]],
];
const PATHS = [
  [[912,57],[878,99],[932,146],[979,194],[1049,241],[1135,278],[1184,291],[1326,301],[1447,278]],
  [[1620,798],[1583,771],[1521,655],[1386,707],[1327,599],[1190,458],[1085,491],[970,543]],
  [[970,543],[1083,600],[1328,599],[1306,453],[1469,395],[1583,308],[1667,266]],
  [[1189,458],[1306,453],[1469,395],[1599,452],[1668,487]],
  [[1326,301],[1447,278],[1442,166],[1611,137],[1666,266]],
  [[600,809],[672,890],[761,855],[898,715],[1083,600],[1328,599]],
  [[200,824],[110,798],[0,760]],
  [[969,543],[828,574],[766,675],[898,715],[1083,600]],
  [[1447,278],[1494,256],[1583,308],[1667,266]],
  [[1469,395],[1447,278],[1326,301],[1306,453]]
];

export function projectCover(x, y, width, height, mobile = false) {
  const sourceW = mobile ? MOBILE_W : ART_W;
  const sourceH = mobile ? MOBILE_H : ART_H;
  const scale = Math.max(width / sourceW, height / sourceH);
  return {
    x: x * scale + (width - sourceW * scale) * .5,
    y: y * scale + (height - sourceH * scale) * .5,
    scale,
  };
}

function preparePath(points) {
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    lengths.push(lengths[i - 1] + Math.hypot(points[i][0] - points[i-1][0], points[i][1] - points[i-1][1]));
  }
  return { points, lengths, total: lengths[lengths.length - 1] };
}
export function pointAt(path, fraction) {
  const d = Math.max(0, Math.min(1, fraction)) * path.total;
  let i = 1;
  while (i < path.lengths.length - 1 && d > path.lengths[i]) i++;
  const a = path.points[i-1], b = path.points[i];
  const u = (d - path.lengths[i-1]) / (path.lengths[i] - path.lengths[i-1] || 1);
  return [a[0] + (b[0]-a[0])*u, a[1] + (b[1]-a[1])*u];
}

const paths = PATHS.map(preparePath);
const portraitPaths = MOBILE_PATHS.map(preparePath);
const packets = [
  [0,.18,2.7,1.1], [1,.37,2.25,1.3], [2,.48,1.85,1.4],
  [3,1.17,1.87,1.05], [4,.95,2.35,1.2], [5,.22,2.65,1.25],
  [6,1.1,1.7,.8], [7,.64,2.4,1], [8,1.83,1.45,.95],
  [9,2.18,1.65,1.2], [0,1.61,2.42,.8], [2,2.31,1.79,.95],
  [5,1.47,2.64,.75],
];
const INTRO_LENGTH = 4.55;

export function mountFlowSignals(hero, visual, canvas) {
  const context = canvas.getContext('2d', { alpha: true });
  const art = visual.querySelector('img');
  if (!context || !art) return () => {};
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 800px)');
  let width=0,height=0,dpr=1,start=0,raf=0,disposed=false,active=false,started=false;
  let visible=true; let latest=0;

  function clear() {
    context.setTransform(dpr,0,0,dpr,0,0);
    context.clearRect(0,0,width,height);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf=0;active=false;clear();
  }
  function draw(elapsed) {
    clear();
    if (!width || !height) return;
    const portrait = art.naturalHeight > art.naturalWidth;
    for (const [pathIndex, delay, duration, size] of packets) {
      if (mobile.matches && pathIndex % 2) continue;
      const u = (elapsed-delay)/duration;
      if (u<=0 || u>=1) continue;
      const path = (portrait ? portraitPaths : paths)[pathIndex];
      const fade = Math.min(1,u*10,(1-u)*10);
      const head = pointAt(path,u);
      const p = projectCover(head[0],head[1],width,height,portrait);
      if (p.x < -25 || p.x > width+25 || p.y < -25 || p.y > height+25) continue;
      const radius=Math.max(6,Math.min(18,11*size*p.scale));
      // A tapering luminous trail traces the original artwork's data links.
      for (let j=14;j>=1;j--) {
        const v = u - j*.006;
        if (v<0) continue;
        const q0=pointAt(path,v), q1=pointAt(path, Math.min(1,v+.008));
        const a=projectCover(q0[0],q0[1],width,height,portrait);
        const b=projectCover(q1[0],q1[1],width,height,portrait);
        context.beginPath();context.moveTo(a.x,a.y);context.lineTo(b.x,b.y);
        context.lineWidth=Math.max(.7,2.1*size*(1-j/15));
        context.lineCap='round';
        context.strokeStyle=`rgba(211,253,255,${fade*(1-j/15)*.93})`;
        context.stroke();
      }
      const light=context.createRadialGradient(p.x,p.y,0,p.x,p.y,radius);
      light.addColorStop(0,`rgba(255,255,255,${fade})`);
      light.addColorStop(.17,`rgba(255,255,255,${fade*.98})`);
      light.addColorStop(.35,`rgba(48,214,255,${fade*.65})`);
      light.addColorStop(1,'rgba(35,127,255,0)');
      context.fillStyle=light;context.fillRect(p.x-radius,p.y-radius,radius*2,radius*2);
      context.beginPath();context.arc(p.x,p.y,Math.max(2,3.3*size*p.scale),0,Math.PI*2);
      context.fillStyle=`rgba(255,255,255,${fade})`;context.fill();
    }
  }
  function tick(now) {
    raf=0;
    if (disposed || !active || reduce.matches || document.hidden || !visible) {stop();return;}
    if (!start) start=now;
    latest=(now-start)/1000;
    if (latest>=INTRO_LENGTH) {stop();return;}
    draw(latest);
    raf=requestAnimationFrame(tick);
  }
  function begin() {
    if (started || disposed || reduce.matches || document.hidden || !visible || !art.complete || !art.naturalWidth) return;
    started=true;active=true;start=0;latest=0;
    raf=requestAnimationFrame(tick);
  }
  function resize() {
    width=visual.clientWidth;height=visual.clientHeight;
    dpr=Math.min(window.devicePixelRatio||1,mobile.matches?1.35:2);
    canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));
    if(active)draw(latest);else clear();
  }
  function resetPointer() {
    visual.style.removeProperty('--tn-flow-x');
    visual.style.removeProperty('--tn-flow-y');
  }
  function pointer(e) {
    if(reduce.matches||mobile.matches||e.pointerType==='touch')return;
    const b=hero.getBoundingClientRect();
    if(!b.width||!b.height)return;
    const x=Math.max(-.5,Math.min(.5,(e.clientX-b.left)/b.width-.5));
    const y=Math.max(-.5,Math.min(.5,(e.clientY-b.top)/b.height-.5));
    visual.style.setProperty('--tn-flow-x',`${x*25}px`);
    visual.style.setProperty('--tn-flow-y',`${y*17}px`);
  }
  function onMotionPreference() {if(reduce.matches){stop();resetPointer();}else begin();}
  function onVisibility() {if(document.hidden){stop();resetPointer();}else begin();}
  const ro=typeof ResizeObserver==='function'?new ResizeObserver(resize):null;
  const io=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;if(!visible){stop();resetPointer();}else begin();
  },{threshold:.05}):null;
  ro?.observe(visual);io?.observe(hero);
  if(!ro)window.addEventListener('resize',resize);
  hero.addEventListener('pointermove',pointer);hero.addEventListener('pointerleave',resetPointer);
  art.addEventListener('load',begin);
  reduce.addEventListener?.('change',onMotionPreference);mobile.addEventListener?.('change',resize);
  document.addEventListener('visibilitychange',onVisibility);
  resize();begin();
  return ()=>{
    disposed=true;stop();resetPointer();ro?.disconnect();io?.disconnect();
    if(!ro)window.removeEventListener('resize',resize);
    hero.removeEventListener('pointermove',pointer);hero.removeEventListener('pointerleave',resetPointer);
    art.removeEventListener('load',begin);
    reduce.removeEventListener?.('change',onMotionPreference);mobile.removeEventListener?.('change',resize);
    document.removeEventListener('visibilitychange',onVisibility);
  };
}
