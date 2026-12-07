let gameseq =[];
let userseq =[];

let color = ['pk', 'bl', 'sk','or'];

let level=0;
let started = false;

const chatbotLogo = document.getElementById("chatbotLogo");
const chatbotWindow = document.getElementById("chatbotWindow");
const closeChat = document.getElementById("closeChat");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");

chatbotLogo.addEventListener("click", () => {
    chatbotWindow.style.display = "block";
    userInput.focus();
});

closeChat.addEventListener("click", () => {
    chatbotWindow.style.display = "none";
    chatbotLogo.focus();
});

const sendBtn = document.getElementById("sendBtn");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendMessage();
    }
});

function appendMessage(className, message) {
    const messageElement = document.createElement("div");
    messageElement.className = className;
    messageElement.textContent = message;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMessage() {

    const message = userInput.value.trim();

    if (!message) return;

    appendMessage("user-message", message);
    userInput.value = "";

    try {

        const response = await fetch("http://127.0.0.1:8000/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        if (!response.ok) {
            throw new Error("API request failed");
        }

        const data = await response.json();

        appendMessage("bot-message", data.reply);

    } catch (error) {

        appendMessage("bot-message", "Something went wrong. Please try again.");

        console.error(error);

    }
}

document.addEventListener('keypress',function(event){
    if (event.target.closest(".chatbot-window")) return;

    if(started==false){
        console.log("Game Stared");
        started = true;
        levelUP();
    }
})

function flash(btn){
    btn.style.backgroundColor = 'white';

    setTimeout(function(){
      btn.style.backgroundColor="";
    },250);
}

let heading = document.querySelector('h3');

function levelUP(){
    userseq = [];
    level++;
    heading.innerText = `Level ${level}`;

    let num = Math.floor(Math.random()*4);
    let randomCLR = color[num];
    let randBtn = document.querySelector(`#${randomCLR}`);

    flash(randBtn);
    gameseq.push(randBtn);
    console.log(gameseq);
}

function checkSeq(indx){
    if(gameseq[indx]==userseq[indx]){
        if(gameseq.length == userseq.length){
            setTimeout(levelUP, 1000);
        }
    }
    else{
        heading.innerHTML = `Game is Over! Your score was <b>${level}</b> <br> Press any key to start`;
        document.querySelector('body').style.backgroundColor = 'red';
        setTimeout(function(){
            document.querySelector('body').style.backgroundColor = 'white';
        },200)
        reset();
    }
}

function btnpress(){
    console.log(this);
    flash(this);

    userseq.push(this);
    console.log(userseq);

    checkSeq(userseq.length -1);
}

let boxes = document.querySelectorAll('.btn');

for(let box of boxes){
    box.addEventListener('click',btnpress);
}

function reset(){
    level=0;
    started = false;
    gameseq =[];
    userseq =[];
}