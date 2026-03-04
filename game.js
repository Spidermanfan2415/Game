function playGame(userGuess) {
    let randomNumber = Math.random();
    let coinResult;

    if (randomNumber < 0.5) {
        coinResult = "Heads";
    } else {
        coinResult = "Tails";
    }

    let display = document.getElementById("display-result");
    let message = document.getElementById("message");

    display.innerHTML = "The coin landed on: " + coinResult;

    if (userGuess === coinResult) {
        message.innerHTML = "🎉 Correct! You win!";
        message.style.color = "green";
    } else {
        message.innerHTML = "❌ Your trash!.";
        message.style.color = "red";
    }
}