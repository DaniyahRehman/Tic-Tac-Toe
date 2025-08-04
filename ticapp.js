let boxes=document.querySelectorAll("#box");
let reset=document.querySelector("#reset");
let topmsg=document.querySelector("#top-container");
let msg=document.querySelector("#msg");
let newButton=document.querySelector("#new-btn");
let turn0=true;
const winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [0,4,8],
];
const textColor = () => {
    const boxes = document.querySelectorAll('#box'); // Select all boxes

    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].innerText === "X") {
            boxes[i].style.color = "Red";
        } else if (boxes[i].innerText === "0") {
            boxes[i].style.color = "black";
        }
    }
};

boxes.forEach((b)=>{
    b.addEventListener("click",()=>{
        if(turn0){
            b.innerText="0";
            textColor();
            turn0=false;
        }else{
            b.innerText="X";
            textColor();
            turn0=true;
        }
        b.disabled=true;
        checkWinner();
    });
});
const disableboxes=()=>{
    for(let B of boxes){
        B.disabled=true;
    }
};
const enableBoxes=()=>{
    for(let B of boxes){
        B.disabled=false;
        B.innerText="";
    }
};
const showWinner=(winner)=>{
    msg.innerText=`Congratulations! The Winner is ${winner}.`;
    topmsg.classList.remove("hide");
    disableboxes();
};

const checkWinner=()=>{
    for(let i of winPatterns){
        let pos1=boxes[i[0]].innerText;
        let pos2=boxes[i[1]].innerText;
        let pos3=boxes[i[2]].innerText;
        if(pos1!="" && pos2!="" && pos3!=""){
        if(pos1===pos2 && pos2===pos3){
            console.log("winner",pos1);
            showWinner(pos1);
        }
    }
    }
};
const resetGame=()=>{
    turn0=true;
    enableBoxes();
    topmsg.classList.add("hide");
};
newButton.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);