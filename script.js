const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const loveMessage = document.getElementById("loveMessage");
const loveTitle = document.getElementById("loveTitle");
const loveText = document.getElementById("loveText");
const toggle = document.getElementById("modeToggle");

// Sweet long message
const messageTitle = "I Love You,Mama Layla Marie ❤️";
const messageText = `From the moment I met you, my world became brighter and warmer. 
Every smile, every laugh, every glance fills my heart with joy.Even tho it's through screens.But distance is never a barrier 
I cherish every memory and dream of endless love and happiness with you. 
You are my heart, my joy, my everything. I promise to love you more each day.
Yours ever Keem 💕💖`;

function typeMessage(element, text, speed=30) {
    let index = 0;
    element.textContent = "";
    const interval = setInterval(() => {
        element.textContent += text[index];
        index++;
        if(index>=text.length) clearInterval(interval);
    }, speed);
}

openBtn.addEventListener("click", () => {
    envelope.classList.add("open");
    openBtn.style.display = "none";
});

function moveNo() {
    const x = Math.random()*300 - 150;
    const y = Math.random()*200 - 100;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;

    let currentScale = parseFloat(yesBtn.dataset.scale) || 1.15;
    currentScale += 0.08;
    if(currentScale >= 3) currentScale = 3;
    yesBtn.style.transform = `scale(${currentScale})`;
    yesBtn.dataset.scale = currentScale;

    if(currentScale >= 2.5){
        noBtn.style.transition = "all 0.5s ease";
        noBtn.style.transform = `translate(0,0) scale(0)`;
        noBtn.style.opacity = 0;
    }
}
noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("click", moveNo);

toggle.addEventListener("click", () => {
    document.body.classList.toggle("night");
    toggle.textContent = document.body.classList.contains("night") ? "☀️" : "🌙";
});

const heartsContainer = document.querySelector(".hearts");
setInterval(() => {
    const heart = document.createElement("span");
    heart.textContent = "❤️";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.animationDuration = (Math.random()*3 + 4) + "s";
    heartsContainer.appendChild(heart);
    setTimeout(()=>heart.remove(),8000);
},500);

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let fireworks=[];

function createFirework() {
    const x=Math.random()*canvas.width;
    const y=Math.random()*canvas.height/2;
    const particles=[];
    for(let i=0;i<60;i++){particles.push({x,y,angle:Math.random()*Math.PI*2,speed:Math.random()*5+2,alpha:1});}
    fireworks.push(particles);
}

function animateFireworks(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    fireworks.forEach(group=>{
        group.forEach(p=>{
            p.x+=Math.cos(p.angle)*p.speed;
            p.y+=Math.sin(p.angle)*p.speed;
            p.alpha-=0.015;
            ctx.fillStyle=`rgba(255,${Math.random()*200},${Math.random()*200},${p.alpha})`;
            ctx.beginPath(); ctx.arc(p.x,p.y,2,0,Math.PI*2); ctx.fill();
        });
    });
    fireworks=fireworks.filter(g=>g.some(p=>p.alpha>0));
    requestAnimationFrame(animateFireworks);
}
animateFireworks();

yesBtn.addEventListener("click", () => {
    envelope.style.display="none";
    loveMessage.style.display="block";
    canvas.style.display="block";
    typeMessage(loveTitle,messageTitle,50);
    typeMessage(loveText,messageText,25);
    for(let i=0;i<8;i++){setTimeout(createFirework,i*400);}
});
