// ستاره‌های پس‌زمینه
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeStars() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  canvas.style.width = window.innerWidth + 'px';
  canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  stars = Array.from({ length: Math.min(120, Math.floor(window.innerWidth / 5)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.4 + 0.3,
    a: Math.random() * 0.65 + 0.15,
    speed: Math.random() * 0.012 + 0.003
  }));
}
function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const s of stars) {
    s.a += s.speed;
    const alpha = 0.25 + (Math.sin(s.a) + 1) * 0.28;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 225, 246, ${alpha})`;
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
window.addEventListener('resize', resizeStars);
resizeStars();
drawStars();

// باز و بسته شدن نامه
const envelope = document.getElementById('envelope');
function toggleLetter() { envelope.classList.toggle('open'); }
envelope.addEventListener('click', toggleLetter);
envelope.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    toggleLetter();
  }
});

// دکمه صفحه اول
document.getElementById('openLetter').addEventListener('click', () => {
  document.getElementById('letterSection').scrollIntoView({ behavior: 'smooth' });
});

// قلب‌های شناور
const heartLayer = document.querySelector('.floating-hearts');
function createHeart() {
  const heart = document.createElement('span');
  heart.className = 'float-heart';
  heart.textContent = Math.random() > 0.35 ? '♥' : '♡';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (12 + Math.random() * 18) + 'px';
  const duration = 9 + Math.random() * 8;
  heart.style.animationDuration = duration + 's';
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}
setInterval(createHeart, 850);
