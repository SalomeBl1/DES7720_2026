
// let bodyPose;
// let poses = [];
// let connections = [];
// let pointsSmooth = [];

// let piedX = 0;
// let piedY = 0;
// let genouX = 0;
// let genouY = 0;

// // ______________________________
// // CHARGER LE MODÈLE

// function chargerCorps() {
//   bodyPose = ml5.bodyPose();
// }

// // ______________________________
// // DÉMARRER LA DÉTECTION

// function demarrerCorps() {
//   bodyPose.detectStart(cameraMain, gotPoses);
//   connections = bodyPose.getSkeleton();
// }

// function gotPoses(results) {
//   poses = results;
// }

// // ______________________________
// // DESSINER LE SQUELETTE

// function dessinerCorps() {

//   for (let pose of poses) {

//     // POINTS DU SQUELETTE

//     for (let i = 0; i < pose.keypoints.length; i++) {

//       let point = pose.keypoints[i];

//       if (point.confidence > 0.2) {

//         let x = width - point.x * width / cameraMain.width;
//         let y = point.y * height / cameraMain.height;

//         if (!pointsSmooth[i]) {
//           pointsSmooth[i] = { x: x, y: y };
//         }

//         x = lerp(pointsSmooth[i].x, x, 0.2);
//         y = lerp(pointsSmooth[i].y, y, 0.2);

//         pointsSmooth[i] = { x: x, y: y };

//         fill(255, 0, 255);
//         noStroke();
//         circle(x, y, 10);
//       }
//     }

//     // LIGNES DU SQUELETTE

//     for (let connexion of connections) {

//       let pointA = pose.keypoints[connexion[0]];
//       let pointB = pose.keypoints[connexion[1]];

//       if (
//         pointA.confidence > 0.2 &&
//         pointB.confidence > 0.2 &&
//         pointsSmooth[connexion[0]] &&
//         pointsSmooth[connexion[1]]
//       ) {

//         stroke(255, 0, 0);
//         strokeWeight(2);

//         line(
//           pointsSmooth[connexion[0]].x,
//           pointsSmooth[connexion[0]].y,
//           pointsSmooth[connexion[1]].x,
//           pointsSmooth[connexion[1]].y
//         );
//       }
//     }

//     // PIED DROIT

//     if (pointsSmooth[16]) {
//       piedX = pointsSmooth[16].x;
//       piedY = pointsSmooth[16].y;
//     }

//     // GENOU DROIT

//     if (pointsSmooth[14]) {
//       genouX = pointsSmooth[14].x;
//       genouY = pointsSmooth[14].y;
//     }
//   }
// }

// // ______________________________
// // INTERACTION CORPS

// function interactionCorps() {

//   if (poses.length > 0) {

//     // INTERACTION PIED DROIT

//     if (poses[0].keypoints[16].confidence > 0.2) {

//       if (
//         piedX > dossierx &&
//         piedX < dossierx + width / 4 &&
//         piedY > dossiery &&
//         piedY < dossiery + height / 4
//       ) {

//         image(bravo, width / 2, height / 2);
//       }
//     }

//     // INTERACTION GENOU DROIT

//     if (poses[0].keypoints[14].confidence > 0.2) {

//       if (
//         genouX > dossierx &&
//         genouX < dossierx + width / 4 &&
//         genouY > dossiery &&
//         genouY < dossiery + height / 4
//       ) {

//         image(bravo, width / 2, height / 2);
//       }
//     }
//   }
// }



let bodyPose;
let poses = [];
let connections = [];
let pointsSmooth = [];

let piedX = 0;
let piedY = 0;
let genouX = 0;
let genouY = 0;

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

        fill(255, 0, 255);
        noStroke();
        circle(x, y, 10);

      }
    }


    // dessiner LIGNES DU SQUELETTE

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

