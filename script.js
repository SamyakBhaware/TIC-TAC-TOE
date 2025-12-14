let buttons = document.querySelectorAll(".btn");
let resetButton = document.querySelectorAll(".reset");
let turn0 = true
let message = document.querySelector("#msg");
let messageContainer = document.querySelector(".msg-container"); 
let newGameBtn = document.querySelector("#reset-button");


 
const winPatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

buttons.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
        console.log("clicked!!");
        if(turn0){
            btn.innerText = "X";
            turn0 =false;
        }
        else{
            btn.innerText = "O";
            turn0 =true;
        }
        btn.disabled = true;

            checkWinner();

    });

})

const checkWinner = () =>{
    for(let pattern of winPatterns){

            let val1 =buttons[pattern[0]].innerText;
            let val2 =buttons[pattern[1]].innerText;
            let val3 =buttons[pattern[2]].innerText;

            if(val1 != "" && val2!= "" && val3!= ""){
                if(val1 === val2 && val2 === val3){
                   showWinner(val1);
                return true;
                }
            }
    }
} 



const showWinner =(winner)=>{
    message.innerText = `Congo Winner is ${winner}`;
    messageContainer.classList.remove("hide")
    disableButtons();

}

const disableButtons = ()=>{
    for(let button of buttons){
        button.disabled = true;
    }
}

const resetGame = () => {
    turn0 = true;
    messageContainer.classList.add("hide");

    for (let button of buttons) {
        button.innerText = "";
        button.disabled = false;
    }
};

newGameBtn.addEventListener("click", resetGame);

resetButton.forEach(btn => {
    btn.addEventListener("click", resetGame);
});

const enableButtons = ()=>{
    for(let button of buttons){
        button.disabled = false ;
    }
}
 