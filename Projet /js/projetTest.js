let desktop1;
let dossier;
let bravo;
let souris;

let dossierx = 570;
let dossiery = 350;

let bodyPose;
let poses = [];
let connections = [];
let pointsSmooth = [];

let state = "debut";
let mouseHasMoved = false;

let timer = 3;
let piedX = 0;
let piedY = 0;
let genouX = 0;
let genouY = 0;

let modele; //depthEstimation
let flou = 20; //map à la profondeur


//________________

function preload() {
  desktop1 = loadImage("./assets/images/desktop1.png");
  souris = loadImage("./assets/images/souris4.png");
  dossier = loadImage("./assets/images/dossierMission.png");
  bravo = loadImage("./assets/images/bravo.gif");
  oops = loadImage("./assets/images/ooops.jpg");

  bodyPose = ml5.bodyPose();
  modele = ml5.depthEstimation();


}

//________________

function setup() {
  createCanvas(1556 / 1.5, 1011 / 1.5);

  demarrerMain();

  // Activer la caméra sans afficher la vidéo.
  let video = createCapture(VIDEO);
  video.size(320, 240);
  video.hide();

  // Mesurer la profondeur en continu.
  modele.estimateStart(video, ajusterFlou);

  // connections = bodyPose.getSkeleton(); 


}

function ajusterFlou(resultat) {
  // Lire la profondeur au centre de la vidéo.
  let profondeur = resultat.getDepthAt(160, 120);

  // Si la profondeur vaut 0, garder le dernier flou.
  if (profondeur > 0) {
    // Plus on recule, moins la photo est floue.
    flou = map(profondeur, 0.5, 0.67, 20, 0, true);
  }
}

function draw() {

  if (state === "debut") {
    debut();

  } else if (state === "fin") {
    fin();
  }

}

//________________


function debut() {
  // BACKGROUND
  image(desktop1, 0, 0, width, height);

  // BOUTON
  image(dossier, dossierx, dossiery, width / 4, height / 4);


  // FLOU
    // Appliquer le flou si nécessaire.
  if (flou > 0) {
    filter(BLUR, flou);
  }

  if (flou === 0) {
  state = "fin";
  }

  // SECTION SOURIS

  if (mouseX !== pmouseX || mouseY !== pmouseY) {
    timer = 3;
  } else {
    timer = timer - 0.1;
  }

  if (timer > 0){
    image(souris, 300,180, 964 / 2,800/2);
    console.log(timer)
  }

  // SECTION MAIN

  // if (pince) {
  //   if (doigtX > dossierx && doigtX < dossierx + dossier.width && doigtY > dossiery && doigtY < dossiery + dossier.height) {
  //     image(oops, width / 2, height / 2);
  //   }
  // }

  // dessinerMain();

  //SECTION CORPS : une fois que utilisateur est à la distance ou il peut voir pendant 2 secondes, son squelette apparait.

}
//________________________________________

function mouseMoved() {
    timer = 3;
  }

  function mousePressed() {
    // image(souris, 0, 0, width, height);
  }

//________________________________________

function fin() {

  // BACKGROUND
  image(desktop1, 0, 0, width, height);


  // BOUTON
  image(dossier, dossierx, dossiery, width / 4, height / 4);

    // INDICATION
    fill(255, 0, 0); 
    noStroke(); 
    textSize(38); 
    text("UTILISE TON GENOU OU TON PIED DROIT", 140, 100); 

  // SECTION SOURIS

  if (mouseX !== pmouseX || mouseY !== pmouseY) {
    image(souris, 300,180, 964 / 2,800/2);

  }
  else {
    image(desktop1, 0, 0, width, height);
    image(dossier, dossierx, dossiery, width / 4, height / 4);
    fill(255, 0, 0); 
    noStroke(); 
    textSize(38); 
    text("UTILISE TON GENOU OU TON PIED DROIT", 140, 100); 
  }

  if (mouseIsPressed) {
    image(souris, 0, 0, width, height);
  }

  if (mouseX !== pmouseX || mouseY !== pmouseY) {
    noCursor(); // Cache le curseur pendant le mouvement
  }


  // SECTION CORPS

  //points of poses -- dessiner les points du squelette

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

        // fill(255, 0, 255);
        // noStroke();
        // circle(x, y, 10);

      }
    }

    if (pointsSmooth[0] && pose.keypoints[0].confidence > 0.2) {

  noStroke();
  fill(0, 0, 0);

  circle(
    pointsSmooth[0].x,
    pointsSmooth[0].y,
    120
  );
}


    // dessiner LIGNES DU SQUELETTE

    for (let connexion of connections) {

       if (connexion[0] < 5 || connexion[1] < 5) {
    continue;
  }

      let pointA = pose.keypoints[connexion[0]];
      let pointB = pose.keypoints[connexion[1]];

      if (pointA.confidence > 0.2 &&
        pointB.confidence > 0.2 &&
        pointsSmooth[connexion[0]] &&
        pointsSmooth[connexion[1]]) {

        stroke(0, 0, 0);
        strokeWeight(35);
        strokeCap(ROUND);

        line(
          pointsSmooth[connexion[0]].x,
          pointsSmooth[connexion[0]].y,
          pointsSmooth[connexion[1]].x,
          pointsSmooth[connexion[1]].y
        );
      }
    }
      //PIED DROIT
    if (pointsSmooth[16]) {
      piedX = pointsSmooth[16].x;
      piedY = pointsSmooth[16].y;
    }
      //GENOU DROIT
    if (pointsSmooth[14]) {
      genouX = pointsSmooth[14].x;
      genouY = pointsSmooth[14].y;
    }


  // INTERACTION CORPS - pied ou genou qui touche zone déclenche image

    if (poses.length > 0 && poses[0].keypoints[16].confidence > 0.2) {

      if (piedX > dossierx &&
        piedX < dossierx + width / 4 &&
        piedY > dossiery &&
        piedY < dossiery + height / 4) {

        image(bravo, width / 2, height / 2);

      }
    }

    if (poses.length > 0 && poses[0].keypoints[14].confidence > 0.2) {

      if (genouX > dossierx &&
        genouX < dossierx + width / 4 &&
        genouY > dossiery &&
        genouY < dossiery + height / 4) {

        image(bravo, width / 2, height / 2);

      }
    }
  }


}

