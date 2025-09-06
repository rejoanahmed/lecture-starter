// ===========================================
// CALCULATOR PROJECT - STUDENT STARTER CODE
// ===========================================
// Your task: Implement all the functions below to create a working calculator
// The HTML and CSS are already complete - you only need to write JavaScript!

// ===========================================
// STEP 1: GET THE DISPLAY ELEMENT
// ===========================================
// TODO: Get the display element using document.getElementById('result')
// Store it in a variable called 'display'


// ===========================================
// STEP 2: APPEND TO DISPLAY FUNCTION
// ===========================================
// TODO: Create a function called 'appendToDisplay' that takes a 'value' parameter
function appendToDisplay(value) {
    // TODO: Implement validation rules:

    // TODO: If display is empty AND value is an operator (+, -, *, /), do nothing (return early)
    // HINT: Check if display.value === '' and value is one of the operators

    // TODO: If last character is already an operator AND value is also an operator:
    //   - Replace the last operator with the new one
    //   - Use display.value.slice(-1) to get the last character
    //   - Use display.value.slice(0, -1) to remove last character
    //   - Then add the new operator

    // TODO: If display shows "Error", clear it first before adding new value

    // TODO: Add the value to the display
    // HINT: Use display.value += value
}


// ===========================================
// STEP 3: CLEAR DISPLAY FUNCTION
// ===========================================
// TODO: Create a function called 'clearDisplay' (no parameters)
function clearDisplay() {
    // TODO: Set the display value to empty string
}


// ===========================================
// STEP 4: DELETE LAST CHARACTER FUNCTION
// ===========================================
// TODO: Create a function called 'deleteLast' (no parameters)
function deleteLast() {
    // TODO: Remove the last character from display
    // HINT: Use display.value.slice(0, -1)
}


// ===========================================
// STEP 5: CALCULATE FUNCTION
// ===========================================
// TODO: Create a function called 'calculate' (no parameters)
function calculate() {
    // TODO: Use try-catch block for error handling

    // TODO: Inside the try block:
    //   1. Get the expression from display.value
    //   2. Replace '×' with '*' for proper calculation (use .replace())
    //   3. Check if expression is empty - if so, return early
    //   4. Check if expression ends with an operator - if so, return early
    //   5. Calculate the result using eval(expression)
    //   6. Check if result is valid (not NaN and is finite)
    //   7. If valid, display the result; if not, display "Error"

    // TODO: In the catch block:
    //   - Display "Error" if any error occurs
}


// ===========================================
// STEP 6: KEYBOARD SUPPORT (ADVANCED)
// ===========================================
// TODO: Add event listener for 'keydown' events on the document
// TODO: Create an event handler function that:
//   - Gets the pressed key from event.key
//   - Handles numbers (0-9) and decimal point (.)
//   - Handles operators (+, -, *, /)
//   - Handles Enter/= for calculation
//   - Handles Escape/C for clear
//   - Handles Backspace for delete
//   - Prevents default browser behavior for certain keys (like / for search)


// ===========================================
// TESTING CHECKLIST
// ===========================================
/*
Test your calculator by checking:
□ Number buttons work (0-9)
□ Decimal point works
□ Basic operations work (+, -, *, /)
□ Clear button (C) works
□ Delete button (⌫) works
□ Equals button (=) calculates correctly
□ Can't start with an operator
□ Operator replacement works (if you press + then -, it should show -)
□ Error handling for invalid expressions
□ Division by zero shows "Error"
□ Keyboard support works (optional)
□ Display shows results correctly

DEBUGGING TIPS:
- Use console.log() to check variable values
- Test one function at a time
- Start with basic number input before adding operations
- Use browser developer tools to see errors
- Test edge cases (empty input, operators only, etc.)

HELPFUL JAVASCRIPT METHODS:
- display.value - gets/sets the display text
- string.slice(start, end) - extracts part of a string
- string.replace(old, new) - replaces text in a string
- eval(expression) - evaluates a mathematical expression (BE CAREFUL!)
- isNaN(value) - checks if value is "Not a Number"
- isFinite(value) - checks if value is a finite number
*/