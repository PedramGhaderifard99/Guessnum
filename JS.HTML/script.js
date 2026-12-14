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
        resulttext.textContent = "Choose a whole number between 1 and 100";
        return;
    }
    if(userGuess>secretnumber){
        resulttext.textContent = "Too high, try a smaller number";
    }else if(userGuess<secretnumber){
        resulttext.textContent = "Too low, try a bigger number";
    } else{
            resulttext.textContent = "Correct! You guessed the number" ;
            GuessBtn.disabled = true;
        }
}

newgameBtn.addEventListener("click",function(){
    secretnumber = Math.floor(Math.random()*100)+1;
    GuessInput.value = "";
    resulttext.textContent = "New game started";
    GuessBtn.disabled =false;
});

GuessBtn.addEventListener("click",submitGuess);

GuessInput.addEventListener("keydown",function(event){
    if(event.key === "Enter"){
        submitGuess();
    }
});
