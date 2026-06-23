let gameseq =[];
let userseq =[];

let color = ['pk', 'bl', 'sk','or'];

let level=0;
let started = false;


document.addEventListener('keypress',function(){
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

let boxes = document.querySelectorAll('.bx');

for(let box of boxes){
    box.addEventListener('click',btnpress);
}

function reset(){
    level=0;
    started = false;
    gameseq =[];
    userseq =[];
}