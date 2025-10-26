let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let winner_patten = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
let tuenO = true;/* Player-X Player-O */
let mess_c=document.querySelector(".mes-container");
let mess_winn=document.querySelector("#mes");
let new_gam=document.querySelector("#new_game");
let turnIndicator=document.querySelector("#turn-indicator");

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (tuenO) {
            box.innerText = "O";
            box.style.color = "#5F6F0A";
            tuenO = false;
        }
        else {
            box.innerText = "X";
            tuenO = true;
        }
        box.disabled = true;
      updateTurnIndicator();
         shoWinner();
    });
});
const updateTurnIndicator=()=>{
    turnIndicator.innerText=tuenO?"(player O's Turn)":"(player X's Turn)";
}
const shoWinner = () => {
    let winner_found=false;
    for (let i of winner_patten) {
        let val_0 = boxes[i[0]].innerText;
        let val_1 = boxes[i[1]].innerText;
        let val_2 = boxes[i[2]].innerText;
        if (val_0 != "" && val_1 != "" && val_2 != "") {
            if (val_0 === val_1 && val_1 === val_2) {
                console.log("winner", val_0);
               winner_1(val_0);
               disbale_box();
               winner_found=true;
               turnIndicator.innerText="";
            }
        }
    }
    if(!winner_found){
        let allfilled=true;
        boxes.forEach((box)=>{
            if(box.innerText===""){
                allfilled=false;
            }
        });
        if(allfilled){
            mess_winn.innerHTML=`Game Over ! <b>No one is the winner of the game.</b>`;
            mess_c.classList.remove("hide");
            turnIndicator.innerText="";
        }
    }
}
const winner_1=(winner)=>{
    mess_winn.innerHTML=`Congratulations U Are the Winner OF THE Game <b>:) ${winner} (:<b>`;
mess_c.classList.remove("hide");
}
const disbale_box=()=>{
    for(let i of boxes){
        i.disabled=true;}}
const Unsbale_box=()=>{
    for(let i of boxes){
        i.disabled=false;
        i.innerText="";
    }
}
const reset_1=()=>{
    tuenO=true;
    Unsbale_box();
    mess_c.classList.add("hide");
    updateTurnIndicator();
}
reset.addEventListener("click",reset_1);
new_gam.addEventListener("click",reset_1);