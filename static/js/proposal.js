console.log("Proposal.js Loaded!");

const proposalCard = document.getElementById("proposal-card");
const burstContainer = document.getElementById("heart-burst");

window.addEventListener("load",function(){

    setTimeout(function(){

        proposalCard.classList.add("show");

    },700);

    setTimeout(function(){

        typeTitle();

    },5000);

});
const proposalTitle =
document.getElementById("proposal-title");

const titleText =
"Will You Be Mine Forever? ❤️";

let titleIndex = 0;
function typeTitle(){

    if(titleIndex < titleText.length){

        proposalTitle.textContent +=
            titleText[titleIndex];

        titleIndex++;

        setTimeout(typeTitle,190);

    }
     else{

        proposalTitle.classList.add("finished");

    }

}

const starsContainer = document.getElementById("stars-container");

for(let i = 0; i < 120; i++){

    const star = document.createElement("div");

    star.classList.add("star");
    starsContainer.appendChild(star);

    star.style.left = Math.random()*100 + "%";
    star.style.top = Math.random()*100 + "%";

    star.style.animationDuration = (2 + Math.random()*3) + "s";

    star.style.animationDelay = (Math.random()*5) + "s";

}

const floatingHearts =
    document.getElementById("floating-hearts");

function createHeart(){

    const heart =
        document.createElement("div");

    heart.className="floating-heart";

    heart.textContent="❤";

    heart.style.left =
        Math.random()*100+"%";

    heart.style.animationDuration =
        6+Math.random()*5+"s";

    heart.style.fontSize =
        30+Math.random()*20+"px";

    floatingHearts.appendChild(heart);
    
    setTimeout(function(){

        heart.remove();

    },11000);
}
setInterval(createHeart,800);    

const noBtn = document.getElementById("no-btn");

const buttons = document.querySelector(".proposal-buttons");

noBtn.addEventListener("mouseenter",function(){

    const maxX = buttons.clientWidth - noBtn.offsetWidth;

    const maxY = buttons.clientHeight - noBtn.offsetHeight;

    const randomX = Math.random()*maxX;

    const randomY = Math.random()*maxY;

    noBtn.style.left = randomX+"px";

    noBtn.style.top = randomY+"px";

});
const sparkleContainer =
document.getElementById("moon-sparkles");

for(let i=0;i<12;i++){

    const sparkle = document.createElement("div");

    sparkle.className="sparkle";

    const angle = Math.random() * Math.PI * 2;

    const radius = 95 + Math.random() * 35;

    const center = 70;

    const x = center + Math.cos(angle) * radius;

    const y = center + Math.sin(angle) * radius;

    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";

    sparkle.style.animationDelay= Math.random()*2.5+"s";

    sparkleContainer.appendChild(sparkle);

}
const yesBtn = document.getElementById("yes-btn");
yesBtn.addEventListener("click",function(){

    yesBtn.classList.add("clicked");
    createHeartBurst();

});
function createHeartBurst(){

    const rect = yesBtn.getBoundingClientRect();

    const centerX = rect.left + rect.width/2;

    const centerY = rect.top + rect.height/2;

for(let i=0;i<40;i++){

        const heart = document.createElement("div");

        heart.className="burst-heart";

        heart.textContent="❤️";

        heart.style.left=centerX+"px";
        heart.style.top=centerY+"px";

        const angle=Math.random()*Math.PI*2;

        const distance=80+Math.random()*120;

        const x=Math.cos(angle)*distance;
        const y=Math.sin(angle)*distance;

        heart.style.setProperty("--x",x+"px");
        heart.style.setProperty("--y",y+"px");

        burstContainer.appendChild(heart);

        setTimeout(function(){

            heart.remove();

        },15000);

    }

}