let desktop1;
let dossier;
let bravo;
let chat404;
let oops;

let dossierx = 570;
let dossiery = 70;

let video
let bodyPose;
let poses = [];

//________________

function preload() {
  desktop1 = loadImage("./assets/images/desktop1.png");
  chat404 = loadImage("./assets/images/chat404.png");
  dossier = loadImage("./assets/images/dossierMission.png");
  bravo = loadImage("./assets/images/bravo.gif");
  oops = loadImage("./assets/images/ooops.jpg");

  bodyPose = ml5.bodyPose("move.net");
}

function mousePressed() {
  console.log("poses");
  }

function gotPoses(results) {
  poses = results;}

//________________

function setup() {
  createCanvas(1556 / 1.5, 1011 / 1.5);
  demarrerMain();

  video = createCapture(VIDEO, {flipped: true});
  video.hide();

  bodyPose.detectStart(video, gotPoses);
}

//________________

function draw() {

  // video
  image(video, 0, 0);

  // BACKGROUND
  image(desktop1, 0, 0, width, height);


  // BOUTON
  image(dossier, dossierx, dossiery, width / 4, height / 4);


  // SECTION SOURIS



  // if (mouseX !== pmouseX || mouseY !== pmouseY) {
  //   image(chat404, 0, 0, width, height);

  // }
  // else {
  //   image(desktop1, 0, 0, width, height);
  //   image(dossier, dossierx, dossiery, width / 4, height / 4);
  // }

  // if (mouseIsPressed) {
  //   image(chat404, 0, 0, width, height);
  // }

  // if (mouseX !== pmouseX || mouseY !== pmouseY) {
  //   noCursor(); // Cache le curseur pendant le mouvement
  // }


  // SECTION MAIN

  if (pince) {
    if (doigtX > dossierx && doigtX < dossierx + dossier.width && doigtY > dossiery && doigtY < dossiery + dossier.height) {
    image(oops, width / 2, height / 2);
  }
  }

  dessinerMain();

}

//_______________

function doigtPressed() {

}

function doigtReleased() {
 

}   