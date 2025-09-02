let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");

let turnO = true;  
let isGameOver = false;

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function checkWinner(player) {
    return winPatterns.some(pattern => {
        return pattern.every(index => boxes[index].innerText === player);
    });
}

function isDraw() {
    return Array.from(boxes).every(box => box.innerText !== "");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(box.innerText === "" && !isGameOver) {
            box.innerText = turnO ? "O" : "X";

            if(checkWinner(box.innerText)) {
                alert(`${box.innerText} wins! 🎉`);
                isGameOver = true;
                return;
            }

            if(isDraw()) {
                alert("It's a draw! 🤝");
                isGameOver = true;
                return;
            }

            turnO = !turnO;
        }
    });
});

resetBtn.addEventListener("click", () => {
    boxes.forEach(box => box.innerText = "");
    turnO = true;
    isGameOver = false;
});
