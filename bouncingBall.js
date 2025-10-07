let xPos = 0;
let yPos = 0;

let xSpeed = 5;
let ySpeed = 5;

let radius = 50; 
let ballColor;   

function setup() {
  createCanvas(windowWidth, windowHeight);
  xPos = windowWidth / 2;
  yPos = windowHeight / 2;
  ballColor = color(242, 81, 87); 
}

function draw() {
  background(220); 
  fill(ballColor);
  ellipse(xPos, yPos, radius * 2, radius * 2);

  xPos += xSpeed;
  yPos += ySpeed;

  // bounce off left/right walls
  if (xPos + radius >= windowWidth || xPos - radius <= 0) {
    xSpeed *= -1;
    ballColor = color(random(255), random(255), random(255)); 
  }

  // bounce off top/bottom walls
  if (yPos + radius >= windowHeight || yPos - radius <= 0) {
    ySpeed *= -1;
    ballColor = color(random(255), random(255), random(255)); 
  }
}
