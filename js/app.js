/*-------------------------------- Constants --------------------------------*/
// The main game state object holding the creature's stats
const state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0
  };
  
  // Variable to hold the interval timer that runs the game loop
  let timer;
  
  // Variable to track if the game has ended (true = game over)
  let gameOver = false
  
  // Win condition: survive 30s (15 ticks at 2s each)
const WIN_TICKS = 15;
let ticks = 0;
let gameWon = false;
  
  /*------------------------ Cached Element References ------------------------*/
  // Grab the elements that display the creature's current stats
  const boredomStatEl = document.getElementById('boredom-stat');
  const hungerStatEl = document.getElementById('hunger-stat');
  const sleepinessStatEl = document.getElementById('sleepiness-stat');
  
  // Grab the buttons the player can click to interact with the creature
  const playBtnEl = document.getElementById('play');      // Lowers boredom
  const feedBtnEl = document.getElementById('feed');      // Lowers hunger
  const sleepBtnEl = document.getElementById('sleep');    // Lowers sleepiness
  
  // Grab the element that displays messages (like "Game Over!" or "You're doing great!")
  const gameMessageEl = document.getElementById('message');
  
  // Grab the reset button element that restarts the game
  const resetBtnEl = document.getElementById('restart');
  
  // Log the elements to the console to confirm they’re being selected correctly
  console.log(boredomStatEl, hungerStatEl, sleepinessStatEl);
  console.log(playBtnEl, feedBtnEl, sleepBtnEl);
  console.log(gameMessageEl, resetBtnEl);
  
  
  /*-------------------------------- Functions --------------------------------*/
  // (You’ll define your game logic functions here — like init(), runGame(), render(), etc.)
  
// Initialize the game
function init() {
  console.log("Init function is running");

  if (timer) clearInterval(timer);

  // reset core state
  state.boredom = 0;
  state.hunger = 0;
  state.sleepiness = 0;
  gameOver = false;

  // NEW: reset win tracking
  ticks = 0;            // <-- add
  gameWon = false;      // <-- add

  // reset UI
  gameMessageEl.classList.add('hidden');
  resetBtnEl.classList.add('hidden');

  render();
  timer = setInterval(runGame, 2000);
}

// ⬇️ call init once because you’re using `defer`
init();
  
  // This function runs repeatedly as long as the game is active
  function runGame() {
    updateStates();
    checkGameOver();
  
    // only count time if we haven’t lost
    if (!gameOver) {
      ticks++;        // <-- add
      checkWin();     // <-- add
    }
  
    render();
  }
  
  function checkWin() {
    if (ticks >= WIN_TICKS && !gameOver) {
      gameWon = true;
    }
  }
  
  function getRandomIncrease() {
    return Math.floor(Math.random() * 4)
  }

  function updateStates() {
    state.boredom += getRandomIncrease();
    state.hunger += getRandomIncrease();
    state.sleepiness += getRandomIncrease();
  }

  function render() {
    boredomStatEl.textContent = state.boredom;
    hungerStatEl.textContent = state.hunger;
    sleepinessStatEl.textContent = state.sleepiness;
  
    // Disable controls when done (optional UX)
    const finished = gameOver || gameWon;         // <-- add
    playBtnEl.disabled = finished;                // <-- add
    feedBtnEl.disabled = finished;                // <-- add
    sleepBtnEl.disabled = finished;               // <-- add
  
    if (gameOver || gameWon) {                    // <-- change
      clearInterval(timer);
  
      // Set the appropriate message
      gameMessageEl.textContent = gameWon
        ? "You kept me happy! You Win! 🎉"
        : "Oh no! You Lose!";
  
      gameMessageEl.classList.remove('hidden');
      resetBtnEl.classList.remove('hidden');
    }
  }

  function checkGameOver() {
    if (
        state.boredom >= 10 ||
        state.hunger >= 10 ||
        state.sleepiness >= 10
    ) {
        gameOver = true
    }
  }


  /*----------------------------- Event Listeners -----------------------------*/

  // --- Step 6: individual click handlers that reset a stat to 0 ---
function playBtnClick() {
  if (gameOver) return;
  state.boredom = 0;
  render();
}

function feedBtnClick() {
  if (gameOver) return;
  state.hunger = 0;
  render();
}

function sleepBtnClick() {
  if (gameOver) return;
  state.sleepiness = 0;
  render();
}

  // Attach listeners (note: pass the function reference, don’t call it)
  playBtnEl.addEventListener('click', playBtnClick);
  feedBtnEl.addEventListener('click', feedBtnClick);
  sleepBtnEl.addEventListener('click', sleepBtnClick);

  // --- Step 7: reset / play again ---
  resetBtnEl.addEventListener('click', init);