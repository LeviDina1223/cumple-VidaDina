//////////////////////////////////////////////////////
// CUMPLEAÑOS DINA ❤️
// SCRIPT.JS - PARTE 4
// Inicio + efectos principales
//////////////////////////////////////////////////////


/* =========================
   VARIABLES PRINCIPALES
========================= */


const startButton = document.getElementById("startButton");

const intro = document.getElementById("intro");

const experience = document.getElementById("experience");

const loader = document.getElementById("loader");

const music = document.getElementById("music");

const musicButton = document.getElementById("musicButton");

const typingText = document.getElementById("typingText");

const giftBox = document.getElementById("giftBox");

const hiddenMessage = document.getElementById("hiddenMessage");

const blowButton = document.getElementById("blowButton");



/* =========================
   CARTA DE LEVIT PARA DINA
========================= */


const letter = `❤️Para mi hermosa PRINCESA DINA❤️


Hoy el calendario marca un día muy especial✨, pero para mí no es solo porque sea tu cumpleaños.

Es especial porque existe una persona maravillosa que llegó a mi vida para llenarla de momentos inolvidables, sonrisas sinceras y mucho amor.


Este es el primer cumpleaños 🎊 que tengo la dicha de celebrar contigo, y bueno... espero que sea especial y diferente.

Quería regalarte algo que puedas recordar, algo que cuando lo veas te haga sentir todo el cariño con el que fue creado.


Desde aquel 3 de marzo de 2026 comenzó una historia que deseo seguir escribiendo contigo.

Una historia llena de momentos felices, sueños, risas y recuerdos.


Hoy deseo que todos tus sueños se acerquen un poco más.

Que nunca pierdas esa hermosa forma de ser que te hace única y llego a conquistar este corazón.


Gracias por cada sonrisa, cada conversación y cada momento compartido.


Espero poder seguir celebrando muchos cumpleaños más a tu lado.


Feliz cumpleaños, 💘 MI VIDA 😍

Que DIOSITO te bendiga siempre, te cuide y te guarde yo siempre pedire por que siempre estes sanita y llena de vida.

Con todo mi cariño ❤️

💞LEVIT💋`;



/* =========================
   CARGA INICIAL
========================= */


window.addEventListener("load",()=>{


    setTimeout(()=>{

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },1000);


    },2000);


});



/* =========================
   INICIAR EXPERIENCIA
========================= */


startButton.addEventListener("click",()=>{


    intro.style.display="none";


    experience.style.display="block";


    music.play().catch(()=>{

        console.log(
        "El navegador requiere interacción para iniciar audio"
        );

    });


    createHearts();

    createPetals();

    typeLetter();


    startFireworks();


});



/* =========================
   CONTROL DE MUSICA
========================= */


let playing=false;


musicButton.addEventListener("click",()=>{


    if(playing){

        music.pause();

        musicButton.innerHTML="🔇";

        playing=false;

    }

    else{

        music.play();

        musicButton.innerHTML="🎵";

        playing=true;

    }


});



/* =========================
   EFECTO MAQUINA DE ESCRIBIR
========================= */


let index=0;


function typeLetter(){


    typingText.innerHTML="";


    function write(){


        if(index < letter.length){


            typingText.innerHTML += letter.charAt(index);


            index++;


            setTimeout(write,35);


        }


    }


    write();


}



/* =========================
   CORAZONES FLOTANDO
========================= */


function createHearts(){


    const container =
    document.getElementById("floatingHearts");



    setInterval(()=>{


        let heart =
        document.createElement("div");


        heart.className=
        "floatingHeart";


        heart.innerHTML="❤️";


        heart.style.left =
        Math.random()*100+"%";


        heart.style.fontSize =
        (15+Math.random()*35)+"px";


        heart.style.animationDuration =
        (5+Math.random()*6)+"s";



        container.appendChild(heart);



        setTimeout(()=>{

            heart.remove();

        },10000);



    },400);


}



/* =========================
   LLUVIA DE PETALOS
========================= */


function createPetals(){


    const container =
    document.getElementById("petals");



    setInterval(()=>{


        let petal =
        document.createElement("div");


        petal.className="petal";


        petal.style.left =
        Math.random()*100+"%";


        petal.style.animationDuration =
        (5+Math.random()*8)+"s";


        container.appendChild(petal);



        setTimeout(()=>{

            petal.remove();

        },12000);



    },600);


}



/* =========================
   CONTADOR DE HISTORIA
========================= */


