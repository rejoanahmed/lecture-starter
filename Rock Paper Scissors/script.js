// ===========================================
// ROCK PAPER SCISSORS GAME - STUDENT STARTER CODE
// ===========================================
// Your task: Implement all the functions below to create a working Rock Paper Scissors game
// The HTML and CSS are already complete - you only need to write JavaScript!

// ===========================================
// STEP 1: DECLARE GAME VARIABLES
// ===========================================
// TODO: Create variables to track player score and computer score (start both at 0)

// TODO: Create an array containing the three game choices: 'rock', 'paper', 'scissors'

// TODO: Create an object that maps each choice to its emoji
// rock: '✊', paper: '✋', scissors: '✌️'


// ===========================================
// STEP 2: GET DOM ELEMENTS
// ===========================================
// TODO: Get elements by their IDs:
// - player-score display
// - computer-score display
// - result-text display
// - player-choice display
// - computer-choice display
// - reset-btn button

// TODO: Get all elements with class 'choice-btn' (there should be 3)


// ===========================================
// STEP 3: GAME LOGIC FUNCTIONS
// ===========================================
// TODO: Create a function called 'getComputerChoice' that returns a random choice
function getComputerChoice() {
    // TODO: Generate a random index from 0 to 2
    // TODO: Return the choice at that index from your choices array
}

// TODO: Create a function called 'determineWinner' that takes playerChoice and computerChoice parameters
function determineWinner(playerChoice, computerChoice) {
    // TODO: Check if it's a tie (both choices are the same)
    // TODO: If tie, return 'tie'

    // TODO: Check winning conditions:
    // Rock beats scissors, scissors beats paper, paper beats rock
    // TODO: If player wins, return 'player'
    // TODO: Otherwise, return 'computer'
}


// ===========================================
// STEP 4: DISPLAY UPDATE FUNCTION
// ===========================================
// TODO: Create a function called 'updateDisplay' that takes playerChoice, computerChoice, and result parameters
function updateDisplay(playerChoice, computerChoice, result) {
    // TODO: Show the choices using emojis in the choice display elements

    // TODO: Update the result text based on who won:
    // - If tie: "It's a tie! 🤝" (color: '#f39c12')
    // - If player wins: "You win! 🎉" (color: '#2ecc71')
    // - If computer wins: "Computer wins! 😔" (color: '#e74c3c')

    // TODO: Update both score displays with current scores
}


// ===========================================
// STEP 5: MAIN GAME FUNCTION
// ===========================================
// TODO: Create a function called 'playRound' that takes playerChoice as parameter
function playRound(playerChoice) {
    // TODO: Get the computer's choice

    // TODO: Determine who won the round

    // TODO: Update scores based on the result (increment winner's score)

    // TODO: Update the display with choices and result

    // BONUS: Check if either player reached 5 points and declare game winner
}


// ===========================================
// STEP 6: RESET FUNCTION
// ===========================================
// TODO: Create a function called 'resetGame' with no parameters
function resetGame() {
    // TODO: Reset both scores to 0

    // TODO: Reset all display elements:
    // - Score displays should show '0'
    // - Result text should show 'Choose your weapon!'
    // - Result text color should be 'white'
    // - Choice displays should show '❓'
}


// ===========================================
// STEP 7: EVENT LISTENERS
// ===========================================
// TODO: Add click event listeners to each choice button
// Each button should call playRound() with the correct choice
// HINT: Get the choice from the button's 'data-choice' attribute

// TODO: Add click event listener to reset button that calls resetGame()


// ===========================================
// BONUS CHALLENGES
// ===========================================
// TODO: Add hover effects to choice buttons (mouseenter and mouseleave events)
// Make buttons slightly grow and move up when hovered

// TODO: Add keyboard support:
// - Keys '1' or 'r' for rock
// - Keys '2' or 'p' for paper
// - Keys '3' or 's' for scissors
// - Spacebar for reset


// ===========================================
// TESTING CHECKLIST
// ===========================================
/*
Test your game by checking:
□ Clicking rock/paper/scissors buttons works
□ Computer makes random choices
□ Win/lose/tie logic works correctly
□ Scores update properly
□ Reset button clears everything
□ Game declares winner at 5 points (if implemented)
□ Visual feedback works (colors, emojis)

DEBUGGING TIPS:
- Use console.log() to check what choices are being made
- Test each game rule: rock vs scissors, paper vs rock, scissors vs paper
- Make sure all your DOM elements are being selected correctly
- Test edge cases like rapid clicking
*/