let squareNums + {25, 36, 49, 64, 81, 100}

function setup(){
createCanvas(windowWidth, windowHeight)
for(let i=0; i < squareNums.length; i++ ){
let xPos = random(100, windowWidth-100)

	fill(244, 66, 200)
	ellipse(posX, posY, squareNums[i], squareNums[i])

}

}


function draw(){


}