



function setup() {
  createCanvas(windowWidth, windowHeight);
  
  for(let i = 0; i<windowWidth; i=i+10){
    line(i,0,i, windowHeight);
    }
 for(let i = 0; i<windowHeight; i=i+10){
   line(0,i, windowWidth, i);
}
}
function draw() {
  
strokeWeight(.5);


}






