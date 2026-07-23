console.log("Proposal.js Loaded!");

const proposalCard = document.getElementById("proposal-card");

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

