// =====================
// GANTI NAMA PACAR DI SINI
// =====================
const pacarName = "Nama Pacar Kamu 💗";
document.getElementById("name").textContent = pacarName;

// =====================
// ELEMENT
// =====================
const textEl = document.getElementById("typing");
const music = document.getElementById("bgMusic");
const playBtn = document.getElementById("playBtn");
const canvas = document.getElementById("sparkle");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

// =====================
// PESAN
// =====================
const message = `Tahun baru selalu datang membawa harapan baru.

Terima kasih sudah hadir dan membuat hari-hariku terasa lebih hangat.
Bersamamu, hal-hal sederhana punya arti yang lebih dalam.

Di tahun ini, aku ingin terus berjalan di sampingmu,
saling menguatkan, saling memahami,
dan menumbuhkan cinta dengan cara yang paling indah.`;

// =====================
// TYPING (TIDAK AUTO)
// =====================
let i = 0;
function typeText() {
  if (i < message.length) {
    textEl.innerHTML += message.charAt(i);
    i++;
    setTimeout(typeText, 30);
  }
}

// =====================
// EVENT KLIK (ANTI BLOKIR AUDIO 🔑)
// =====================
playBtn.addEventListener("click", async () => {
  try {
    music.currentTime = 0;
    music.muted = false;
    music.volume = 0.6;

    await music.play(); // WAJIB async/await

    playBtn.innerText = "💗 Music Playing";
    playBtn.disabled = true;

    typeText();
    createSparkle();
  } catch (err) {
    alert("Tap sekali lagi ya sayang 💗");
  }
});

// =====================
// SPARKLE
// =====================
let sparkles = [];

function createSparkle() {
  for (let i = 0; i < 80; i++) {
    sparkles.push({
      x: Math.random() * canvas.width,
      y: canvas.height + Math.random() * 50,
      size: Math.random() * 3 + 2,
      speed: Math.random() * -3 - 1,
      life: 120
    });
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  sparkles.forEach((s, index) => {
    ctx.fillStyle = `rgba(255,255,255,${s.life / 120})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    ctx.fill();

    s.y += s.speed;
    s.life--;

    if (s.life <= 0) sparkles.splice(index, 1);
  });

  requestAnimationFrame(animate);
}
animate();
