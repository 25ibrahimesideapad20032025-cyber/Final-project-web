let confettiInterval = null;

function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  let particles = [];
  const colors = ['#FF4500', '#FF7A00', '#FFD700', '#00FFFF', '#00FF00'];

  for (let i = 0; i < 150; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }

  confettiInterval = setInterval(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.fillStyle = p.color;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      p.y += 2;
      if (p.y > canvas.height) p.y = -10;
    });
  }, 20);
}

function stopConfetti() {
  if (confettiInterval) {
    clearInterval(confettiInterval);
    confettiInterval = null;
  }
}
$(document).ready(function () {

  $('#welcome-overlay').hide();

  if (sessionStorage.getItem('fromStartButton') === 'yes') {
    $('#welcome-overlay').fadeIn();
    sessionStorage.removeItem('fromStartButton');
    startConfetti(); 
  }

  $('#start-learning').on('click', function () {
    $('#welcome-overlay').fadeOut();
    stopConfetti();
  });

});
