console.log("Proposal.js Loaded!");
const proposalCard = document.getElementById("proposal-card");
const burstContainer = document.getElementById("heart-burst");
const screenGlow = document.getElementById("screen-glow");
const fireworksContainer = document.getElementById("fireworks-container");
const memoryImages = [

    "Photo1.png",
    "Photo2.png",
    "Photo3.png",
    "Photo4.png",
    "Photo5.png",
    "Photo6.png",
    "Photo7.png",
    "Photo8.png",
    "Photo9.png",
    "Photo10.png",
    "Photo11.png",
    "Photo12.png",
    "Photo13.png",
    "Photo14.png",
    "Photo15.png",
    "Photo16.png",
    "Photo17.png",
    "Photo18.png",
    "Photo19.png",
    "Photo20.png",
    "Photo21.png",
    "Photo22.png",
    "Photo23.png",
    "Photo24.png",
    "Photo25.png",
    "Photo26.png",
    "Photo27.png",
    "Photo28.png",
    "Photo29.png",
    "Photo30.png",
    "Photo31.png",
    "Photo32.png",
    "Photo33.png",
    "Photo34.png",
    "Photo35.png",
    "Photo36.png",
    "Photo37.png",
    "Photo38.png",
    "Photo39.png",
    "Photo40.png",
    "Photo41.png"
];
const heartGrid = [];
const loveLetterContainer =
    document.getElementById("love-letter-container");

const loveLetter =
    document.getElementById("love-letter");


/* =========================================
   SHOW SMALL LETTER
   ========================================= */

function showLoveLetter() {

    loveLetterContainer.style.opacity = "1";

    loveLetterContainer.style.pointerEvents = "auto";

}


/* =========================================
   CLICK LETTER
   ========================================= */

loveLetter.addEventListener("click", function () {

    /* Stage 1:
       Fly from top-left → center
    */

    if (!loveLetterContainer.classList.contains("center")) {

        loveLetterContainer.classList.add("center");

        return;

    }


    /* Stage 2:
       Open envelope + expand paper
    */

    if (!loveLetterContainer.classList.contains("opened")) {

        loveLetterContainer.classList.add("open");

        loveLetter.classList.add("opened");

        loveLetterContainer.classList.add("expanded");
        setTimeout(function(){
            typeLetter();
        }, 1500);

    }

});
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
    setTimeout(function(){

        loveLetterContainer.style.opacity = "1";
        loveLetterContainer.style.pointerEvents = "auto";

    }, 7000);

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

    const photoWidth = 25;
    const photoHeight = 30;
    
    const spacingX = photoWidth;
    const spacingY = photoHeight;

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight * 0.40;

    /*
        Each row describes the columns occupied.

        The empty middle in the first two rows
        creates the heart indentation.
    */

    const rows = [

        // top lobes
        [-6,-5,-4,3,4,5],

        [-7,-6,-5,-4,-3,2,3,4,5,6],

        // connect the lobes
        [-8,-7,-6,-5,-4,-3,-2,1,2,3,4,5,6,7],

        [-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7],

        [-7.5,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,6.5],

        [-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6],

        [-6,-5,-4,-3,-2,-1,0,1,2,3,4,5],

        [-5,-4,-3,-2,-1,0,1,2,3,4],

        [-4,-3,-2,-1,0,1,2,3],

        [-3,-2,-1,0,1,2],

        [-2,-1,0,1,1.5],

        [-1,0,1],
        [0]

    ];

    rows.forEach((columns, rowIndex) => {

        columns.forEach(col => {

            heartGrid.push({

                x: centerX + col * spacingX,

                y: centerY + rowIndex * spacingY

            });

        });

    });

    console.log("Heart Cells:", heartGrid.length);

}

