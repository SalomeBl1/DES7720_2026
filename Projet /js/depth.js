let photo;
let modele; //depthEstimation
let flou = 20; //map à la profondeur

function preload() {
  // Charger la photo et le modèle de profondeur.
  photo = loadImage("https://cdn.jsdelivr.net/gh/scikit-image/scikit-image@v0.19.3/skimage/data/camera.png");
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
  // Afficher la photo.
  image(photo, 0, 0, width, height);

  // Appliquer le flou si nécessaire.
  if (flou > 0) {
    filter(BLUR, flou);
  }
}
