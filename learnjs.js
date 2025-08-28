let hasBlackJack = false;
let isAlive = false;
let message = "";
let card = [];
let sum = 0;
let messages = document.getElementById("el-message");
let sums = document.getElementById("el-sum");
let cards = document.getElementById("el-cards");

function getRandomCard() {
  let randomNumber = Math.floor(Math.random() * 13) + 1;
  if (randomNumber > 10) {
    return 10;
  } else if (randomNumber === 1) {
    return 11;
  } else {
    return randomNumber;
  }
}

function startGame() {
  isAlive = true;
  let firstCard = getRandomCard();
  let secondCard = getRandomCard();
  card = [firstCard, secondCard];
  sum = firstCard + secondCard;
  renderGame();
}

function renderGame() {
  sums.textContent = "Sum: " + sum;
  cards.textContent = "Cards: ";
  for (i in card) {
    cards.textContent += i + " ";
  }
  if (sum <= 20) {
    message = "Draw";
  } else if (sum == 21) {
    message = "Blackjack";
    hasBlackJack = true;
  } else {
    message = "out";
    isAlive = false;
  }
  messages.innerHTML = message;
}

function newCard() {
  if (isAlive && !hasBlackJack) {
    let card1 = getRandomCard();
    sum += card1;
    card.push(card1);
    renderGame();
  }
}
