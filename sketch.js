  let sunX = 50;
  let sunY = 50;
  let step = 10;
  let sheep;

  let Night = false   
  let Dawn = false    

  function preload() {
    sheep = loadImage("Sheep.jpg")
  }

  function setup() {
    createCanvas(700, 600);
    imageMode(CORNER);
  }

  function draw() {
    noStroke();

    // SKY
    if (Night) {
      background(10, 20, 50);        
    } else if (Dawn) {
      background(255, 180, 130);     
    } else {
      background(130, 200, 229);     
    }

    
    if (!Dawn) {
      image(sheep, 150, 460, 50, 50);
    }

    // Ground
    fill(29, 191, 17);
    rect(0, 500, 700, 300);

    // Sun  Moon
    if (Night) {
      fill(250, 250, 210); 
      ellipse(sunX, sunY, 90);
    } else if (Dawn) {
      fill(255, 230, 170); 
      ellipse(sunX, sunY, 90);
    } else {
      fill(255, 223, 34);  
      ellipse(sunX, sunY, 90);
    }

    // Rainbow 
    if (!Night) {
      textSize(300);
      text('🌈', 405, 470);
    }

    // Barn
    stroke('white');
    strokeWeight(1);
    fill(124, 10, 2);
    square(280, 420, 100);

    fill(128, 10, 2);
    rect(310, 480, 20, 40);
    rect(330, 480, 20, 40);

    triangle(280, 420, 380, 420, 330, 355);
    square(317, 395, 25);

    line(310, 480, 330, 520);
    line(310, 520, 330, 480);
    line(330, 480, 350, 520);
    line(330, 520, 350, 480);
    line(317, 395, 342, 420);
    line(317, 420, 342, 395);

    // Clouds 
    if (!Night) {
      noStroke();
      fill(255);
      ellipse(280, 70, 45);
      ellipse(350, 70, 55);
      ellipse(310, 70, 60);

      ellipse(430, 180, 55);
      ellipse(460, 180, 65);
      ellipse(510, 190, 60);

      ellipse(50, 260, 50);
      ellipse(90, 265, 60);
      ellipse(130, 255, 55);
    }
  }

  // modes
  function keyPressed() {
    if (key === 'W' || key === 'w') {
      Night = !Night;
      if (Night) Dawn = false;
    }
    if (key === 'E' || key === 'e') {
      Dawn = !Dawn;
      if (Dawn) Night = false;
    }
  }