//_______________



// function doigtPressed() {

//   if (state === "debut") {

    

//     if (doigtX > dossierx &&
//       doigtX < dossierx + width / 4 &&
//       doigtY > dossiery &&
//       doigtY < dossiery + height / 4) {

//       // setTimeout(function () {
//         state = "fin";
//       // }, 5000);

//     }
//     } else if (state === "fin") {

//     // setTimeout(function () {
//       state = "debut";
//     // }, 10000);

//   }

// }

function doigtReleased() {


}

function gotPoses(results) {
  poses = results;
  // console.log(poses);
}

// ------- chat gpt

// let desktop1;
// let dossier;
// let bravo;
// let souris;
// let oops;
// let chat404;

// let dossierx = 570;
// let dossiery = 350;

// let state = "debut";
// let timer = 3;

// // ______________________________
// // PRELOAD

// function preload() {

//   desktop1 = loadImage("./assets/images/desktop1.png");
//   souris = loadImage("./assets/images/souris4.png");
//   dossier = loadImage("./assets/images/dossierMission.png");
//   bravo = loadImage("./assets/images/bravo.gif");
//   oops = loadImage("./assets/images/ooops.jpg");
//   chat404 = loadImage("./assets/images/chat404.png");

//   // CORPS
//   chargerCorps();

//   // DEPTH
//   chargerDepth();
// }

// // ______________________________
// // SETUP

// function setup() {

//   createCanvas(1556 / 1.5, 1011 / 1.5);

//   // MAIN
//   demarrerMain();

//   // CORPS
//   demarrerCorps();

//   // DEPTH
//   let video = createCapture(VIDEO);
//   video.size(320, 240);
//   video.hide();

//   demarrerDepth(video);
// }

// // ______________________________
// // DRAW

// function draw() {

//   if (state === "debut") {
//     debut();

//   } else if (state === "fin") {
//     fin();
//   }
// }

// // ______________________________
// // DEBUT

// function debut() {

//   // BACKGROUND
//   image(desktop1, 0, 0, width, height);

//   // BOUTON
//   image(dossier, dossierx, dossiery, width / 4, height / 4);

//   // DEPTH
//   dessinerDepth();

//   // SOURIS
//   if (mouseX !== pmouseX || mouseY !== pmouseY) {
//     timer = 3;
//     noCursor();
//   } else {
//     timer = timer - 0.1;
//     noCursor();
//   }

//   if (timer > 0) {
//     image(souris, 300, 180, 964 / 2, 800 / 2);
//     noCursor();
//   }

//   // if (fou === 1) {
//   //   dessinerCorps();
//   //   }

//   // MAIN
//   // dessinerMain();
// }

// // ______________________________
// // FIN

// function fin() {

//   // BACKGROUND
//   image(desktop1, 0, 0, width, height);

//   // BOUTON
//   image(dossier, dossierx, dossiery, width / 4, height / 4);

//   // SOURIS
//   if (mouseX !== pmouseX || mouseY !== pmouseY) {
//     image(souris, 0, 0, width, height);
//     noCursor();
//   }

//   if (mouseIsPressed) {
//     image(chat404, 0, 0, width, height);
//   }

//   // CORPS
//   dessinerCorps();
//   interactionCorps();
// }

// // ______________________________
// // INTERACTION SOURIS

// function mouseMoved() {
//   timer = 3;
// }

// // ______________________________
// // INTERACTION MAIN

// function doigtPressed() {

//   if (state === "debut") {

//     if (
//       doigtX > dossierx &&
//       doigtX < dossierx + width / 4 &&
//       doigtY > dossiery &&
//       doigtY < dossiery + height / 4
//     ) {

//       setTimeout(function () {
//         state = "fin";
//       }, 5000);
//     }

//   } else if (state === "fin") {

//     setTimeout(function () {
//       state = "debut";
//     }, 10000);
//   }
// }

// function doigtReleased() {

// }
