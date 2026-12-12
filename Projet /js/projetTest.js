let desktop1;
let dossier;
let bravo;
let chat404;
let oops;


let dossierx = 570;
let dossiery = 70;

let bodyPose;
let poses = [];
let connections = [];
let pointsSmooth = [];



//________________

function preload() {
  desktop1 = loadImage("./assets/images/desktop1.png");
  chat404 = loadImage("./assets/images/chat404.png");
  dossier = loadImage("./assets/images/dossierMission.png");
  bravo = loadImage("./assets/images/bravo.gif");
  oops = loadImage("./assets/images/ooops.jpg");

  bodyPose = ml5.bodyPose();

}

//________________

function setup() {
  createCanvas(1556 / 1.5, 1011 / 1.5);

  demarrerMain();

  // connections = bodyPose.getSkeleton(); 


}

//________________

function draw() {

  // BACKGROUND
  image(desktop1, 0, 0, width, height);


  // BOUTON
  image(dossier, dossierx, dossiery, width / 4, height / 4);


  // SECTION SOURIS

  if (mouseX !== pmouseX || mouseY !== pmouseY) {
    image(chat404, 0, 0, width, height);

  }
  else {
    image(desktop1, 0, 0, width, height);
    image(dossier, dossierx, dossiery, width / 4, height / 4);
  }

  if (mouseIsPressed) {
    image(chat404, 0, 0, width, height);
  }

  if (mouseX !== pmouseX || mouseY !== pmouseY) {
    noCursor(); // Cache le curseur pendant le mouvement
  }


  // SECTION MAIN

  if (pince) {
    if (doigtX > dossierx && doigtX < dossierx + dossier.width && doigtY > dossiery && doigtY < dossiery + dossier.height) {
      image(oops, width / 2, height / 2);
    }
  }

  dessinerMain();


  // SECTION CORPS

  //points of poses

  for (let pose of poses) {
    // for (let point of pose.keypoints) {
    for (let i = 0; i < pose.keypoints.length; i++) {
  let point = pose.keypoints[i];

      if (point.confidence > 0.2) {

        let x = width - point.x * width / cameraMain.width;
        let y = point.y * height / cameraMain.height;

        if (!pointsSmooth[i]) {
  pointsSmooth[i] = { x: x, y: y };
}

x = lerp(pointsSmooth[i].x, x, 0.2);
y = lerp(pointsSmooth[i].y, y, 0.2);

pointsSmooth[i] = { x: x, y: y };

        fill(255, 0, 255);
        noStroke();
        circle(x, y, 10);

      }
    }


    // LIGNES DU SQUELETTE

for (let connexion of connections) {

  let pointA = pose.keypoints[connexion[0]];
  let pointB = pose.keypoints[connexion[1]];

  if (pointA.confidence > 0.2 &&
      pointB.confidence > 0.2 &&
      pointsSmooth[connexion[0]] &&
      pointsSmooth[connexion[1]]) {

    stroke(255, 0, 0);
    strokeWeight(2);

    line(
      pointsSmooth[connexion[0]].x,
      pointsSmooth[connexion[0]].y,
      pointsSmooth[connexion[1]].x,
      pointsSmooth[connexion[1]].y
    );
  }
}

  }

}

//_______________

function doigtPressed() {

}

function doigtReleased() {


}

function gotPoses(results) {
  poses = results;
  console.log(poses);
}



