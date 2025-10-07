

let sheep

let sheepx
let sheepY

//sheep speed

let sheepXspeed = 3
let sheepYspeed = 3

let score = 0

let mouseDist

let startGameBool = true
let winGameBool = false


function preload(){
sheep = loadImage('Sheep.jpg')

}

function setup(){
createCanvas(windowWidth, windowHeight)

	sheepX = windowWidth/2 
	sheepY = windowHeight/2

	imageMode(CENTER)
}

function draw(){
	if(startGameBool == true){ 
		startGame()
	}
	if (winGameBool == true) {
		winGame()
	}

}

//function thar starts Game
function startGame(){
	background(0)
	fill(255)
	textSize(40)
	text('Tag the sheep! Your score is: ' + score + 'points!', 10, 100)
	image(sheep, sheepX, sheepY, 50, 50)

	mouseDist = dist(mouseX, mouseY, sheepX, sheepY)

	sheepX = sheepX + sheepXspeed
	sheepY = sheepY + sheepYspeed

	if(sheepX >= windowWidth - 25 || sheepX <= 25){
		sheepXspeed = sheepXspeed * -1

	}

	if(sheepY >= windowHeight - 25 || sheepY <= 25){
	sheepYspeed = sheepYspeed * -1


	}

	if(mouseDist < 25){
		score++ 
		sheepX = random(26, windowWidth -26)
		sheepY = random(26, windowHeight -26)

		sheepXspeed = sheepXspeed * 1.3
		sheepYspeed = sheepYspeed * 1.3

	}

	if(score == 1){
		startGameBool = false
		winGameBool = true
	}




	}


	function winGame(){
		print('win')
	background(0)
	fill(255)
	textSize(40)
	text('You Win', 10, 100)
	
		image(sheep, windowWidth/2, windowHeight/2, 200, 200)
	}
	

	


//win screen
function winGame(){

}