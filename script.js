/* ============================================================
   SCRIPT PRINCIPAL — Um pouco de nós dois ❤️
   ============================================================ */

/* ---- CANVAS: ESTRELAS & ESTRELAS CADENTES ---- */
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');

let stars = [];
let shootingStars = [];
let W, H;

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

/* Cria estrelas estáticas */
function createStars(count) {
  stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x:       randomBetween(0, W),
      y:       randomBetween(0, H),
      r:       randomBetween(0.3, 1.8),
      alpha:   randomBetween(0.3, 1),
      dAlpha:  randomBetween(0.003, 0.012) * (Math.random() > 0.5 ? 1 : -1),
      color:   Math.random() > 0.85 ? '#f9a8c9' : '#ffffff',
    });
  }
}

/* Cria uma estrela cadente */
function createShootingStar() {
  const startX = randomBetween(W * 0.1, W * 0.9);
  const startY = randomBetween(0, H * 0.4);
  const angle  = randomBetween(25, 55) * (Math.PI / 180);
  const speed  = randomBetween(8, 16);
  shootingStars.push({
    x:     startX,
    y:     startY,
    vx:    Math.cos(angle) * speed,
    vy:    Math.sin(angle) * speed,
    len:   randomBetween(80, 180),
    alpha: 1,
    trail: [],
  });
}

/* Agenda próxima estrela cadente */
function scheduleShootingStar() {
  const delay = randomBetween(2500, 7000);
  setTimeout(() => {
    createShootingStar();
    scheduleShootingStar();
  }, delay);
}

