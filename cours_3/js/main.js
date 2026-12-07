let font;
let points;
let number = 0;
let ellipseSize;

// function setup() {
// createCanvas(640, 640);
// setTimeout(showNumber, 1000);
// setInterval(showNumber, 3000);

// }


async function setup() {
  createCanvas(640, 640);

  // font = await loadFont("./assets/fonts/cours_3/assets/fonts/BitcountGridDouble-VariableFont_CRSV,ELSH,ELXP,slnt,wght.ttf");
  //  font = await loadFont("./assets/fonts/cours_3/assets/fonts/Habitus-Regular.otf");
  font = await loadFont("./assets/fonts/JacquardaBastarda9-Regular.ttf");


  textSize(100);
  textFont("Jacquarda Bastarda 9");
  // textFont("Habitus-Regular");

  textAlign(CENTER, CENTER);
  fill(0);

  points = font.textToPoints("error 404", width/2, height/2,{sampleFactor: 0.2});
  // console.log(points);
}


function draw() {
   background(150, 120, 130);

  for (let p of points) {
    // console.log(p);
    noStroke(); 
    let d = dist(mouseX, mouseY, p.x, p.y);
    ellipseSize = map(d, 0, 100, 10, 1,true);
    ellipse(p.x, p.y, ellipseSize);
  }

}



// pour chiffres : 

// function showNumber() {
// number = number + 1;
//   background(250,30,210);
//   text(number, width/2, height/2);



//   console.log("hi");

// }

// function mousePressed() {
// }

// __________________

    // MESSAGE ERREUR FUSHIA
    
    //textFont('Agrave Pro');
    // background(250,30,210);
    // fill (250);
    // textSize(100);
    // textAlign(CENTER, CENTER);
    // text('ERROR404', width/2, height/2);  