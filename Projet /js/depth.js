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