/* Loop de animação do canvas */
function animateCanvas() {
  ctx.clearRect(0, 0, W, H);

  /* Fundo gradiente */
  const grad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.8);
  grad.addColorStop(0,   '#0d1b3e');
  grad.addColorStop(0.5, '#080f25');
  grad.addColorStop(1,   '#050a18');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  /* Estrelas estáticas */
  stars.forEach(s => {
    s.alpha += s.dAlpha;
    if (s.alpha <= 0.2 || s.alpha >= 1) s.dAlpha *= -1;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = s.color;
    ctx.globalAlpha = s.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  /* Estrelas cadentes */
  shootingStars = shootingStars.filter(ss => ss.alpha > 0.01);
  shootingStars.forEach(ss => {
    ss.trail.push({ x: ss.x, y: ss.y });
    if (ss.trail.length > 20) ss.trail.shift();

    ss.x += ss.vx;
    ss.y += ss.vy;
    ss.alpha -= 0.018;

    /* Trilha */
    for (let i = 0; i < ss.trail.length; i++) {
      const t = ss.trail[i];
      const prog = i / ss.trail.length;
      ctx.beginPath();
      ctx.arc(t.x, t.y, 1.2 * prog, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(249,168,201,${ss.alpha * prog * 0.6})`;
      ctx.fill();
    }

    /* Cabeça */
    ctx.beginPath();
    ctx.arc(ss.x, ss.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${ss.alpha})`;
    ctx.fill();

    /* Brilho */
    const glow = ctx.createRadialGradient(ss.x, ss.y, 0, ss.x, ss.y, 12);
    glow.addColorStop(0, `rgba(249,168,201,${ss.alpha * 0.5})`);
    glow.addColorStop(1, 'rgba(249,168,201,0)');
    ctx.beginPath();
    ctx.arc(ss.x, ss.y, 12, 0, Math.PI * 2);
    ctx.fillStyle = glow;
    ctx.fill();
  });

  requestAnimationFrame(animateCanvas);
}

/* ---- CORAÇÕES FLUTUANTES ---- */
const heartsContainer = document.getElementById('heartsContainer');
const heartEmojis = ['❤️', '🩷', '💕', '💗', '💖', '💝'];

function spawnHeart() {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  heart.style.left    = randomBetween(2, 96) + 'vw';
  heart.style.fontSize = randomBetween(0.8, 2) + 'rem';
  const dur = randomBetween(8, 18);
  heart.style.animationDuration = dur + 's';
  heart.style.animationDelay    = '0s';
  heartsContainer.appendChild(heart);
  setTimeout(() => heart.remove(), dur * 1000 + 200);
}

function startHearts() {
  spawnHeart();
  setInterval(spawnHeart, randomBetween(1200, 2800));
  /* Intervalo variável para parecer mais orgânico */
  setInterval(() => {
    if (Math.random() > 0.5) spawnHeart();
  }, 1800);
}

/* ---- FADE-IN AO ROLAR ---- */
function initScrollObserver() {
  const sections = document.querySelectorAll('.fade-section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
  sections.forEach(s => observer.observe(s));
  /* Ativa imediatamente as seções já visíveis */
  setTimeout(() => {
    sections.forEach(s => {
      const rect = s.getBoundingClientRect();
      if (rect.top < window.innerHeight) s.classList.add('visible');
    });
  }, 100);
}

/* ---- CONTADOR DE TEMPO ---- */
function updateCounter() {
  const start = new Date('2025-10-04T00:00:00');
  const now   = new Date();

  let years  = now.getFullYear() - start.getFullYear();
  let months = now.getMonth()    - start.getMonth();
  let days   = now.getDate()     - start.getDate();

  if (days < 0) {
    months--;
    const prev = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prev.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  animateNumber('countYears',  years);
  animateNumber('countMonths', months);
  animateNumber('countDays',   days);
}

function animateNumber(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  const current = parseInt(el.textContent) || 0;
  if (current === target) return;
  const step = target > current ? 1 : -1;
  const interval = setInterval(() => {
    const val = parseInt(el.textContent);
    if (val === target) { clearInterval(interval); return; }
    el.textContent = val + step;
  }, 30);
}

/* ---- ENTRAR NO SITE ---- */
function enterSite() {
  const splash = document.getElementById('splashScreen');
  const main   = document.getElementById('mainSite');
  const music  = document.getElementById('bgMusic');

  /* Tenta tocar música */
  if (music) {
    music.volume = 0.45;
    music.play().catch(() => {
      /* Autoplay bloqueado — ignora silenciosamente */
    });
  }

  /* Fade out splash */
  splash.classList.add('fade-out');

  setTimeout(() => {
    splash.style.display = 'none';
    main.classList.remove('hidden');
    initScrollObserver();
    updateCounter();
    setInterval(updateCounter, 60000);
  }, 1000);
}

/* ---- MOTIVOS PELOS QUAIS EU TE AMO ---- */
const reasons = [
  'Seu sorriso',
  'Seu jeitinho de cuidar de mim',
  'As risadas que compartilhamos',
  'Como você torna meus dias cada vez melhores',
  'Seu jeito de entender os outros',
  'Quando você tenta ficar brava, mas com uma carinha fofinha',
  'O jeito que você me mostra mais de você',
];
let reasonIndex = 0;

function revealReason() {
  const list = document.getElementById('reasonsList');
  const btn  = document.getElementById('reasonBtn');
  const final = document.getElementById('finalLoveMsg');

  if (reasonIndex < reasons.length) {
    const item = document.createElement('div');
    item.className = 'reason-item';
    item.innerHTML = `<span style="color:var(--pink-mid);margin-right:0.5rem;">❤️</span>${reasons[reasonIndex]}`;
    list.appendChild(item);
    reasonIndex++;
  }

  if (reasonIndex >= reasons.length) {
    btn.disabled = true;
    btn.textContent = '❤️ Você descobriu todos os motivos';
    setTimeout(() => {
      final.classList.remove('hidden');
      final.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 400);
  }
}

/* ---- SURPRESA FINAL ---- */
function revealSurprise() {
  const btn    = document.getElementById('surpriseBtn');
  const reveal = document.getElementById('surpriseReveal');
  btn.style.display = 'none';
  reveal.classList.remove('hidden');
}

/* ---- ACEITAR FINAL ---- */
function acceptFinal() {
  const btn    = document.getElementById('finalBtn');
  const reveal = document.getElementById('finalReveal');
  btn.style.display = 'none';
  reveal.classList.remove('hidden');

  /* Chuva de corações especial */
  for (let i = 0; i < 15; i++) {
    setTimeout(spawnHeart, i * 150);
  }
}

/* ---- INICIALIZAÇÃO ---- */
window.addEventListener('DOMContentLoaded', () => {
  resizeCanvas();
  createStars(220);
  animateCanvas();
  scheduleShootingStar();
  startHearts();
});

window.addEventListener('resize', () => {
  resizeCanvas();
  createStars(220);
});
