(function () {
  const mainCanvas = document.getElementById('snow-canvas');
  const winCanvas = document.getElementById('window-snow-canvas');
  const mainCtx = mainCanvas ? mainCanvas.getContext('2d') : null;
  const winCtx = winCanvas ? winCanvas.getContext('2d') : null;

  let activeOutdoor = true;
  let flakes = [];
  let winFlakes = [];

  function resizeCanvases() {
    if (mainCanvas) {
      mainCanvas.width = window.innerWidth;
      mainCanvas.height = window.innerHeight;
    }
    if (winCanvas && winCanvas.parentElement) {
      winCanvas.width = winCanvas.parentElement.clientWidth || 120;
      winCanvas.height = winCanvas.parentElement.clientHeight || 110;
    }
  }

  function initFlakes() {
    flakes = Array.from({ length: 75 }, () => ({
      x: Math.random() * (mainCanvas ? mainCanvas.width : window.innerWidth),
      y: Math.random() * (mainCanvas ? mainCanvas.height : window.innerHeight),
      r: 1.5 + Math.random() * 2.8,
      vy: 1 + Math.random() * 1.8,
      vx: -0.5 + Math.random() * 1
    }));

    winFlakes = Array.from({ length: 24 }, () => ({
      x: Math.random() * (winCanvas ? winCanvas.width : 120),
      y: Math.random() * (winCanvas ? winCanvas.height : 110),
      r: 1.2 + Math.random() * 2,
      vy: 0.7 + Math.random() * 1.2,
      vx: -0.3 + Math.random() * 0.6
    }));
  }

  function step() {
    if (mainCtx && mainCanvas) {
      mainCtx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);
      if (activeOutdoor) {
        mainCtx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        flakes.forEach(f => {
          mainCtx.beginPath();
          mainCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          mainCtx.fill();
          f.y += f.vy;
          f.x += f.vx;
          if (f.y > mainCanvas.height) {
            f.y = -5;
            f.x = Math.random() * mainCanvas.width;
          }
          if (f.x < 0) f.x = mainCanvas.width;
          if (f.x > mainCanvas.width) f.x = 0;
        });
      }
    }

    if (winCtx && winCanvas) {
      winCtx.clearRect(0, 0, winCanvas.width, winCanvas.height);
      winCtx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      winFlakes.forEach(f => {
        winCtx.beginPath();
        winCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        winCtx.fill();
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > winCanvas.height) {
          f.y = -4;
          f.x = Math.random() * winCanvas.width;
        }
      });
    }

    requestAnimationFrame(step);
  }

  window.addEventListener('resize', resizeCanvases);
  resizeCanvases();
  initFlakes();
  step();

  window.SnowEngine = {
    setOutdoorEnabled(enabled) {
      activeOutdoor = Boolean(enabled);
    }
  };
})();
