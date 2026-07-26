console.log("Proposal.js Loaded!");
const proposalCard = document.getElementById("proposal-card");
const burstContainer = document.getElementById("heart-burst");
const screenGlow = document.getElementById("screen-glow");
const fireworksContainer = document.getElementById("fireworks-container");
const memoryImages = [

    "photo1.png",
    "photo2.png",
    "photo3.png",
    "photo4.png",
    "photo5.png",
    "photo6.png"
];
const heartGrid = [];
window.addEventListener("load",function(){

    setTimeout(function(){

        proposalCard.classList.add("show");

    },700);

    setTimeout(function(){

        typeTitle();

    },900);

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
    screenGlow.classList.add("show");

    setTimeout(function(){

        createFirework(
            window.innerWidth*0.25,
            window.innerHeight*0.35
        );

    },300);
    setTimeout(function(){

        createFirework(
            window.innerWidth*0.5,
            window.innerHeight*0.15
        );

    },400);
    setTimeout(function(){

        createFirework(
            window.innerWidth*0.05,
            window.innerHeight*0.75
        );

    },700);
    setTimeout(function(){

        createFirework(
            window.innerWidth*0.85,
            window.innerHeight*0.65
        );

    },900);
    setTimeout(function(){

        createFirework(
            window.innerWidth*0.35,
            window.innerHeight*0.55
        );

    },900);
    setTimeout(function(){

        createFirework(
            window.innerWidth*0.25,
            window.innerHeight*0.35
        );

    },900);
    setTimeout(function(){

        createFirework(
            window.innerWidth*0.45,
            window.innerHeight*0.10
        );

    },1200);

    setTimeout(function(){

        createFirework(
            window.innerWidth*0.75,
            window.innerHeight*0.25
        );

    },1500);

    setTimeout(function(){

        createFirework(
            window.innerWidth*0.5,
            window.innerHeight*0.2
        );

    },2100);
    setTimeout(function(){
        proposalCard.classList.add("exit");
        },2600);
    
    setTimeout(function(){
        generateHeartGrid();
        /*heartGrid.forEach(cell=>{

            const dot =
            document.createElement("div");

            dot.style.position="absolute";

            dot.style.width="6px";
            dot.style.height="6px";

            dot.style.borderRadius="50%";

            dot.style.background="red";

            dot.style.left=cell.x+"px";
            dot.style.top=cell.y+"px";
            dot.style.zIndex = "100";

            document.body.appendChild(dot);

        });*/

        createMemories();

        setTimeout(function(){

            buildMemoryHeart();

            setTimeout(function(){

                memories.forEach(memory => {

                    memory.element.style.opacity = "1";

                });

            }, 300);

        }, 100);
    

    },4000);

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

        },1500);

    }

}
function createFirework(x,y){
    for(let i = 0 ; i<40 ; i++){
        const particle = document.createElement("div");

        particle.className = "firework";

        particle.style.left = x +"px";
        particle.style.top = y +"px";

        const angle = (360/24)*i;

        particle.style.setProperty(
            "--angle",
            angle+"deg"
        );

        particle.style.setProperty(
            "--distance",
            (90+Math.random()*40)+"px"
        );

        const colors=[

            "#FFD700",
            "#FF66CC",
            "#66CCFF",
            "#FFFFFF",
            "#FF8A65"

            ];

        const fireworkColor = colors[Math.floor(Math.random()*colors.length)];

        particle.style.color = fireworkColor;
        particle.style.background = fireworkColor;

        fireworksContainer.appendChild(particle);
        setTimeout(function(){
            particle.remove();
        },2000);
    }
}

function generateHeartGrid(){

    heartGrid.length = 0;

    const photoWidth = 48;
    const photoHeight = 58;

    const spacingX = photoWidth;
    const spacingY = photoHeight;

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight * 0.58;

    // Two upper lobes
    const lobes = [
        { row: 0, col: -5 },
        { row: 0, col: -4 },
        { row: 0, col: -3 },
        { row: 0, col: -2 },

        { row: 0, col: 2 },
        { row: 0, col: 3 },
        { row: 0, col: 4 },
        { row: 0, col: 5 },

        { row: 1, col: -6 },
        { row: 1, col: -5 },
        { row: 1, col: -4 },
        { row: 1, col: -3 },
        { row: 1, col: -2 },

        { row: 1, col: 2 },
        { row: 1, col: 3 },
        { row: 1, col: 4 },
        { row: 1, col: 5 },
        { row: 1, col: 6 }
    ];

    lobes.forEach(cell => {

        heartGrid.push({
            x: centerX + cell.col * spacingX,
            y: centerY + cell.row * spacingY
        });

    });

    // Main body
    const bodyRows = [
        15,
        15,
        13,
        11,
        9,
        7,
        5,
        3,
        1
    ];

    bodyRows.forEach((count, rowIndex) => {

        const row = rowIndex + 2;

        const start = -(count - 1) / 2;

        for(let i = 0; i < count; i++){

            const col = start + i;

            heartGrid.push({
                x: centerX + col * spacingX,
                y: centerY + row * spacingY
            });

        }

    });

    console.log("Heart Cells:", heartGrid.length);

}

function buildMemoryHeart(){

    memories.forEach((memory, index) => {

        const point = heartGrid[index];

        if(!point) return;

        memory.element.style.left =
            point.x + "px";

        memory.element.style.top =
            point.y + "px";

    });

}
const memoryContainer = document.getElementById("memory-container");

const memories = [];


function createMemories(){

    // Remove old photos if this function runs again
    memoryContainer.innerHTML = "";

    memories.length = 0;

    heartGrid.forEach((point, index) => {

        const photo = document.createElement("img");

        // Cycle through our 6 photos
        const src = memoryImages[index % memoryImages.length];

        photo.src = `/static/images/photos/${src}`;

        photo.className = "proposal-memory";

        // Start from the center
        photo.style.left = (window.innerWidth / 2) + "px";

        photo.style.top =(window.innerHeight * 0.58) + "px";

        // No random rotation for now
        photo.style.transform = "rotate(0deg)";

        memoryContainer.appendChild(photo);

        memories.push({

            element: photo,

            target: point

        });

    });

    console.log(
        "Memory tiles created:",
        memories.length
    );
}