function updateCounter(){


    const start =
    new Date("2026-03-03T00:00:00");


    const now =
    new Date();


    const difference =
    now-start;



    if(difference < 0){

        return;

    }



    const days =
    Math.floor(
    difference/(1000*60*60*24)
    );


    const hours =
    Math.floor(
    difference/(1000*60*60)%24
    );


    const minutes =
    Math.floor(
    difference/(1000*60)%60
    );


    const seconds =
    Math.floor(
    difference/1000%60
    );



    document.getElementById("loveCounter").innerHTML =

    `${days} días ❤️
     ${hours} horas
     ${minutes} minutos
     ${seconds} segundos`;



}


setInterval(updateCounter,1000);

updateCounter();

//////////////////////////////////////////////////////
// CUMPLEAÑOS DINA ❤️
// SCRIPT.JS - PARTE 5
// Fuegos artificiales + interacción final
//////////////////////////////////////////////////////



/* =========================
   FUEGOS ARTIFICIALES
========================= */


const fireworksCanvas =
document.getElementById("fireworks");


const ctx =
fireworksCanvas.getContext("2d");



function resizeCanvas(){


    fireworksCanvas.width =
    window.innerWidth;


    fireworksCanvas.height =
    window.innerHeight;


}


resizeCanvas();


window.addEventListener(
"resize",
resizeCanvas
);



let fireworks=[];



class Firework{


    constructor(){


        this.x =
        Math.random()*fireworksCanvas.width;


        this.y =
        fireworksCanvas.height;


        this.target =
        Math.random()*
        fireworksCanvas.height*.5;


        this.speed =
        5+Math.random()*4;


        this.color =
        `hsl(${Math.random()*360},100%,60%)`;


        this.exploded=false;


        this.particles=[];


    }



    update(){


        if(!this.exploded){


            this.y -= this.speed;



            if(this.y <= this.target){


                this.explode();


            }


        }


        this.particles.forEach(
        p=>p.update()
        );


        this.particles =
        this.particles.filter(
        p=>p.alpha>0
        );


    }



    draw(){


        if(!this.exploded){


            ctx.beginPath();


            ctx.arc(
            this.x,
            this.y,
            3,
            0,
            Math.PI*2
            );


            ctx.fillStyle=this.color;


            ctx.fill();


        }



        this.particles.forEach(
        p=>p.draw()
        );


    }



    explode(){


        this.exploded=true;



        for(let i=0;i<70;i++){


            this.particles.push(
            new Particle(
            this.x,
            this.y,
            this.color
            )
            );


        }


    }



}



class Particle{


    constructor(x,y,color){


        this.x=x;

        this.y=y;


        this.color=color;


        this.size=
        Math.random()*3+1;


        this.speed=
        Math.random()*6-3;


        this.angle=
        Math.random()*Math.PI*2;


        this.alpha=1;


    }



    update(){


        this.x +=
        Math.cos(this.angle)
        *this.speed;


        this.y +=
        Math.sin(this.angle)
        *this.speed;


        this.alpha -= .015;


    }



    draw(){


        ctx.globalAlpha=
        this.alpha;


        ctx.beginPath();


        ctx.arc(
        this.x,
        this.y,
        this.size,
        0,
        Math.PI*2
        );


        ctx.fillStyle=
        this.color;


        ctx.fill();


        ctx.globalAlpha=1;


    }


}




function startFireworks(){


    setInterval(()=>{


        fireworks.push(
        new Firework()
        );


    },600);



    animateFireworks();


}




function animateFireworks(){


    ctx.clearRect(
    0,
    0,
    fireworksCanvas.width,
    fireworksCanvas.height
    );


    fireworks.forEach(
    f=>{

        f.update();

        f.draw();

    });


    fireworks =
    fireworks.filter(
    f=>!f.exploded ||
    f.particles.length
    );



    requestAnimationFrame(
    animateFireworks
    );


}



/* =========================
   CONFETI
========================= */


const confettiCanvas =
document.getElementById("confetti");


const confettiCtx =
confettiCanvas.getContext("2d");



function resizeConfetti(){


    confettiCanvas.width=
    window.innerWidth;


    confettiCanvas.height=
    window.innerHeight;


}


resizeConfetti();



window.addEventListener(
"resize",
resizeConfetti
);



let confetti=[];



