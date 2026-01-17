const wishes = [
"Thank you for everything you do for us",
"I wish you health and prosperity",
"You are a very special person to me",
"Thank you for your care and supporting",
"I wish you success and achievement of your goals",
"I love spending time with you",
"You are very wise and strong man",
"Don't give up!",
"You are a hero",
"I love you",
"Follow your dreams",
"I wish you a lot of money"
];

const button = document.getElementById('but');
const arrow = document.getElementById('arrow');
const click = document.getElementById('click');
let lastIndex = -1;
const sound = new Audio ("cute-character-wee-3-188163.mp3")
button.addEventListener ("click", () =>{
arrow.style.display = "none";
sound.currentTime=0;
sound.play();
let randomIndex;
do {
    randomIndex= Math.floor(Math.random() * wishes.length);}
while (randomIndex === lastIndex);
    lastIndex = randomIndex;
click.innerText = wishes [randomIndex];
launchBalloons();
});
function launchBalloons () {
    for (let i =0; i < 2; i++ )
{ const balloon = document.createElement("img");
    balloon.src = "balloon.png";
    balloon.className = "balloon";

    // слева или справа
    if (Math.random() < 0.5) {
      balloon.style.left = "10%";
    } else {
      balloon.style.left = "80%";
    }

    document.body.appendChild(balloon);

    setTimeout(() => {
      balloon.remove();
    }, 1500);
  }
}


