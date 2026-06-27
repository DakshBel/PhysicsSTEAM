const canvas = document.querySelector("#fieldCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.floor(canvas.clientWidth * scale);
  canvas.height = Math.floor(canvas.clientHeight * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  particles = Array.from({ length: 54 }, (_, index) => ({
    t: Math.random() * Math.PI * 2,
    radius: 90 + Math.random() * Math.min(canvas.clientWidth, canvas.clientHeight) * 0.38,
    speed: 0.0018 + Math.random() * 0.0024,
    offset: index * 0.4,
    color: index % 2 ? "rgba(240,180,77,.52)" : "rgba(99,192,151,.48)"
  }));
}

function drawField() {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const centerX = width / 2;
  const centerY = height / 2;

  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(255,255,255,.12)";
  ctx.lineWidth = 1;

  for (let i = 0; i < 8; i += 1) {
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, 150 + i * 72, 70 + i * 38, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  particles.forEach((p) => {
    p.t += p.speed;
    const x = centerX + Math.cos(p.t + p.offset) * p.radius * 1.15;
    const y = centerY + Math.sin(p.t * 1.55 + p.offset) * p.radius * 0.58;
    ctx.beginPath();
    ctx.arc(x, y, 2.1, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });

  requestAnimationFrame(drawField);
}

resizeCanvas();
drawField();
window.addEventListener("resize", resizeCanvas);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.animate(
      [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 420, easing: "ease-out", fill: "forwards" }
    );
    observer.unobserve(entry.target);
  });
}, { threshold: 0.14 });

document.querySelectorAll(".section, .app-panel").forEach((item) => observer.observe(item));
