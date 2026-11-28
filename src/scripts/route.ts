// ルートの線・停留所・見出しの表示・パララックスなど、トップの動きをまとめて扱う。
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const SVG_NS = 'http://www.w3.org/2000/svg';
// 線の先端を、画面の上から何割の位置に合わせるか
const TIP_RATIO = 0.62;

type Pt = { x: number; y: number };

function initRoute() {
  const root = document.querySelector<HTMLElement>('[data-route]');
  const svg = root?.querySelector<SVGSVGElement>('svg[data-route-svg]');
  if (!root || !svg) return;

  const band = svg.querySelector<SVGPathElement>('[data-band]')!;
  const center = svg.querySelector<SVGPathElement>('[data-center]')!;
  const maskPath = svg.querySelector<SVGPathElement>('[data-mask]')!;
  const dotsLayer = svg.querySelector<SVGGElement>('[data-dots]')!;
  const sections = [...root.querySelectorAll<HTMLElement>('section[data-stop]')];
  const navLinks = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav]')];

  let length = 0;
  let samples: { len: number; y: number }[] = [];
  let dots: { el: SVGCircleElement; y: number; id: string }[] = [];
  let setOffset: (v: number) => void = (v) => (maskPath.style.strokeDashoffset = String(v));

  const relY = (el: Element, rootTop: number) => {
    const r = el.getBoundingClientRect();
    return r.top + window.scrollY - rootTop + r.height / 2;
  };

  // 区間の中で、道らしくゆるやかに揺らしながら下る
  const wiggle = (x: number, y1: number, y2: number, dx: number) =>
    ` C ${x + dx} ${y1 + (y2 - y1) / 3}, ${x - dx} ${y1 + ((y2 - y1) * 2) / 3}, ${x} ${y2}`;

  function build() {
    const W = root!.clientWidth;
    const H = root!.scrollHeight;
    const md = W >= 768;
    const gutter = md ? 72 : 26;
    const dx = md ? 22 : 7;
    const rootTop = root!.getBoundingClientRect().top + window.scrollY;

    svg!.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg!.setAttribute('width', String(W));
    svg!.setAttribute('height', String(H));

    const startEl = root!.querySelector('[data-anchor="start"]');
    const start: Pt = { x: gutter, y: startEl ? relY(startEl, rootTop) : 0 };
    let d = `M ${start.x} ${start.y}`;
    let prev = start;
    const stopPts: { p: Pt; id: string; terminal: boolean }[] = [{ p: start, id: 'start', terminal: false }];

    sections.forEach((sec, i) => {
      const side = md ? sec.dataset.side : 'left';
      const x = side === 'right' ? W - gutter : gutter;
      const anchor = sec.querySelector('[data-anchor]');
      const yTop = anchor ? relY(anchor, rootTop) : sec.offsetTop + 80;
      const terminal = i === sections.length - 1;

      if (prev.x === x) {
        d += wiggle(x, prev.y, yTop, dx);
      } else {
        // 停留所の間で、反対側の路肩へ大きく曲がる
        const mid = prev.y + (yTop - prev.y) / 2;
        d += ` C ${prev.x} ${mid}, ${x} ${mid}, ${x} ${yTop}`;
      }
      stopPts.push({ p: { x, y: yTop }, id: sec.id, terminal });

      if (!terminal) {
        const secBottom = sec.getBoundingClientRect().bottom + window.scrollY - rootTop;
        const yBottom = secBottom - (md ? 70 : 40);
        d += wiggle(x, yTop, yBottom, dx);
        prev = { x, y: yBottom };
      }
    });

    for (const p of [band, center, maskPath]) p.setAttribute('d', d);
    band.setAttribute('stroke-width', md ? '16' : '11');
    maskPath.setAttribute('stroke-width', md ? '44' : '30');

    length = maskPath.getTotalLength();
    maskPath.style.strokeDasharray = `${length} ${length}`;

    // 長さ→高さの対応表（線の先端を画面位置に合わせるため）
    samples = [];
    const n = 400;
    let maxY = -Infinity;
    for (let k = 0; k <= n; k++) {
      const len = (length * k) / n;
      maxY = Math.max(maxY, maskPath.getPointAtLength(len).y);
      samples.push({ len, y: maxY });
    }

    // 停留所の点
    dotsLayer.replaceChildren();
    dots = stopPts.map(({ p, id, terminal }) => {
      const c = document.createElementNS(SVG_NS, 'circle');
      c.setAttribute('cx', String(p.x));
      c.setAttribute('cy', String(p.y));
      c.setAttribute('r', terminal ? (md ? '12' : '9') : md ? '8' : '6');
      c.setAttribute('class', 'stop-dot');
      c.setAttribute('fill', '#fff');
      c.setAttribute('stroke', '#eb6e9a');
      c.setAttribute('stroke-width', md ? '3.5' : '3');
      dotsLayer.appendChild(c);
      return { el: c, y: p.y, id };
    });

    if (!reduce) setOffset = gsap.quickTo(maskPath, 'strokeDashoffset', { duration: 0.5, ease: 'power2.out' });
    update(true);
  }

  function lengthAtY(y: number) {
    if (!samples.length) return 0;
    let lo = 0, hi = samples.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].y < y) lo = mid + 1; else hi = mid;
    }
    return samples[lo].len;
  }

  function update(immediate = false) {
    const rootTop = root!.getBoundingClientRect().top + window.scrollY;
    const tipY = window.scrollY + window.innerHeight * TIP_RATIO - rootTop;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const drawn = reduce || atEnd ? length : lengthAtY(tipY);

    if (immediate || reduce) {
      gsap.set(maskPath, { strokeDashoffset: length - drawn });
    } else {
      setOffset(length - drawn);
    }

    let current = '';
    for (const dot of dots) {
      const on = reduce || atEnd || dot.y <= tipY;
      dot.el.classList.toggle('is-active', on);
      if (on && dot.id !== 'start') current = dot.id;
    }
    for (const a of navLinks) {
      const active = a.dataset.nav === current;
      a.classList.toggle('text-wine', active);
      a.classList.toggle('font-bold', active);
      a.querySelector('.nav-dot')?.classList.toggle('bg-pink', active);
      if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    }
  }

  build();
  ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top', onUpdate: () => update() });

  let t: number | undefined;
  const rebuild = () => { clearTimeout(t); t = window.setTimeout(() => { build(); ScrollTrigger.refresh(); }, 150); };
  window.addEventListener('resize', rebuild);
  document.fonts?.ready.then(rebuild);
  window.addEventListener('load', rebuild);
}

