let font;
let number = 0;

function preload() {

}

function setup() {
createCanvas(640, 640);
setTimeout(showNumber, 1000);
setInterval(showNumber, 3000);

}

function draw() {
//textFont('Agrave Pro');
fill (250);
textSize(200);
textAlign(CENTER, CENTER)
//text(number, width/2, height/2);
  


}

function showNumber() {
number = number + 1;
  background(250,30,210);
  text(number, width/2, height/2);



  console.log("hi");

}

function mousePressed() {
}



    // MESSAGE ERREUR FUSHIA
    
    //textFont('Agrave Pro');
    // background(250,30,210);
    // fill (250);
    // textSize(100);
    // textAlign(CENTER, CENTER);
    // text('ERROR404', width/2, height/2);  