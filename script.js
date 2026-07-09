const openButton = document.getElementById("openInvitation");

const music = document.getElementById("music");

const intro = document.querySelector(".intro-screen");


openButton.addEventListener("click", () => {


    // démarre la musique
    music.play();


    // cache l'écran d'ouverture
    intro.classList.add("hide");


    // descend doucement
    setTimeout(()=>{

        document.getElementById("content")
        .scrollIntoView({
            behavior:"smooth"
        });


    },1000);


});





/* =========================
   COMPTE A REBOURS
========================= */


// Change cette date avec la vraie date du mariage

const weddingDate = new Date("June 20, 2027 16:00:00").getTime();



const countdown = setInterval(() => {


    const now = new Date().getTime();


    const distance = weddingDate - now;



    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );


    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );


    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        /
        (1000 * 60)
    );


    const seconds = Math.floor(
        (distance % (1000 * 60))
        /
        1000
    );



    document.getElementById("days").innerHTML = days;

    document.getElementById("hours").innerHTML = hours;

    document.getElementById("minutes").innerHTML = minutes;

    document.getElementById("seconds").innerHTML = seconds;



    if(distance < 0){

        clearInterval(countdown);

        document.querySelector(".timer").innerHTML =
        "Le grand jour est arrivé ❤️";

    }


},1000);






/* =========================
   ANIMATION AU SCROLL
========================= */


const sections = document.querySelectorAll(
    "section"
);



const observer = new IntersectionObserver(
(entries)=>{


entries.forEach(entry=>{


    if(entry.isIntersecting){

        entry.target.style.opacity="1";

        entry.target.style.transform="translateY(0)";

    }


});


},
{
    threshold:0.15
});





sections.forEach(section=>{


    section.style.opacity="0";

    section.style.transform="translateY(40px)";

    section.style.transition="1s ease";


    observer.observe(section);


});