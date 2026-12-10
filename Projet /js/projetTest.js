
// let desktop;
let desktop1;
let dossier;
let bravo;
// let error404;
let chat404;

let distancePinceDossier;
let vitesse;

//________________

function preload() {
  desktop1 = loadImage("./assets/images/desktop1.png");
  // error404 = loadImage("./assets/images/error404.png");
  chat404 = loadImage("./assets/images/chat404.png");
  dossier = loadImage("./assets/images/dossierMission.png");
  bravo = loadImage("./assets/images/bravo.png");

}

//________________

function setup() {
  createCanvas(960, 540);

  demarrerMain();

}

//________________

function draw() {

  // BACKGROUND
  
    image(desktop1, 0, 0, width, height);
  

  // BOUTON

    image(dossier, 570, 70, width/4, height/4);


  // SECTION SOURIS

    if (mouseX !== pmouseX || mouseY !== pmouseY) {
      image(chat404, 0, 0, width, height);
    
    }      
    else {
    image(desktop1, 0, 0, width, height);
    image(dossier, 570, 75, width/4, height/4);
   }

    if (mouseIsPressed) {
        image(chat404, 0, 0, width, height);
   }

    if (mouseX !== pmouseX || mouseY !== pmouseY) {
      noCursor(); // Cache le curseur pendant le mouvement
    } 
   // else {
    //   cursor();   // Réaffiche le curseur à l'arrêt
    // }


//  // SECTION MAIN
    dessinerMain();


}


  // SECTION MAIN

//   if (pince && dist(doigtX, doigtY, 570, 70) < 50) {
//   image(bravo, 200, 300);
// }

//   distancePinceDossier = dist(doigtX, doigtY, ellipsePosX, ellipsePosY);
//   vitesse = map(distancePinceDossier, 0, width, 5, 0.001);

//   if (doigtX > ellipsePosX) {
//     ellipsePosX = ellipsePosX - vitesse;
//     }

//     else if (doigtX < ellipsePosX) {
//     ellipsePosX = ellipsePosX + vitesse;
//     }

//   if (doigtY > ellipsePosY) {
//     ellipsePosY = ellipsePosY - vitesse;
//     }

//     else if (doigtY < ellipsePosY) {
//     ellipsePosY = ellipsePosY + vitesse;
//     }

//   if (pince) {

//     ellipsePosX = lerp(ellipsePosX, doigtX, 0.2);
//     ellipsePosY = lerp(ellipsePosY, doigtY, 0.2);

//  }

//   push(); 

//   // Définit la zone de découpe en ellipse (centrée sur la souris)
//   beginClip();

//   ellipse(doigtX, doigtY, 200, 200);

//   endClip();
  
//   // Dessine l'image (seule la partie dans l'ellipse sera visible)
//   image(refletImage, 0, 0); 
  
//   // Restaure le canvas normal pour la suite du dessin
//   pop(); 

//   // push();
//   // fill (255,0,0);
//   // rect(0,0,width,height);
//   // pop();
    
//   noFill();

//   push(); 
  
//   // Définit la zone de découpe en ellipse (centrée sur la souris)
//   beginClip();

//   ellipse(ellipsePosX, ellipsePosY, 200, 200);

//   endClip();
  
//   // Dessine l'image (seule la partie dans l'ellipse sera visible)
//   image(refletImage, 0, 0); 
  
//   // Restaure le canvas normal pour la suite du dessin
//   pop(); 

// dessinerMain();

// function doigtPressed() {

//     frequency = map(distanceMouseElipse, 0, width, 820, 60);
// }