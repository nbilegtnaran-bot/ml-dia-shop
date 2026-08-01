const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

let yesScale = 1;
let noScale = 1;
let clickCount = 0;

// Үгүй товчийг зугтаалгах
function moveNoButton() {

    const maxX = window.innerWidth - noBtn.offsetWidth - 15;
    const maxY = window.innerHeight - noBtn.offsetHeight - 15;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// Үгүй дарахад
noBtn.addEventListener("click", () => {

    clickCount++;

    moveNoButton();

    // Тийм товч томорно
    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Үгүй жижиг болно
    noScale -= 0.18;

    if(noScale < 0.15){
        noScale = 0.15;
    }

    noBtn.style.transform = `scale(${noScale})`;

});

// Тийм дарахад
yesBtn.addEventListener("click", () => {

    createHearts();

    setTimeout(()=>{

        window.location.href="date.html";

    },1500);

});

// Зүрх нисэх
function createHearts(){

    const container=document.querySelector(".hearts");

    for(let i=0;i<40;i++){

        const heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="💖";

        heart.style.left=Math.random()*100+"%";

        heart.style.animationDuration=(3+Math.random()*4)+"s";

        heart.style.fontSize=(20+Math.random()*30)+"px";

        container.appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },7000);

    }

}// Хулгана ойртоход ч гэсэн зугтана
noBtn.addEventListener("mouseover",moveNoButton);

// Гар утсан дээр хүрэхээс өмнө зугтана
noBtn.addEventListener("touchstart",(e)=>{
    e.preventDefault();
    moveNoButton();
});