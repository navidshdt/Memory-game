const board = document.getElementById('board');
// Setup
const images = [
  'images/coffee.jpg',
  'images/megaphone.jpg',
  'images/notebook.jpg',
  'images/pillow.jpg',
  'images/shuttle.jpg',
  'images/watch.jpg',
];

let cards = [...images, ...images];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

// shuffle(cards)

// Shuffle(Fisher-Yates)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// Render cards
function renderCards(cards) {
  shuffle(cards);
  // const board = document.getElementById('board')
  // board.innerHTML = ''

  cards.forEach((image) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.image = image;

    card.innerHTML = `
    <div class="card-inner">
      <div class="card-face front"></div>
      <div class="card-face back" style="background-image:url(${image});"></div>
    </div>`;

    card.addEventListener('click', () => flipCard(card));
    board.appendChild(card);
  });
}

// Flip logic
function flipCard(card) {
  if (lockBoard) return;
  if (card === firstCard) return;

  card.classList.add('flipped');

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkMatch();
}

// Match check
function checkMatch() {
  const isMatch = firstCard.dataset.image === secondCard.dataset.image;

  if (isMatch) {
    disableCards();
  } else {
    unflipCards();
  }
}

// Match success
function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);
  firstCard.classList.add('matched');
  secondCard.classList.add('matched');
  resetTurn();
}

// NO Match
function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove('flipped');
    secondCard.classList.remove('flipped');
    resetTurn();
  }, 900);
}

// Reset turn
function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

renderCards(cards);
