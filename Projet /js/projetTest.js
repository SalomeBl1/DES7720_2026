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

  for (let pose of poses) {
    for (let point of pose.keypoints) {

      if (point.confidence > 0.2) {

        let x = width - point.x * width / cameraMain.width;
        let y = point.y * height / cameraMain.height;

        fill(255, 0, 255);
        noStroke();
        circle(x, y, 10);

      }
    }

    // Loop through the "poses" array to fetch each detected pose.
    for (let i = 0; i < poses.length; i++) {
      let pose = poses[i];
      // Iterate through the "connections" array to draw lines between keypoints.
      for (let j = 0; j < connections.length; j++) {
        let pointAIndex = connections[j][0];
        let pointBIndex = connections[j][1];
        let pointA = pose.keypoints[pointAIndex];
        let pointB = pose.keypoints[pointBIndex];
        // Only draw a line if both points have a 'confidence' greater than '0.1'.
        if (pointA.confidence > 0.1 && pointB.confidence > 0.1) {
          stroke(255, 0, 0);
          strokeWeight(2);
          // line(pointA.x, pointA.y, pointB.x, pointB.y);
          line(
            width - pointA.x * width / cameraMain.width,
            pointA.y * height / cameraMain.height,
            width - pointB.x * width / cameraMain.width,
            pointB.y * height / cameraMain.height);
        }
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



