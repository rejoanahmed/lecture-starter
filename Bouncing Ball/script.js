// ===========================================
// BOUNCING BALL ANIMATION - STUDENT STARTER CODE
// ===========================================
// Your task: Implement all the functions below to create a bouncing ball animation
// The HTML and CSS are already complete - you only need to write JavaScript!

// ===========================================
// STEP 1: GET CANVAS AND CONTEXT
// ===========================================
// TODO: Get the canvas element using document.getElementById('ballCanvas')
// TODO: Get the 2D drawing context from the canvas using getContext('2d')
// Store these in variables called 'canvas' and 'ctx'


// ===========================================
// STEP 2: CREATE BALL OBJECT
// ===========================================
// TODO: Create a ball object with the following properties:
// - x: 50 (starting x position)
// - y: 50 (starting y position)
// - radius: 20 (ball size)
// - dx: 3 (horizontal speed - pixels per frame)
// - dy: 3 (vertical speed - pixels per frame)
// - color: '#ff6b6b' (ball color - you can choose any color!)


// ===========================================
// STEP 3: ANIMATION CONTROL VARIABLES
// ===========================================
// TODO: Create variables to control the animation:
// - animationId (to store the animation frame ID)
// - isAnimating (boolean to track if animation is running, start with false)


// ===========================================
// STEP 4: DRAW BALL FUNCTION
// ===========================================
// TODO: Create a function called 'drawBall' (no parameters)
function drawBall() {
    // TODO: Start a new path using ctx.beginPath()

    // TODO: Draw a circle using ctx.arc(x, y, radius, startAngle, endAngle)
    // Use ball.x, ball.y, ball.radius, 0, Math.PI * 2

    // TODO: Set the fill color using ctx.fillStyle = ball.color

    // TODO: Fill the circle using ctx.fill()

    // TODO: Close the path using ctx.closePath()
}


// ===========================================
// STEP 5: CLEAR CANVAS FUNCTION
// ===========================================
// TODO: Create a function called 'clearCanvas' (no parameters)
function clearCanvas() {
    // TODO: Clear the entire canvas using ctx.clearRect(x, y, width, height)
    // Use 0, 0, canvas.width, canvas.height to clear everything
}


// ===========================================
// STEP 6: UPDATE BALL POSITION
// ===========================================
// TODO: Create a function called 'updateBall' (no parameters)
function updateBall() {
    // TODO: Move the ball by adding dx to x position and dy to y position

    // TODO: Check for bouncing off walls:

    // TODO: Check right and left walls:


    // TODO: Check top and bottom walls:

}


// ===========================================
// STEP 7: MAIN ANIMATION FUNCTION
// ===========================================
// TODO: Create a function called 'animate' (no parameters)
function animate() {
    // TODO: Clear the canvas

    // TODO: Draw the ball

    // TODO: Update the ball position

    // TODO: If isAnimating is true, request the next animation frame
    // Use: animationId = requestAnimationFrame(animate)
}


// ===========================================
// STEP 8: START ANIMATION FUNCTION
// ===========================================
// TODO: Create a function called 'startAnimation' (no parameters)
function startAnimation() {
    // TODO: Check if animation is not already running
    // If not running, set isAnimating to true and call animate()
}


// ===========================================
// STEP 9: STOP ANIMATION FUNCTION
// ===========================================
// TODO: Create a function called 'stopAnimation' (no parameters)
function stopAnimation() {
    // TODO: Set isAnimating to false

    // TODO: If animationId exists, cancel the animation frame
    // Use: cancelAnimationFrame(animationId)
}


// ===========================================
// STEP 10: RESET BALL FUNCTION
// ===========================================
// TODO: Create a function called 'resetBall' (no parameters)
function resetBall() {
    // TODO: Stop the animation

    // TODO: Reset ball position to starting values:
    // - x: 50
    // - y: 50
    // - dx: 3
    // - dy: 3

    // TODO: Clear the canvas and draw the ball at starting position
}


// ===========================================
// STEP 11: ADD EVENT LISTENERS
// ===========================================
// TODO: Add click event listeners to the buttons:
// - 'startBtn' should call startAnimation
// - 'stopBtn' should call stopAnimation
// - 'resetBtn' should call resetBall


// ===========================================
// STEP 12: INITIAL SETUP
// ===========================================
drawBall();


// ===========================================
// TESTING CHECKLIST
// ===========================================
/*
Test your bouncing ball by checking:
□ Ball appears on the canvas when page loads
□ Start button makes the ball move
□ Ball bounces off all four walls correctly
□ Stop button pauses the animation
□ Reset button returns ball to starting position
□ Ball maintains constant speed
□ Animation is smooth (no flickering)

DEBUGGING TIPS:
- Use console.log() to check ball position values
- Test one function at a time
- Start with drawing a static ball before adding movement
- Use browser developer tools to see errors
- Check that canvas dimensions match your expectations

CANVAS CONCEPTS TO UNDERSTAND:
- Canvas coordinate system: (0,0) is top-left corner
- X increases going right, Y increases going down
- requestAnimationFrame() creates smooth animations
- clearRect() removes previous drawings
- beginPath() and closePath() define drawing operations
- arc() draws circles: arc(x, y, radius, startAngle, endAngle)

PHYSICS CONCEPTS:
- Position += Speed creates movement
- Reversing speed (dx = -dx) creates bouncing
- Ball edges = position ± radius
*/