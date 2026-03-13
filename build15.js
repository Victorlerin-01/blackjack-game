const startGame = document.getElementById("start-game")
const cardEl = document.getElementById("cards-el")
const messageEl = document.getElementById("message-el")
const sumEl = document.getElementById("sum-el")
const playerEl = document.getElementById("player-el")
const newCard = document.getElementById("new-card")
const playerForm = document.querySelector(".player-form")
const gameContainer = document.getElementById("game-container")
const brokeMsg = document.getElementById("broke-msg")
const borrow = document.getElementById("borrow")
const lucky = document.getElementById("lucky")

let cards = []
let sum = 0
let won = false
let lost = false

let playerName = ""
let playerChips = 0

let loansUsed = 0;
const maxLoans = 2;

let lossStreak = 0;

const nameInput = document.getElementById("player-name");

nameInput.addEventListener("input", function () {
    this.value = this.value.replace(/[^A-Za-z\s]/g, '');
});

playerForm.addEventListener("submit", function (e) {
    e.preventDefault()

    playerName = document.getElementById("player-name").value
    playerChips = parseInt(document.getElementById("player-chips").value)

    playerEl.textContent = playerName + ": $" + playerChips

    playerForm.style.display = "none"
    gameContainer.style.display = "block"


})


function randomCard() {
    let randomNum = Math.floor(Math.random() * 14) + 1

    if (randomNum > 10) {
        return 10
    } else if (randomNum === 1) {
        return 11
    } else {
        return randomNum
    }
}

startGame.addEventListener("click", function () {
    brokeMsg.textContent = "Note, a game deduct $50 chips from your account and you get $150 if you win a game"

    if (playerChips < 50) {
        brokeMsg.textContent = "Alert💥💥💥: You are broke, borrow a loan below and repay in 2 weeks"
        enableStartButton();
        disableNewCard();
        return
    }

    startGame.disabled = true;
    startGame.style.opacity = "0.5";
    startGame.style.cursor = "not-allowed";

    enableStartButton2()

    let card1, card2

    lucky.textContent = ""

    if (lossStreak >= 8) {
        card1 = 10;
        card2 = 11;
        lucky.textContent = "You lucky. I gifted you this win after so many losses! Muhahahaha... 👹😈";
        lossStreak = 0;
        enableStartButton()
        disableNewCard()
    } else {
        card1 = randomCard();
        card2 = randomCard();
    }



    playerChips -= 50
    playerStart()


    lost = false
    won = false

    cards = [card1, card2]
    sum = card1 + card2

    renderCard()



})

function disableNewCard() {

    newCard.disabled = true;
    newCard.style.opacity = "0.5";
    newCard.style.cursor = "not-allowed";

}

function renderCard() {

    cardEl.textContent = "Cards: " + cards.join(" ")
    sumEl.textContent = "Sum: " + sum;


    if (lost === false && won === false) {

        if (sum === 21) {
            messageEl.innerHTML = "You won! 🥳🥳🎉🎉 BlackJack"
            won = true
            playerChips += 150
            playerStart()
            enableStartButton()
            lossStreak = 0;
            disableNewCard()

        } else if (sum < 21) {
            messageEl.innerHTML = "Draw a new card!"
        } else {
            messageEl.innerHTML = "You lost"
            lost = true
            playerStart()
            enableStartButton()
            lossStreak++;
            disableNewCard()
        }
    }
}

function enableStartButton() {
    startGame.disabled = false;
    startGame.style.opacity = "1";
    startGame.style.cursor = "pointer";
}

function enableStartButton2() {
    newCard.disabled = false;
    newCard.style.opacity = "1";
    newCard.style.cursor = "pointer";
}

function playerStart() {
    playerEl.textContent = playerName + ": $" + playerChips
}

newCard.addEventListener("click", function () {
    brokeMsg.textContent = "Note, a game deduct $50 chips from your account and you get $150 if you win a game"

    if (lost === false && won === false) {

        let card3 = randomCard()

        if (card3 === 11 && (sum + card3) > 21) {
            card3 = 1;
        }

        cards.push(card3)
        sum += card3

        renderCard()
    }

})

borrow.addEventListener("click", borrowMoney)

function borrowMoney() {
    enableStartButton()

    if (playerChips < 50 && loansUsed < maxLoans) {
        playerChips += 500;
        loansUsed++;
        playerStart();
        brokeMsg.textContent = `Loan granted! $500 added. (${loansUsed}/${maxLoans} used)`;
    } else if (playerChips > 49) {
        brokeMsg.textContent = "You still have money! No loans for the wealthy🌚.";
    } else {
        brokeMsg.textContent = "Loan denied! Ensure to repay the $1000 borrowed to the developer's bank in 2 weeks time🌚. Refresh if you want to play again.";
    }
}

