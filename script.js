let yesFontSize = 1.2;

let paddingValue = 15;

const noMessages = [

    "No", 

    "Are you sure? 🥺", 

    "Think about it!", 

    "Please? ❤️", 

    "You're breaking my heart!", 

    "Just click YES!"

];

let messageIndex = 0;

window.onload = function() {

    for (let i = 0; i < 30; i++) {

        setTimeout(createHeart, i * 200); 

    }

    setInterval(createHeart, 700); 

};

function handleNo() {

    const yesBtn = document.getElementById('yesButton');

    const noBtn = document.getElementById('noButton');

    yesFontSize += 0.4; 

    paddingValue += 8;

    yesBtn.style.fontSize = yesFontSize + "rem";

    yesBtn.style.padding = `${paddingValue}px ${paddingValue * 2}px`;

    messageIndex = (messageIndex + 1) % noMessages.length;

    noBtn.innerText = noMessages[messageIndex];

}

function handleYes() {

    const container = document.getElementById('mainContainer');

    container.innerHTML = `
<h1 style="font-size: 3.5rem;">Yay! I Love You! ❤️🥺</h1>
<img src="https://media.tenor.com/5u9yF0S36m8AAAAj/love-joypixels.gif" width="300">

    `;

    // YES дарахад маш олон том эможиг хурдтай гаргах

    setInterval(createHeart, 100);

}

function createHeart() {

    const heart = document.createElement('div');

    heart.classList.add('heart');

    const heartTypes = ["🥺", "❤️", "💖", "✨", "❤️", "🥺"]; 

    heart.innerText = heartTypes[Math.floor(Math.random() * heartTypes.length)];

    heart.style.left = Math.random() * 100 + "vw";

    // --- ЭНД ӨӨРЧЛӨЛТ ОРСОН: Эможины хэмжээг томруулсан ---

    // Энэ нь 2rem-ээс 5rem хооронд (маш том) санамсаргүй хэмжээтэй гаргана

    heart.style.fontSize = (Math.random() * 3 + 2) + "rem"; 

    heart.style.animationDuration = (Math.random() * 3 + 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 6000);

}
 