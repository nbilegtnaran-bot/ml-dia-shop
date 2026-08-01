const date = localStorage.getItem("date");
const time = localStorage.getItem("time");

document.getElementById("showDate").innerHTML =
"📅 " + date;

document.getElementById("showTime").innerHTML =
"🕒 " + time;

createHearts();

setInterval(createHearts,2500);

function createHearts(){

const box=document.querySelector(".hearts");

for(let i=0;i<20;i++){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="💖";

heart.style.left=Math.random()*100+"%";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(3+Math.random()*3)+"s";

box.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

}

}
document.getElementById("finish").onclick=()=>{

alert("🥰 Болзоо амжилттай товлогдлоо!\n\nЧамтай удахгүй уулзъя ❤️");

}