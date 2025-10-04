// Flash card app logic
// (1) State variables for the whole app
let currentIndex = 0;
let showFront = true;
let shuffled = [];

// (2) Shuffle helper (Fisher–Yates)
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// (3) Render the current card to the screen
function renderCard() {
  const cardFront = document.querySelector('.card-front');
  const cardBack = document.querySelector('.card-back');
  const card = document.getElementById('flash-card');
  const vocab = shuffled[currentIndex];
  if (!vocab) return;
  // Decide which side to show first (random)
  showFront = Math.random() < 0.5;
  // Reset flip visual state
  card.classList.remove('flipped');
   // Put the vocab text onto each side
  cardFront.innerHTML = `<div>${vocab.kanji}</div><div style='font-size:0.7em;'>${vocab.kana_hira || vocab.kana_kata || ''}</div>`;
  cardBack.innerHTML = `<div>${vocab.english}</div>`;
//   // After a tiny delay, flip to back if needed (this is what causes the “flash”)
//  setTimeout(() => {
//    if (!showFront) card.classList.add('flipped');
//  }, 10);

// Set the correct side instantly (no animation), but keep random start
const shouldBeFlipped = !showFront;
const prevTransition = card.style.transition; // remember existing transition
card.style.transition = 'none';               // temporarily disable animation
card.classList.toggle('flipped', shouldBeFlipped);
void card.offsetWidth;                        // force reflow so style applies now
card.style.transition = prevTransition;       // restore animation for user flips
}

// (4) Flip the card when user interacts
function flipCard() {
  const card = document.getElementById('flash-card');
  card.classList.toggle('flipped');
  showFront = !showFront;
}

// (5) Click or keyboard flip
document.getElementById('flash-card').addEventListener('click', flipCard);
document.getElementById('flash-card').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' || e.key === ' ') flipCard();
});
// (6) Previous / Next buttons
document.getElementById('prev-btn').addEventListener('click', function() {
  currentIndex = (currentIndex - 1 + shuffled.length) % shuffled.length;
  renderCard();
});
document.getElementById('next-btn').addEventListener('click', function() {
  currentIndex = (currentIndex + 1) % shuffled.length;
  renderCard();
});

// (7) When the page is ready, initialize the deck and show the first card
window.addEventListener('DOMContentLoaded', function() {
  if (typeof vocabulary !== 'undefined') {
    shuffled = shuffle([...vocabulary]);
    currentIndex = 0;
    renderCard();
  }
});
