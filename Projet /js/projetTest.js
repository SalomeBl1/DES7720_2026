
let desktop;
let error404;
let refletImage;

let ellipsePosX;
let ellipsePosY;

let distanceMouseElipse;
let vitesse;

//________________

function preload() {
  desktop = loadImage("./assets/images/desktop.png");
  error404 = loadImage("./assets/images/error404.png");
  refletImage = loadImage("./assets/images/reflet.jpg");
}

//________________

function setup() {
  createCanvas(960, 540);
  image(desktop, 0, 0);
  //   createCanvas(desktop.width, desktop.height);
  //   desktop.resize(960, 0);

  
  // ellipsePosX = width / 2;
  // ellipsePosY = height / 2;

  demarrerMain();

}

//________________

function draw() {
  background(220);

  // SECTION SOURIS

  if (mouseX !== pmouseX || mouseY !== pmouseY) {
    textFont('Agrave Pro');
    background(250,30,210);
    fill (250);
    textSize(100);
    textAlign(CENTER, CENTER)
    text('ERROR404', width/2, height/2);
    
  } 
  else {
  image(desktop, 0, 0, width, height);
  }

  if (mouseIsPressed) {
    textFont('Agrave Pro');
    background(250,30,210);
    fill (250);
    textSize(100);
    textAlign(CENTER, CENTER);
    text('ERROR404', width/2, height/2);  
  }

  if (mouseX !== pmouseX || mouseY !== pmouseY) {
    noCursor(); // Cache le curseur pendant le mouvement
  } 
  else {
    cursor();   // Réaffiche le curseur à l'arrêt
  }

  // SECTION MAIN

  distanceMouseElipse = dist(doigtX, doigtY, ellipsePosX, ellipsePosY);
  vitesse = map(distanceMouseElipse, 0, width, 5, 0.001);

  if (doigtX > ellipsePosX) {
    ellipsePosX = ellipsePosX - vitesse;
    }

    else if (doigtX < ellipsePosX) {
    ellipsePosX = ellipsePosX + vitesse;
    }

  if (doigtY > ellipsePosY) {
    ellipsePosY = ellipsePosY - vitesse;
    }

    else if (doigtY < ellipsePosY) {
    ellipsePosY = ellipsePosY + vitesse;
    }

  if (pince) {

    ellipsePosX = lerp(ellipsePosX, doigtX, 0.2);
    ellipsePosY = lerp(ellipsePosY, doigtY, 0.2);

 }

  push(); 

  // Définit la zone de découpe en ellipse (centrée sur la souris)
  beginClip();

  ellipse(doigtX, doigtY, 200, 200);

  endClip();
  
  // Dessine l'image (seule la partie dans l'ellipse sera visible)
  image(refletImage, 0, 0); 
  
  // Restaure le canvas normal pour la suite du dessin
  pop(); 

  // push();
  // fill (255,0,0);
  // rect(0,0,width,height);
  // pop();
    
  noFill();

  push(); 
  
  // Définit la zone de découpe en ellipse (centrée sur la souris)
  beginClip();

  ellipse(ellipsePosX, ellipsePosY, 200, 200);

  endClip();
  
  // Dessine l'image (seule la partie dans l'ellipse sera visible)
  image(refletImage, 0, 0); 
  
  // Restaure le canvas normal pour la suite du dessin
  pop(); 

dessinerMain();

function doigtPressed() {

    frequency = map(distanceMouseElipse, 0, width, 820, 60);
}

}