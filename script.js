// ===============================
// SONTHOR Platform
// script.js
// ===============================

const contactPopup = document.getElementById("popupContact");
const oxoPopup = document.getElementById("popupOXO");

// ===============================
// CONTACT
// ===============================

function showContact(){

    contactPopup.style.display = "flex";

}

// ===============================
// OXO
// ===============================

function showOXO(){

    oxoPopup.style.display = "flex";

}

// ===============================
// CLOSE
// ===============================

function closePopup(){

    contactPopup.style.display = "none";
    oxoPopup.style.display = "none";

}

// ===============================
// CLICK OUTSIDE
// ===============================

window.addEventListener("click",(e)=>{

    if(e.target===contactPopup){

        closePopup();

    }

    if(e.target===oxoPopup){

        closePopup();

    }

});

// ===============================
// ESC
// ===============================

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        closePopup();

    }

});

// ===============================
// HERO ANIMATION
// ===============================

window.addEventListener("load",()=>{

    const hero=document.querySelector(".hero-left");

    hero.style.opacity="0";
    hero.style.transform="translateY(40px)";

    setTimeout(()=>{

        hero.style.transition="1s ease";

        hero.style.opacity="1";
        hero.style.transform="translateY(0px)";

    },250);

});

// ===============================
// BUTTON EFFECT
// ===============================

const buttons=document.querySelectorAll("button");

buttons.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-4px) scale(1.02)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0px) scale(1)";

    });

});

// ===============================
// FEATURE CARD EFFECT
// ===============================

const cards=document.querySelectorAll(".feature");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.boxShadow="0 10px 30px rgba(0,191,255,.18)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.boxShadow="none";

    });

});

// ===============================
// LOGO GLOW
// ===============================

const logo=document.querySelector(".logo");

let glow=true;

setInterval(()=>{

    if(glow){

        logo.style.textShadow="0 0 18px rgba(0,191,255,.6)";

    }else{

        logo.style.textShadow="none";

    }

    glow=!glow;

},1500);

// ===============================
// FLOAT TITLE
// ===============================

const title=document.querySelector(".hero h1");

let direction=1;

setInterval(()=>{

    title.style.transform=`translateY(${direction*3}px)`;

    direction*=-1;

},1800);

// ===============================
// SCROLL LOCK
// ===============================

window.addEventListener("wheel",(e)=>{

    e.preventDefault();

},{passive:false});

// ===============================
// RIGHT ROBOT PARALLAX
// ===============================

document.addEventListener("mousemove",(e)=>{

    const robot=document.querySelector(".hero-right img");

    const x=(window.innerWidth/2-e.clientX)/80;

    const y=(window.innerHeight/2-e.clientY)/80;

    robot.style.transform=`translate(${x}px,${y}px)`;

});