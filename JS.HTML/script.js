let secretnumber = Math.floor(Math.random()*100)+1;
const GuessBtn = document.getElementById("GuessBtn");
const newgameBtn = document.getElementById("newgameBtn");
const GuessInput = document.getElementById("GuessInput");
const resulttext = document.getElementById("resulttext");

function submitGuess(){
    if(GuessBtn.disabled){
        return;
    }
    const userGuess = Number(GuessInput.value) ;
    if(!Number.isInteger(userGuess)|| userGuess< 1||userGuess>100){
        resulttext.textContent = "choose a whole number between 1 & 100";
        return;
    }
    if(userGuess>secretnumber){
        resulttext.textContent = "Bozorgatar az adad";
    }else if(userGuess<secretnumber){
        resulttext.textContent = "kochektar az adad";
    } else{
            resulttext.textContent = "dorost hads zadi" ;
            GuessBtn.disabled = true;
        }
}

newgameBtn.addEventListener("click",function(){
    secretnumber = Math.floor(Math.random()*100)+1;
    GuessInput.value = "";
    resulttext.textContent = "NewGame";
    GuessBtn.disabled =false;
});

GuessBtn.addEventListener("click",submitGuess);

GuessInput.addEventListener("keydown",function(event){
    if(event.key === "Enter"){
        submitGuess();
    }
});