function buildMemoryHeart(){

    memories.forEach((memory, index) => {

        const point = heartGrid[index];

        if(!point) return;

        memory.element.style.left = point.x + "px";

        memory.element.style.top = point.y + "px";

        memory.element.style.transform = "translate(-50%, -50%) scale(1)";

        memory.element.style.opacity = "1";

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
        const rotation = Math.random() * 20 - 10;

        photo.style.setProperty(
            "--rotation",
            rotation + "deg"
            );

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
window.addEventListener("resize", function(){

    if(heartGrid.length === 0) return;

    generateHeartGrid();

    buildMemoryHeart();

});
const letterText = document.getElementById("letter-text");

const message = 
`బుజ్జి నాకు ప్రేమగా మాట్లాడటం రాదు, కానీ పిచ్చిగా ప్రేమించడం వచ్చు. నేను ప్రేమించిన వారు ఎప్పుడు సంతోషంగా ఉండాలి అనుకుంటాను. అందుకే ప్రేమగా ప్రాణంగా చూసుకుంటాను.నేను మాట్లాడే మాటల్లో ప్రేమ కనబడక పోవచ్చు, కానీ నా మనస్సులో చచ్చిపోయే అంత ప్రేమ ఉంటుంది. నువ్వు నాకు ఎంత దూరంగా ఉన్న ఎప్పుడు నా గుండెల్లోనే ఉంటావు. జీవితంలో సంతోషంగా ఉండాలి అంటే ఆస్తులే అవసరం లేదు. మనమే ఆస్తిగా భావించే ప్రేమించిన మనిషి తోడుంటే చాలు. ఈ ప్రపంచంలో విలువైనదంటూ ఏది లేదు.. నీ నుండి నేను పొందే ప్రేమ తప్ప.నా మనసుకి మాటలొస్తే.... అది పలికే తొలి మాట... నువ్వంటే నాకిష్టమని.నువ్వు ఎదురు చూసే చూపు నా కోసమే అయితే నువ్వు గడిపే ప్రతి ఒక్క క్షణం నా కోసమే అయితే... నువ్వు ఆలోచించే ప్రతి ఆలోచన నా కోసమే అయితే... నా జీవితం నీకే అంకితం న్నాన. ❤️`;

let letterIndex = 0;

function typeLetter(){

    if(!letterText) {
        console.error("letter-text element not found!");
        return;
    }

    if(letterIndex < message.length){

        letterText.textContent += message[letterIndex];

        letterIndex++;

        setTimeout(typeLetter, 45);

    }
    else {

    const signature =
        document.getElementById("letter-signature");

    signature.style.opacity = "1";

    signature.style.transform =
        "translateY(0)";


        setTimeout(function(){

            const finalLine =
                document.getElementById("letter-final");

            finalLine.style.opacity = "1";

            finalLine.style.transform =
                "translateY(0)";

            setTimeout(function(){

                loveLetterContainer.classList.add("closing");

            }, 100);
            setTimeout(function(){

                const finalProposal =
                    document.getElementById("final-proposal");

                    finalProposal.classList.add("show");

            }, 7000);
            

        }, 200);
    }
    
}
const finalYes =
    document.getElementById("final-yes");

const finalNo =
    document.getElementById("final-no");

const finalProposal =
    document.getElementById("final-proposal");
finalNo.addEventListener("mouseenter", function(){

    const container =
        document.querySelector(".final-buttons");

    const maxX =
        container.clientWidth - finalNo.offsetWidth;

    const maxY =
        container.clientHeight - finalNo.offsetHeight;

    const randomX =
        (Math.random() * maxX) - maxX / 2;

    const randomY =
        (Math.random() * maxY) - maxY / 2;

    finalNo.style.transform =
        `translate(${randomX}px, ${randomY}px)`;

});
finalNo.addEventListener("touchstart", function(event){

    event.preventDefault();

    const container =
        document.querySelector(".final-buttons");

    const maxX =
        container.clientWidth - finalNo.offsetWidth;

    const maxY =
        container.clientHeight - finalNo.offsetHeight;

    const randomX =
        (Math.random() * maxX) - maxX / 2;

    const randomY =
        (Math.random() * maxY) - maxY / 2;

    finalNo.style.transform =
        `translate(${randomX}px, ${randomY}px)`;

});
finalYes.addEventListener("click", function(){

    finalYes.classList.add("final-yes-clicked");

    finalProposal.classList.add("celebration");

});

