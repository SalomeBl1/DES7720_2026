
// let modele;
// let flou = 20;

// // CHARGER LE MODÈLE

// function chargerDepth() {
//   modele = ml5.depthEstimation();
// }

// // DÉMARRER LA DÉTECTION

// function demarrerDepth(video) {
//   modele.estimateStart(video, ajusterFlou);
// }

// // MESURER LA PROFONDEUR

// function ajusterFlou(resultat) {

//   let profondeur = resultat.getDepthAt(160, 120);

//   if (profondeur > 0) {
//     flou = map(profondeur, 0.5, 0.67, 20, 0, true);
//   }
// }


// // APPLIQUER LE FLOU

// function dessinerDepth() {

//   if (flou > 0) {
//     filter(BLUR, flou);
//   }
// }



let modele; //depthEstimation
let flou = 20; //map à la profondeur

function chargerDepth() {
  modele = ml5.depthEstimation();
}

function setup() {
  createCanvas(512, 512);

  // Activer la caméra sans afficher la vidéo.
  let video = createCapture(VIDEO);
  video.size(320, 240);
  video.hide();

  // Mesurer la profondeur en continu.
  modele.estimateStart(video, ajusterFlou);
}



function draw() {
  // Afficher la photo.
  image(photo, 0, 0, width, height);

  // Appliquer le flou si nécessaire.
  if (flou > 0) {
    filter(BLUR, flou);
  }
}
