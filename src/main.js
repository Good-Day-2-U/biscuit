const myCanvas = document.getElementById("gameCanvas");
const ctx = myCanvas.getContext("2d");

const TICK_RATE = 600; //ms

let groundHeight = 50;

// Simple game loop
function gameLoop() {
  // Update game state

  // Clear canvas
  ctx.clearRect(0, 0, myCanvas.width, myCanvas.height);

  // Redraw background
  ctx.fillStyle = "lightblue";
  ctx.fillRect(0, 0, myCanvas.width, myCanvas.height);
  ctx.fillStyle = "brown";
  ctx.fillRect(0, myCanvas.height - groundHeight, myCanvas.width, groundHeight);

  // Draw game objects here


  //Logs
  console.log(`Game tick at ${new Date().toLocaleTimeString()}`);
}
setInterval(gameLoop, TICK_RATE);