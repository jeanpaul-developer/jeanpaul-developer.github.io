const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const data = {
     A: { word: "Apple", image: "img/apple.png", sound: new Audio("audio/a for apple.mp3") },

     B: { word: "Boy", image: "img/boy.png", sound: new Audio("audio/b for boy.mp3") },

     C: { word: "Cat", image: "img/cat.png", sound: new Audio("audio/c for cat.mp3") },

     D: { word: "Dog", image: "img/dog.png", sound: new Audio("audio/d for dog.mp3") },

     E: { word: "Elephant", image: "img/elephant.png", sound: new Audio("audio/e elephant.mp3") },

     F: { word: "Fish", image: "img/clown-fish.png", sound: new Audio("audio/f for fish.mp3") },

     G: { word: "Girl", image: "img/cancan.png", sound: new Audio  ("audio/g for girl.mp3") },

     H: { word: "Hut", image: "img/hut.png", sound: new Audio("audio/h for hut.mp3") },

     I: { word: "Ink", image: "img/ink-bottle.png", sound: new Audio("audio/i for ink.mp3") },

     J: { word: "Jug", image: "img/jug.png", sound: new Audio("audio/j for jug.mp3") },

     K: { word: "Kite", image: "img/kite.png", sound: new Audio("audio/k for kite.mp3") },

     L: { word: "Lion", image: "img/lion.png", sound: new Audio("audio/l for lion.mp3") },

     M: { word: "Monkey", image: "img/monkey.png", sound: new Audio("audio/m for monkey.mp3") },

     N: { word: "Nest", image: "img/animal.png", sound: new Audio("audio/n for nest.mp3") },

     O: { word: "Orange", image: "img/orange.png", sound: new Audio("audio/o for orange.mp3") },

     P: { word: "Pen", image: "img/office-material.png", sound: new Audio("audio/p for pen.mp3") },

     Q: { word: "Queen", image: "img/queen.png", sound: new Audio("audio/q for queen.mp3") },

     R: { word: "Rabbit", image: "img/bunny.png", sound: new Audio("audio/r for rabbit.mp3") },

     S: { word: "Sun", image: "img/contrast.png", sound: new Audio("audio/s for sun.mp3") },

     T: { word: "Tiger", image: "img/tiger.png", sound: new Audio("audio/t for tiger.mp3") },

     U: { word: "Umbrella", image: "img/weather.png", sound: new Audio("audio/u for umbrella.mp3") },

     V: { word: "Van", image: "img/delivery.png", sound: new Audio("audio/v for van.mp3") },

     W: { word: "Watch", image: "img/clock.png", sound: new Audio("audio/w for watch.mp3") },

     X: { word: "Xylophone", image: "img/xylophone.png", sound: new Audio("audio/x folr xylophone.mp3") },

     Y: { word: "Yacht", image: "img/yacht.png", sound: new Audio("audio/y for yach.mp3") },

     Z: { word: "Zebra", image: "img/zebra.png", sound: new Audio("audio/z for zebra.mp3") }
};

const colors = {
  A:"#FF6B6B", B:"#4D96FF", C:"#6BCB77", D:"#9D4EDD",
  E:"#FFD93D", F:"#FF8E3C", G:"#00C9A7", H:"#FF5DA2",
  I:"#845EC2", J:"#2C73D2", K:"#00B894", L:"#F9A826",
  M:"#FF9671", N:"#3EC1D3", O:"#F15BB5", P:"#00BBF9",
  Q:"#90DBF4", R:"#F94144", S:"#43AA8B", T:"#577590",
  U:"#F3722C", V:"#9B5DE5", W:"#FEE440", X:"#00F5D4",
  Y:"#FFAFCC", Z:"#B8F2E6"
};
const container = document.getElementById("lettersContainer");

alphabet.forEach(letter => {
  const div = document.createElement("div");

  div.classList.add("letter");
  div.textContent = letter;
  div.setAttribute("data-letter", letter);
  div.style.backgroundColor = colors[letter];

  container.appendChild(div);
});
const letters = document.querySelectorAll(".letter");

letters.forEach(letter => {
  letter.addEventListener("click", () => {

    const value = letter.getAttribute("data-letter");
    const item = data[value];

    letterDisplay.textContent = value;
    wordDisplay.textContent = value + " for " + item.word;

    imageDisplay.src = item.image;
    imageDisplay.style.display = "block";

    item.sound.currentTime = 0;
    item.sound.play();

    letter.classList.add("active");

    setTimeout(() => {
      letter.classList.remove("active");
    }, 300);
  });
});