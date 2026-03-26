let memoryStep = 0;
const memories = [
"I like talking to you.",
"You make things feel lighter.",
"And I didn’t act like that."
];

function goToScene(n){
    document.querySelectorAll(".scene").forEach(s => s.classList.remove("active"));
    setTimeout(()=>{
        document.getElementById("scene"+n).classList.add("active");
    },200);
}

/* MEMORY */
function nextMemory(){
    const el = document.getElementById("memoryText");
    if(memoryStep < memories.length){
        typeText(memories[memoryStep], el);
        memoryStep++;
    } else {
        goToScene(3);
        loadChat();
    }
}

/* CHAT */
function loadChat(){
    document.getElementById("chat").innerHTML = `
    <div class="msg her">hey??</div>
    <div class="msg her">are you ignoring me</div>
    <div class="msg her">wow okay</div>
    `;
}

/* APOLOGY */
let step = 0;
const messages = [
"I messed up.",
"I ignored you.",
"And that wasn’t fair to you.",
"But I do care about you.",
"And I should’ve shown that."
];

function nextStep(){
    const text = document.getElementById("text");

    if(step < messages.length){
        typeText(messages[step], text);
        step++;

        document.getElementById("me").className = "character sad";
        document.getElementById("her").className = "character sad";

    } else {
        goToScene(5);
    }
}

/* FINAL */
function forgive(){
    const final = document.getElementById("final");
    final.classList.remove("hidden");
    final.innerText = "Thank you… I’ll do better.";

    document.getElementById("me").className = "character happy";
    document.getElementById("her").className = "character happy";

    createHearts();
}

/* TYPE */
function typeText(text, el, speed=30){
    el.innerHTML="";
    let i=0;
    const int = setInterval(()=>{
        el.innerHTML+=text[i];
        i++;
        if(i>=text.length) clearInterval(int);
    },speed);
}

/* NO BUTTON */
function moveNo(){
    const btn = document.getElementById("noBtn");
    btn.style.transform = `translate(${Math.random()*200-100}px,${Math.random()*200-100}px)`;
}

/* LILIES */
setInterval(()=>{
    const l=document.createElement("div");
    l.className="lily";
    l.style.left=Math.random()*100+"vw";
    l.style.animationDuration=(6+Math.random()*6)+"s";
    document.getElementById("lily-container").appendChild(l);
    setTimeout(()=>l.remove(),12000);
},300);

/* HEARTS */
function createHearts(){
    setInterval(()=>{
        const h=document.createElement("div");
        h.className="heart";
        h.innerText="♡";
        h.style.left=Math.random()*100+"vw";
        document.body.appendChild(h);
        setTimeout(()=>h.remove(),6000);
    },300);
}
