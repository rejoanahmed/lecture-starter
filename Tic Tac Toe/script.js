// ===========================================
// TIC TAC TOE GAME - STUDENT STARTER CODE
// ===========================================
// Your task: Implement all the functions below to create a working Player vs Player tic-tac-toe game
// The HTML and CSS are already complete - you only need to write JavaScript!

// ===========================================
// STEP 1: DECLARE GAME STATE VARIABLES
// ===========================================
// TODO: Declare a variable to track whose turn it is (start with 'X')

// TODO: Create an array to represent the game board (9 empty strings)
// Index mapping: [0,1,2]
//                [3,4,5]
//                [6,7,8]

// TODO: Create a boolean variable to track if the game is still active


// ===========================================
// STEP 2: GET DOM ELEMENTS
// ===========================================
// TODO: Select all elements with class 'cell' and store in a variable

// TODO: Get the element with id 'current-player'

// TODO: Get the element with id 'message'

// TODO: Get the element with id 'reset-btn'


// ===========================================
// STEP 3: DEFINE WINNING COMBINATIONS
// ===========================================
// TODO: Create an array of arrays containing all possible winning combinations
// Each sub-array should contain 3 indices that form a winning line
// You need 8 combinations total: 3 rows, 3 columns, 2 diagonals


// ===========================================
// STEP 4: HANDLE CELL CLICKS
// ===========================================
// TODO: Create a function called 'handleCellClick' that takes an event parameter
function handleCellClick(event) {
    // TODO: Get the clicked cell from event.target

    // TODO: Get the cell index using getAttribute('data-index') and convert to integer

    // TODO: Check if the cell is already filled OR if the game is not active
    // If either condition is true, return early (exit the function)

    // TODO: Make the move by calling makeMove(cellIndex, currentPlayer)

    // TODO: Check if the current player won by calling checkWin()
    // If they won:
    //   - Set gameActive to false
    //   - Display win message: "Player [X or O] wins!"
    //   - Add 'win' class to messageDisplay
    //   - Return early

    // TODO: Check if it's a tie by calling checkTie()
    // If it's a tie:
    //   - Set gameActive to false
    //   - Display tie message: "It's a tie!"
    //   - Add 'tie' class to messageDisplay
    //   - Return early

    // TODO: Switch to the other player (X becomes O, O becomes X)

    // TODO: Update the current player display
}


// ===========================================
// STEP 5: MAKE A MOVE ON THE BOARD
// ===========================================
// TODO: Create a function called 'makeMove' that takes index and player parameters
function makeMove(index, player) {
    // TODO: Update the gameBoard array at the given index with the player symbol

    // TODO: Get the cell element at the given index

    // TODO: Set the cell's textContent to the player symbol

    // TODO: Add CSS class to the cell (player symbol in lowercase)
}


// ===========================================
// STEP 6: WIN/TIE CHECKING FUNCTIONS
// ===========================================
// TODO: Create a function called 'checkWin' (no parameters)
function checkWin() {
    // TODO: Loop through all winning combinations
    // TODO: For each combination, check if all three positions have the same player (currentPlayer)
    // TODO: Return true if any winning combination is found, false otherwise
}

// TODO: Create a function called 'checkTie' (no parameters)
function checkTie() {
    // TODO: Return true if all cells in gameBoard are filled (no empty strings)
    // HINT: Use the .every() array method
}


// ===========================================
// STEP 7: RESET GAME FUNCTION
// ===========================================
// TODO: Create a function called 'resetGame' (no parameters)
function resetGame() {
    // TODO: Reset currentPlayer to 'X'

    // TODO: Reset gameBoard to array of 9 empty strings

    // TODO: Set gameActive to true

    // TODO: Clear all cells:
    //   - Loop through all cells
    //   - Set textContent to empty string
    //   - Remove 'x' and 'o' CSS classes

    // TODO: Reset the display:
    //   - Update current player display
    //   - Clear message display
    //   - Remove 'win' and 'tie' classes from message display
}


// ===========================================
// STEP 8: ADD EVENT LISTENERS
// ===========================================
// TODO: Add click event listener to each cell (use handleCellClick function)

// TODO: Add click event listener to reset button (use resetGame function)


// ===========================================
// TESTING CHECKLIST
// ===========================================
/*
Test your game by checking:
□ Players can click cells to make moves
□ Players alternate turns (X, then O, then X, etc.)
□ Can't click on already filled cells
□ Game detects wins (rows, columns, diagonals)
□ Game detects ties (board full, no winner)
□ Reset button works
□ Win/tie messages display correctly
□ Current player indicator updates

DEBUGGING TIPS:
- Use console.log() to check variable values
- Use browser developer tools to inspect errors
- Test one function at a time
- Start by implementing basic functionality first
*/