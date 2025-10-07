let wallPaper
let cursor
let start
let errorImg            

let calendarMenuOpen = false
let folderMenuOpen = false  
let errorOverlay = false
let glitchMode = false  

function preload() {
  wallPaper = loadImage("wallPaper.jpg")
  cursor = loadImage("cursor-png.png")
  start = loadImage("start.png")
  errorImg = loadImage("error.png")

}

function setup() {
  createCanvas(windowWidth, windowHeight)
  imageMode(CORNER)
  noCursor()
}

function draw() {
  background(100)

  if (errorOverlay) {
    image(errorImg, 0, 0, width, height)
    image(cursor, mouseX, mouseY, 70, 70)
    return;
  }

  image(wallPaper, 0, 0, windowWidth, windowHeight)

  textSize(70)
  text('📁', 30, 70)
  text('🗑️', 30, 160)
  text('🗓️', 30, 240)
  const barHeight = 35 
  fill(180);
  noStroke();
  rect(0, height - barHeight, width, barHeight)


  const startX = 5
  const startY = height - barHeight + 2
  const startW = 36
  const startH = 36
  image(start, startX, startY, startW, startH)


  if (calendarMenuOpen) {
    drawCalendarMenu()
  }
  if (folderMenuOpen) {
    drawFolderMenu()
  }


  if (glitchMode) {
    for (let i = 0; i < 20; i++) {  
      let randX = random(width)
      let randY = random(height)
      image(cursor, randX, randY, 70, 70)
    }
  } else {
    image(cursor, mouseX, mouseY, 70, 70)
  }
}

function drawCalendarMenu() {
  const menuX = 100
  const menuY = 200
  const menuW = 120
  const menuH = 60

  fill(220)
  stroke(120)
  rect(menuX, menuY, menuW, menuH, 8)

  noStroke()
  fill(50)
  textSize(20)
  text("Hello", menuX + 20, menuY + 35)
}

function drawFolderMenu() {
  const menuX = 120
  const menuY = 60
  const menuW = 300
  const menuH = 200

  fill(240)
  stroke(100)
  rect(menuX, menuY, menuW, menuH, 10)

  fill(255);
  stroke(150);
  rect(menuX + 20, menuY + 40, menuW - 40, menuH - 80)

  noStroke()
  fill(0)
  textSize(24)
  text("Don't click on me", menuX + 40, menuY + 90)
}

function mousePressed() {
  if (errorOverlay) return

  // calendar icon
  textSize(70);
  const calIcon = "🗓️"
  const calW = textWidth(calIcon)
  const calT = textAscent()
  const calD = textDescent()
  const calLeft = 30;
  const calRight = 30 + calW
  const calTop = 240 - calT
  const calBottom = 240 + calD

  if (mouseX >= calLeft && mouseX <= calRight && mouseY >= calTop && mouseY <= calBottom) {
    calendarMenuOpen = !calendarMenuOpen
  }

  // folder icon
  const folderIcon = "📁"
  const folderW = textWidth(folderIcon)
  const folderT = textAscent()
  const folderD = textDescent()
  const folderLeft = 30
  const folderRight = 30 + folderW
  const folderTop = 70 - folderT
  const folderBottom = 70 + folderD

  if (mouseX >= folderLeft && mouseX <= folderRight && mouseY >= folderTop && mouseY <= folderBottom) {
    folderMenuOpen = !folderMenuOpen
  }


  const barHeight = 35; 
  const startX = 5;
  const startY = height - barHeight + 2
  const startW = 36
  const startH = 36
  if (mouseX >= startX && mouseX <= startX + startW && mouseY >= startY && mouseY <= startY + startH) {
    errorOverlay = !errorOverlay
  }

  if (folderMenuOpen && mouseX > 140 && mouseX < 400 && mouseY > 100 && mouseY < 200) {
    glitchMode = true;
  }
}

function keyPressed() {
  if (keyCode === ESCAPE) {
    glitchMode = false
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight)
}
