let randomNum

function generateNum() {
    randomNum = Math.round(Math.random() * 100);
    
    document.getElementById("lim-btn").textContent = randomNum;


}



function readyNumTransition() {
    readyNum.style.opacity = "1";

    setTimeout(readyNumTransition, 1000)
}

function submitNum() {
    let userInput = document.getElementById("putNumber").value;

    let difference = Math.abs(randomNum - userInput)

    if (difference === 0) {
        document.getElementById("correct-wrong").textContent = "Win!"
    } else if (difference <= 3) {
        document.getElementById("correct-wrong").textContent = "Very close!"
    } else if (difference <= 5) {
        document.getElementById("correct-wrong").textContent = "Close!"
    } else if (difference <= 10) {
        document.getElementById("correct-wrong").textContent = "Not far"
    } else if (difference <= 15) {
        document.getElementById("correct-wrong").textContent = "Far"
    } else if (difference > 25) {
        document.getElementById("correct-wrong").textContent = "Very far away..."
    }
    
    if (userInput > 100) {
        document.getElementById("correct-wrong").textContent = "It's look like your number is more than 100"
    } else if (userInput < 0) {
        document.getElementById("correct-wrong").textContent = "It's look like your number is less than 0"
    }

    if (userInput.trim() === "") {
        document.getElementById("correct-wrong").textContent = "It's look like you have nothing"
    }

}