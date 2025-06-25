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
  let gameOver;
  
  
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
  const gameMessageEl = document.getElementById('game-message');
  
  // Grab the reset button element that restarts the game
  const resetBtnEl = document.getElementById('reset');
  
  // Log the elements to the console to confirm they’re being selected correctly
  console.log(boredomStatEl, hungerStatEl, sleepinessStatEl);
  console.log(playBtnEl, feedBtnEl, sleepBtnEl);
  console.log(gameMessageEl, resetBtnEl);
  
  
  /*-------------------------------- Functions --------------------------------*/
  // (You’ll define your game logic functions here — like init(), runGame(), render(), etc.)
  
  
  
  /*----------------------------- Event Listeners -----------------------------*/
  // (You’ll wire up the buttons here to make them do things when clicked!)