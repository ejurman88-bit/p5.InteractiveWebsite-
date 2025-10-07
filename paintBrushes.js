let sheep;
let squareBrushBool = false;
let ellipseBrushBool = false;





function setup(){
	createCanvas(windowWidth, windowHeight)
	background(255)
	rectMode(CENTER)

}




function draw(){
fill(0)	
textSize(20)
	text("Press e for squareBrush press w for ellipseBrush" , 100, 100)
	

	ellipseBrushBool

	if(squareBrushBool == true){
		if(mouseIsPressed == true){


	squareBrush();
	}
}
	if(ellipseBrushBool == true){
		if(mouseIsPressed == true){
	ellipseBrush();
	}
}

print(ellipseBrushBool)

}

function squareBrush(){
fill(random(255), random(255), random(255), 50);
rect(mouseX, mouseY, 50, 50);
}

function ellipseBrush(){
fill(120, 50, 100);
ellipse(mouseX, mouseY, 50, 50);
}

function keyPressed(){

if(key === 'e'){
squareBrushBool = true;
ellipseBrushBool = false;
}
if(key === 'w')
{ squareBrushBool = false; 
ellipseBrushBool= true;
}
}

