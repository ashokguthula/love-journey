const card = document.querySelector(".welcome-card");
const button=document.getElementById("ourFuture");
//const butterfly = document.getElementById("butterfly");
//const butterflyWrapper = document.getElementById("butterfly-wrapper"); 
const butterflycontainer = document.getElementById("butterfly-container"); 
button.addEventListener("click", function(){
    const butterflyCount = 100 ;
    for (let i = 0; i < butterflyCount ; i++) {
        const delay = i * 1.5;
    
        setTimeout(function(){

            const butterfly = document.createElement("img");

            butterfly.src="static/images/butterfly.png";

            butterfly.classList.add("generated-butterfly");

            butterflycontainer.appendChild(butterfly);

            const randomSize = 25 + Math.random()*35;
            butterfly.style.width = randomSize + "px";

            const randomRotation = Math.random()*360;
            butterfly.style.rotate = randomRotation + "deg";

            const randomDelay = Math.random()* 0.5;
            butterfly.style.animationDelay = randomDelay + "s";

            const flyX = Math.random()* 600 - 300;
            const flyY = -(Math.random() * 400 + 150);

           butterfly.style.setProperty("--flyX" , flyX + "px");
           butterfly.style.setProperty("--flyY" , flyY + "px");

            butterfly.classList.add("fly-away");
            const cardRect = card.getBoundingClientRect();

            const randomX = cardRect.left + Math.random()*cardRect.width;
            const randomY = cardRect.top + Math.random()*cardRect.height;

        //    const randomX = Math.random()* window.innerWidth;
          //  const randomY = Math.random()* window.innerHeight;
    
            butterfly.style.left= randomX+"px";
            butterfly.style.top= randomY +"px";
        },delay);
    }



   // butterflyWrapper.style.opacity ="1";
    
   // butterflyWrapper.classList.add("fly");
    
    card.classList.add("fade-out");
    setTimeout(function(){
        window.location.href= "/journey";
    },800);
     
});

 //console.log(butterfly);
const notInterested = document.getElementById("notInterested");
notInterested.addEventListener("mouseenter", function(event) {
    console.log(event.clientX)
    console.log(event.clientY)

    const buttonrect = notInterested.getBoundingClientRect();
    console.log(buttonrect.left);
    console.log(buttonrect.top);

    const cardWidth = card.offsetWidth;
    const cardHeight = card.offsetHeight;

    const buttonWidth = notInterested.offsetWidth;
    const buttonHeight = notInterested.offsetHeight;

   
    let newX;
    const randomY = Math.random()*(cardHeight - buttonHeight);

     if (event.clientX <buttonrect.left){
        newX= cardWidth - buttonWidth; 
    }else {
        newX=0;
    }
    notInterested.style.left = newX + "px";
    notInterested.style.top = randomY + "px";
   
        
}); 



