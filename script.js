(() => {
  const canvas = document.getElementById("game-canvas");
  const ctx = canvas.getContext("2d");

  const GAME_TITLE = "BORROW MAGNET GARDENS";

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Garden soil / grass backdrop
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "#1c3324");
    grad.addColorStop(1, "#122117");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle 2D grid for the garden environment
    ctx.strokeStyle = "rgba(183, 228, 199, 0.06)";
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = gridSize; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = gridSize; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Phase 1 readiness indicator
    ctx.fillStyle = "#b7e4c7";
    ctx.font = "600 24px 'Segoe UI', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(GAME_TITLE, canvas.width / 2, canvas.height / 2 - 10);

    ctx.fillStyle = "rgba(232, 243, 232, 0.7)";
    ctx.font = "14px 'Segoe UI', sans-serif";
    ctx.fillText("Phase 1: Project Setup Complete", canvas.width / 2, canvas.height / 2 + 20);
  }

  function loop() {
    render();
    requestAnimationFrame(loop);
  }

  requestAnimationFrame(loop);
})();
