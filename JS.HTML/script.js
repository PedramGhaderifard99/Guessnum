let secretnumber = Math.floor(Math.random()*100)+1;
const GuessBtn = document.getElementById("GuessBtn");
const newgameBtn = document.getElementById("newgameBtn");
newgameBtn.addEventListener("click",function(){
    secretnumber = Math.floor(Math.random()*100)+1;
    document.getElementById("GuessInput").value = "";
    document.getElementById("resulttext").textContent = "NewGame";
    GuessBtn.disabled =false;
});
GuessBtn.addEventListener("click",function(){
    const userGuess = Number(document.getElementById("GuessInput").value) ;
    if(isNaN(userGuess)|| userGuess< 1||userGuess>100){
        document.getElementById("resulttext").textContent = "choose number between 1 & 100";
        return;
    }
    if(userGuess>secretnumber){
        document.getElementById("resulttext").textContent = "Bozorgatar az adad";
    }else if(userGuess<secretnumber){
        document.getElementById("resulttext").textContent = "kochektar az adad";
    } else{
            document.getElementById("resulttext").textContent = "dorost hads zadi" ;
            GuessBtn.disabled = true;
        }
    

});