// トップ：下端の波形と、右から入ってきて START に着く道を、画面幅に合わせて描く
function initHero() {
  const hero = document.querySelector<HTMLElement>('.hero');
  const svg = hero?.querySelector<SVGSVGElement>('[data-hero-wave]');
  const start = hero?.querySelector<HTMLElement>('[data-anchor="start"]');
  if (!hero || !svg || !start) return;
  const fill = svg.querySelector<SVGPathElement>('[data-wave-fill]')!;
  const band = svg.querySelector<SVGPathElement>('[data-wave-band]')!;
  const center = svg.querySelector<SVGPathElement>('[data-wave-center]')!;
  let drawn = false;

  function draw() {
    const W = svg!.clientWidth;
    const H = svg!.clientHeight;
    const md = W >= 768;
    const s = start!.getBoundingClientRect();
    const v = svg!.getBoundingClientRect();
    const ex = s.left + s.width / 2 - v.left; // START の位置（波形の座標）
    const ey = s.top + s.height / 2 - v.top;
    svg!.setAttribute('viewBox', `0 0 ${W} ${H}`);
    // 道：右端の上の方から入り、ゆるく沈んで START へ
    const road = `M ${W + 40} ${H * 0.16} C ${W * 0.55} ${H * 0.02}, ${W * 0.38} ${ey}, ${ex} ${ey}`;
    const off = md ? 10 : 7; // 道の少し下から紙色で塗る
    const edge = `M ${W + 40} ${H * 0.16 + off} C ${W * 0.55} ${H * 0.02 + off}, ${W * 0.38} ${ey + off}, ${ex} ${ey + off} L -10 ${ey + off}`;
    fill.setAttribute('d', `${edge} L -10 ${H + 2} L ${W + 40} ${H + 2} Z`);
    band.setAttribute('d', road);
    center.setAttribute('d', road);
    band.setAttribute('stroke-width', md ? '16' : '11');
    const len = band.getTotalLength();
    for (const p of [band, center]) p.style.strokeDasharray = p === center ? '10 12' : `${len} ${len}`;
    if (!drawn && !reduce) {
      drawn = true;
      gsap.fromTo(band, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, delay: 0.5, ease: 'power2.inOut' });
      gsap.fromTo(center, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 1.6 });
    }
  }

  draw();
  window.addEventListener('resize', () => draw());

  // スマホの電話ボタンは、トップを半分ほどスクロールしてから出す
  const fab = document.querySelector<HTMLElement>('[data-call-fab]');
  if (fab) {
    const toggle = () => fab.classList.toggle('is-shown', window.scrollY > hero!.offsetHeight * 0.45);
    toggle();
    window.addEventListener('scroll', toggle, { passive: true });
  }

  if (reduce) return;
  // キャッチコピーが下からせり上がり、ボタンとバッジがふわっと出る
  gsap.to('.hero-line > span', { y: 0, yPercent: 0, duration: 1.4, ease: 'power2.out', stagger: 0.18, delay: 0.2 });
  gsap.to('.hero-in', { opacity: 1, y: 0, duration: 1.1, ease: 'power1.out', stagger: 0.12, delay: 0.9 });
}

