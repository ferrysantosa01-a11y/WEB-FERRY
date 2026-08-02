/*=========================================================
    FERRY SANTOSA
    PORTFOLIO WEBSITE
=========================================================*/


/*=========================================
    TYPING EFFECT
=========================================*/

const typingElement = document.getElementById("typing");

const typingWords = [

    "Guru Bimbingan Konseling",

    "Web Developer",

    "UI / UX Designer",

    "Digital Creator",

    "Education Technology"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function typingAnimation(){

    const currentWord = typingWords[wordIndex];

    if(!deleting){

        typingElement.textContent = currentWord.substring(0,charIndex);

        charIndex++;

        if(charIndex > currentWord.length){

            deleting = true;

            setTimeout(typingAnimation,1500);

            return;

        }

    }else{

        typingElement.textContent = currentWord.substring(0,charIndex);

        charIndex--;

        if(charIndex < 0){

            deleting=false;

            wordIndex++;

            if(wordIndex>=typingWords.length){

                wordIndex=0;

            }

        }

    }

    setTimeout(

        typingAnimation,

        deleting ? 50 : 100

    );

}

typingAnimation();


/*=========================================
    LOADING SCREEN
=========================================*/

window.addEventListener(

"load",

function(){

const loader=document.getElementById("loader");

setTimeout(()=>{

loader.classList.add("hide");

},1000);

});


/*=========================================
    BACK TO TOP
=========================================*/

const backToTop=document.getElementById("backToTop");

window.addEventListener(

"scroll",

()=>{

if(window.scrollY>400){

backToTop.classList.add("show");

}else{

backToTop.classList.remove("show");

}

});

backToTop.addEventListener(

"click",

()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});


/*=========================================
    HEADER SHADOW
=========================================*/

const header=document.getElementById("header");

window.addEventListener(

"scroll",

()=>{

if(window.scrollY>80){

header.style.background="rgba(7,17,31,.92)";

header.style.boxShadow="0 15px 40px rgba(0,0,0,.25)";

}else{

header.style.background="rgba(7,17,31,.45)";

header.style.boxShadow="none";

}

});


/*=========================================
    SMOOTH SCROLL
=========================================*/

document.querySelectorAll(

'nav a'

).forEach(anchor=>{

anchor.addEventListener(

'click',

function(e){

e.preventDefault();

const target=document.querySelector(

this.getAttribute("href")

);

target.scrollIntoView({

behavior:"smooth"

});

});

});


/*=========================================
    ACTIVE MENU
=========================================*/

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener(

"scroll",

()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

const height=section.offsetHeight;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(

link.getAttribute("href")==="#"+current

){

link.classList.add("active");

}

});

});


/*=========================================
    SCROLL REVEAL
=========================================*/

const revealItems=document.querySelectorAll(

".section-title,.about-content,.skill-content,.service-card,.portfolio-card,.certificate-card,.gallery-item,.contact-wrapper"

);

const revealObserver=new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade-up","show");

}

});

},

{

threshold:0.15

}

);

revealItems.forEach(item=>{

revealObserver.observe(item);

});
/*=========================================================
    COUNTER ANIMATION
=========================================================*/

const counters = document.querySelectorAll(".stat-item h3");

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target = parseInt(counter.innerText);

            let current = 0;

            const increment = Math.max(1, Math.ceil(target / 80));

            const updateCounter = () => {

                current += increment;

                if (current >= target) {

                    counter.innerText = target + "+";

                } else {

                    counter.innerText = current + "+";

                    requestAnimationFrame(updateCounter);

                }

            };

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    counterObserver.observe(counter);

});


/*=========================================================
    BUTTON RIPPLE EFFECT
=========================================================*/

document.querySelectorAll(".btn,.btn-header,.btn-outline").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = ripple.style.height = size + "px";

        ripple.style.left = (e.clientX - rect.left - size / 2) + "px";

        ripple.style.top = (e.clientY - rect.top - size / 2) + "px";

        ripple.className = "ripple";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/*=========================================================
    HERO PARALLAX
=========================================================*/

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

    const scroll = window.pageYOffset;

    if (hero) {

        hero.style.backgroundPositionY = scroll * 0.4 + "px";

    }

});


/*=========================================================
    IMAGE HOVER EFFECT
=========================================================*/

document.querySelectorAll(".photo-box img,.about-photo img").forEach(image => {

    image.addEventListener("mousemove", (e) => {

        const rect = image.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        image.style.transform =

            `perspective(1000px)
             rotateY(${(x - rect.width / 2) / 20}deg)
             rotateX(${-(y - rect.height / 2) / 20}deg)
             scale(1.05)`;

    });

    image.addEventListener("mouseleave", () => {

        image.style.transform = "perspective(1000px) rotateY(0deg) rotateX(0deg) scale(1)";

    });

});


/*=========================================================
    GALLERY HOVER ZOOM
=========================================================*/

document.querySelectorAll(".gallery-item").forEach(item => {

    item.addEventListener("mouseenter", () => {

        item.classList.add("zoom");

    });

    item.addEventListener("mouseleave", () => {

        item.classList.remove("zoom");

    });

});


/*=========================================================
    PRELOAD IMAGES
=========================================================*/

window.addEventListener("load", () => {

    document.querySelectorAll("img").forEach(img => {

        const preload = new Image();

        preload.src = img.src;

    });

});


/*=========================================================
    CONSOLE MESSAGE
=========================================================*/

console.log("%cFerry Santosa Portfolio",
"color:#00d9ff;font-size:22px;font-weight:bold;");

console.log("%cWebsite Successfully Loaded",
"color:#00ff99;font-size:14px;");