function launchConfetti(){


    for(let i=0;i<250;i++){


        confetti.push({

            x:
            Math.random()*
            confettiCanvas.width,


            y:
            -20,


            size:
            Math.random()*8+4,


            speed:
            Math.random()*5+2,


            color:
            `hsl(${Math.random()*360},100%,60%)`

        });


    }



    animateConfetti();


}



function animateConfetti(){


    confettiCtx.clearRect(
    0,
    0,
    confettiCanvas.width,
    confettiCanvas.height
    );



    confetti.forEach(c=>{


        c.y += c.speed;


        confettiCtx.fillStyle=
        c.color;


        confettiCtx.fillRect(
        c.x,
        c.y,
        c.size,
        c.size
        );


    });



    confetti =
    confetti.filter(
    c=>c.y <
    confettiCanvas.height
    );



    if(confetti.length){

        requestAnimationFrame(
        animateConfetti
        );

    }


}



/* =========================
   REGALO
========================= */


giftBox.addEventListener(
"click",
()=>{


    giftBox.innerHTML="💝";


    giftBox.style.transform=
    "scale(1.4) rotate(360deg)";


    setTimeout(()=>{


        hiddenMessage.style.display=
        "flex";


        launchConfetti();


        startFireworks();


    },1000);



});



/* =========================
   VELA DEL PASTEL
========================= */


blowButton.addEventListener(
"click",
()=>{


    const flame =
    document.querySelector(".flame");


    flame.style.display=
    "none";


    blowButton.innerHTML=
    "✨ Deseo cumplido ❤️";


    launchConfetti();



});



/* =========================
   EFECTO 3D FOTOS
========================= */


document.querySelectorAll(".photo")
.forEach(photo=>{


    photo.addEventListener(
    "mousemove",
    e=>{


        const rect =
        photo.getBoundingClientRect();


        const x =
        e.clientX -
        rect.left;


        const y =
        e.clientY -
        rect.top;



        const rotateY =
        (x-rect.width/2)/15;


        const rotateX =
        -(y-rect.height/2)/15;



        photo.style.transform =

        `rotateX(${rotateX}deg)
         rotateY(${rotateY}deg)
         scale(1.08)`;


    });



    photo.addEventListener(
    "mouseleave",
    ()=>{


        photo.style.transform=
        "rotateY(0) rotateX(0) scale(1)";


    });


});



/* =========================
   INICIO AUTOMATICO SUAVE
========================= */


document.addEventListener(
"touchstart",
()=>{

    music.volume=.5;

},
{once:true}

);

//////////////////////////////////////////////////////
// CUMPLEAÑOS DINA ❤️
// SCRIPT.JS - PARTE 6 FINAL
// Detalles finales + efectos especiales
//////////////////////////////////////////////////////



/* =========================
   APARICIÓN ESPECIAL DEL NOMBRE DINA
========================= */


function nameParticles(){

    const title =
    document.getElementById("mainTitle");


    title.addEventListener("mouseenter",()=>{


        launchConfetti();

        startFireworks();


    });


}



nameParticles();



/* =========================
   EFECTO DE TOQUE EN MÓVILES
========================= */


document.addEventListener(
"click",
(e)=>{


    const heart =
    document.createElement("div");


    heart.innerHTML="❤️";


    heart.style.position="fixed";

    heart.style.left=
    e.clientX+"px";

    heart.style.top=
    e.clientY+"px";

    heart.style.fontSize=
    "25px";

    heart.style.pointerEvents=
    "none";

    heart.style.zIndex=
    "999";

    heart.style.animation=
    "floatUp 3s linear";


    document.body.appendChild(
    heart
    );


    setTimeout(()=>{

        heart.remove();

    },3000);


});



/* =========================
   MENSAJE FINAL AUTOMÁTICO
========================= */


function finalSurprise(){


    const finalText =
    document.querySelector(
    ".glassCard h1"
    );


    if(finalText){


        finalText.style.animation=
        "glow 2s infinite alternate";


    }


}


finalSurprise();



/* =========================
   EVITAR ERRORES SI FALTAN FOTOS
========================= */


document.querySelectorAll(
".photo img"
)
.forEach(img=>{


    img.onerror=function(){


        this.src=
        "https://placehold.co/600x800/ff4f9a/ffffff?text=Foto+de+Dina";


    };


});



/* =========================
   MENSAJE DE CONSOLA
========================= */


console.log(
`
❤️ Proyecto Cumpleaños Dina ❤️

Creado con cariño por Levit.

Feliz cumpleaños Dina 🎂
`
);