function initReveals() {
  if (reduce) return;
  // 位置の事前計算に頼らず、画面に入った時点で確実に表示する（IntersectionObserver）
  const show = (sel: string, vars: gsap.TweenVars, margin: string) => {
    const io = new IntersectionObserver((entries) => {
      const els = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      if (!els.length) return;
      els.forEach((el) => io.unobserve(el));
      gsap.to(els, vars);
    }, { rootMargin: margin });
    document.querySelectorAll(sel).forEach((el) => io.observe(el));
  };
  // 見出し：切り抜くように現れる
  show('.reveal-clip', { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power3.out', stagger: 0.12 }, '0px 0px -15% 0px');
  show('.reveal-up', { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out', stagger: 0.08 }, '0px 0px -10% 0px');
}

function initParallax() {
  if (reduce) return;
  document.querySelectorAll<HTMLElement>('.parallax').forEach((el) => {
    const speed = Number(el.dataset.speed ?? 0.1);
    gsap.to(el, {
      yPercent: -speed * 100,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
  // トップ写真のゆっくりズーム
  gsap.fromTo('.hero-zoom', { scale: 1.12 }, { scale: 1, duration: 8, ease: 'power1.out' });
  // 写真がスクロールより少し遅れて動く
  gsap.to('.hero-zoom', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

// イラストの動きを止める／再生するボタン（設定はこの端末に記憶）
function initMotionToggle() {
  const root = document.documentElement;
  const btns = document.querySelectorAll<HTMLButtonElement>('[data-motion-toggle]');
  let paused = false;
  try { paused = localStorage.getItem('nms-motion') === 'paused'; } catch {}
  const apply = () => {
    root.classList.toggle('motion-paused', paused);
    btns.forEach((b) => {
      b.setAttribute('aria-pressed', String(paused));
      b.querySelector('[data-motion-label]')!.textContent = paused ? '動きを再生' : '動きを止める';
      b.querySelector('[data-icon-pause]')?.classList.toggle('hidden', paused);
      b.querySelector('[data-icon-play]')?.classList.toggle('hidden', !paused);
    });
  };
  btns.forEach((b) => b.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('nms-motion', paused ? 'paused' : 'playing'); } catch {}
    apply();
  }));
  apply();
}

function initCountUp() {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  if (reduce) return;
  // 画面に入った時点で確実に始める（IntersectionObserver）
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      const el = e.target as HTMLElement;
      io.unobserve(el);
      const to = Number(el.dataset.count);
      const obj = { v: 0 };
      gsap.to(obj, { v: to, duration: 1.4, ease: 'power2.out', onUpdate: () => (el.textContent = String(Math.round(obj.v))) });
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  els.forEach((el) => { el.textContent = '0'; io.observe(el); });
}

initHero();
initRoute();
initReveals();
initParallax();
initCountUp();
initMotionToggle();
