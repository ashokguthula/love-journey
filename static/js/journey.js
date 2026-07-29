console.log("JavaScript Loaded!");
console.log("Current Page:", window.location.pathname);
const starsContainer = document.getElementById("stars-container");
const starCount = 300 ;
for (let count = 0 ; count < starCount ; count++){

    const star = document.createElement("div");

    star.classList.add("star");

    starsContainer.appendChild(star);

    const randomX = Math.random()* window.innerWidth;
    const randomY = Math.random()* window.innerHeight;

    star.style.left = randomX + "px";
    star.style.top = randomY + "px";

    const randomSize = Math.random()* 2+1;

    star.style.width = randomSize +"px";
    star.style.height =  randomSize +"px";

    const randomOpacity = Math.random()*0.6 +0.2 ;
    star.style.opacity = randomOpacity;
    const randomDelay = Math.random()*0.8;


    star.style.animationDelay= randomDelay + "s";
}
const sparnkleCount= 12;

for(let sparkcount = 0 ; sparkcount < sparnkleCount ; sparkcount++){

    const sparkle = document.createElement("div");

    sparkle.classList.add("sparkle-star");
    starsContainer.appendChild(sparkle);

    const randomX = Math.random()* window.innerWidth;
    const randomY = Math.random()* window.innerHeight;

    sparkle.style.left = randomX + "px";
    sparkle.style.top = randomY +"px";

    sparkle.style.width = "4px";
    sparkle.style.height = "4px";

    const randomDelay = Math.random()*2;
    sparkle.style.animationDelay = randomDelay +"s";

}
const shootingstars = document.getElementById("shooting-stars");
const shootingstarCount = 4;
for( shooting = 0 ; shooting < shootingstarCount ; shooting++){
    const delay = shooting *5 ;

    setTimeout(function(){
        const shootingstar = document.createElement("div");

        shootingstar.classList.add("shootingstar");

        shootingstars.appendChild(shootingstar);

        const randomX = Math.random()* window.innerWidth;
        const randomY = Math.random()* window.innerHeight;

        shootingstar.style.left = randomX +"px";
        shootingstar.style.top = randomY + "px";
    },delay);   

} 
const memoryContainer = document.getElementById("memory-container");

const photo = document.createElement("img");
console.log(memoryContainer);
const photoCount = 8;

for(let i = 1; i <= photoCount; i++){

    const photoCount = 8;


    const photo = document.createElement("img");

    photo.src = `static/images/photos/photo${i}.png`;

    photo.classList.add("memory");

    memoryContainer.appendChild(photo);

    photo.style.animation =
        "memoryAppear 1.2s ease forwards, memoryFloat 8s ease-in-out infinite";
    
    const appearDelay = i * 0.8 + Math.random() * 0.4;

    photo.style.animationDelay =
        `${appearDelay}s, ${Math.random()*4}s`;

    const randomDuration = Math.random() * 4 + 6;
    photo.style.animationDuration = randomDuration + "s";

    const randomDelay = Math.random() * 4;
    photo.style.animationDelay = randomDelay + "s";

    const randomWidth = 100 + Math.random() * 70;

    photo.style.width = randomWidth + "px";

    const randomX = Math.random() * 75 + 5;
    const randomY = Math.random() * 65 + 10;

    photo.style.left = randomX + "%";
    photo.style.top = randomY + "%";

    const randomRotate = Math.random() * 20 - 10;

    photo.style.setProperty(
    "--rotation",
    `${randomRotate}deg`
    );
    photo.style.rotate =
        (Math.random()*12-6) + "deg";

    photo.style.animationDelay =
        Math.random()*5 + "s";
}

setTimeout(function(){

    document
    .getElementById("letter-container")
    .classList.add("show-letter");

}, photoCount * 800 + 1500);

photo.style.left = "20%";
photo.style.top = "40%";

const quoteText = document.getElementById("quote-text");

const quotes = [

    "ప్రతిరోజు నిన్ను కలవలేకపోవచ్చు బంగారం కానీ..",
    "ప్రతిక్షణం నిన్ను తలుచుకుంటూనే ఉంటాను.",
    "ప్రతి నిమిషం నీతో మాట్లాడలేకపోవచ్చు కానీ..",
    "నీతో మాట్లాడే నిమిషం కోసం ప్రతిక్షణం ఎదురుచూస్తూనే ఉంటాను నాన్న❤️."

];

let currentQuote = 0;

function showQuote(){

    quoteText.style.opacity = "0";

    setTimeout(function(){

        quoteText.textContent = quotes[currentQuote];

        quoteText.style.opacity = "1";

        currentQuote++;

        if(currentQuote >= quotes.length){

            currentQuote = 0;

        }

    },500);

}

showQuote();

setInterval(showQuote,5000);

quoteText.textContent = quotes[0];

quoteText.style.opacity = "1";

const envelope = document.getElementById("envelope");

envelope.addEventListener("click",function(){

    envelope.classList.add("envelope-open");

    setTimeout(function(){

        writeLetter();

    },1200);
});

const letter =

    `ప్రియమైన శ్రీమతి💞,

    ఒక్కటి గుర్తుపెట్టుకో నేను నీతో మాట్లాడకపోయినా, నువ్వు నాతో మాట్లాడకపోయినానేను నిన్ను మర్చిపోతాను అనుకోవడం నీపొరపాటే...! నేను నిన్ను మర్చిపోవడంఈ జన్మలో జరగదు....!!ఎందుకంటే... ఎందుకంటే...నువ్వు పరిచయం అయ్యింది నా మనసుకికాదు, నా ప్రాణానికి... మనసు మారుతుందేమోకానీ... ప్రాణం ఎప్పటికీ మారదు...!!నా ప్రాణం ఉన్నా... పోయినా... నీ మీదప్రేమ ఎప్పటికీ పోదు బంగారం...!!`;

const letterText = document.getElementById("letter-text");
const continueBtn =document.getElementById("continue-btn");
console.log("Continue Button:", continueBtn);
let index = 0;

function writeLetter(){

    if(index < letter.length){

        letterText.textContent += letter[index];

        index++;

        setTimeout(writeLetter,40);

    }
    else{
        letterText.classList.add("finished");
        setTimeout(function(){
            continueBtn.classList.add("show");
        

        },800);
    }
}
envelope.addEventListener("click",function(){

    envelope.classList.add("envelope-open");

    letterText.textContent = "";

    letterText.classList.remove("finished");

    index = 0;
    setTimeout(function(){

        writeLetter();

    },1200);
    
});
const transition =
    document.getElementById("page-transition");

continueBtn.addEventListener("click",function(){

    transition.classList.add("show");

    setTimeout(function(){

        window.location.href="/proposal";

    },1500);

});


