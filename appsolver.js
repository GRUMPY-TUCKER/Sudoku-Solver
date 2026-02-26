// Getting the HTML element that will contain the Sudoku board
const boardElement = document.getElementById("sudoku-board")

// Store the current puzzle state
let puzzle=[]

// Store the original puzzle to allow reset functionality
let originalPuzzle=[]

// Track which cell is currently selected by the user
let selectedCell=null

/* TIMER */

// Counter for elapsed seconds
let seconds=0

// Variable to store the interval ID for the timer
let timerInterval=null

// Function to initialize and start the timer
function startTimer(){

  // Clear any existing timer interval
  clearInterval(timerInterval)
  
  // Reset seconds counter to 0
  seconds=0
  
  // Set up an interval that runs every 1000 milliseconds = 1 second
  timerInterval=setInterval(()=>{
    // Increment seconds by 1
    seconds++
    
    // Calculate minutes by dividing seconds by 60
    let m=Math.floor(seconds/60)

    // Calculate remaining seconds using modulo operator
    let s=seconds%60
    
    // Update the timer display with formatted time (MM:SS)
    document.getElementById("timer").textContent = `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`
    
  },1000)
  
}

/* CREATE BOARD */

// Function to create the 9x9 Sudoku board grid
function createBoard(){

  // Clear any existing board HTML
  boardElement.innerHTML=""
  
  // Loop through 9 rows
  for(let r=0;r<9;r++){
    // Loop through 9 columns
    for(let c=0;c<9;c++){
      
      // Create a new div element for each cell
      let cell=document.createElement("div")
      
      // Add the "cell" class for styling
      cell.classList.add("cell")
      
      // Store row number as a data attribute
      cell.dataset.row=r

      // Store column number as a data attribute
      cell.dataset.col=c
      
      // Add thick bottom border to cells at the end of each 3x3 sub-box
      if((r+1)%3===0 && r!==8){
        cell.classList.add("row-border")
      }
      
      // Add the cell to the board element
      boardElement.appendChild(cell)
      
    }
  }
  
}

/* LOAD BOARD */

// Function to populate the board with puzzle values
function loadBoard(board){
  // Select all cells from the DOM
  const cells=document.querySelectorAll(".cell")
  
  // Loop through each cell
  cells.forEach((cell,i)=>{
    
    // Calculate row from cell index
    let r=Math.floor(i/9)

    // Calculate column from cell index
    let c=i%9
    
    // Set cell text content; display empty string if cell is "." (empty)
    cell.textContent=board[r][c]==="."?"":board[r][c]
    
    // If cell is not empty (not "."), mark it as fixed (cannot be changed)
    if(board[r][c]!=="."){

      cell.classList.add("fixed")

    }else{

      // Otherwise, remove the fixed class
      cell.classList.remove("fixed") 

    }
    
  })
  
}

/* SELECT CELL */

// Add a click event listener to the entire document
document.addEventListener("click",e=>{
  
  // Check if a cell was clicked
  if(e.target.classList.contains("cell")){
    
    // Remove "selected" class from all cells to deselect them
    document.querySelectorAll(".cell").forEach(c=>c.classList.remove("selected"))
    
    // Set the clicked cell as the selected cell
    selectedCell=e.target

    // Add "selected" class to the clicked cell for highlighting
    selectedCell.classList.add("selected")
    
  }
  
})

/* KEYPAD INPUT */

// Select all number buttons (1-9) and add click handlers
document.querySelectorAll(".digit").forEach(btn=>{
  
  // Set onclick handler for each number button
  btn.onclick=()=>{
    
    // Return early if no cell is selected
    if(!selectedCell) return
    // Return early if the selected cell is fixed (part of original puzzle)
    if(selectedCell.classList.contains("fixed")) return
    
    // Set the selected cell's text to the button's number
    selectedCell.textContent=btn.textContent
    
  }
  
})

/* ERASE */

// Add click handler to the erase button
document.getElementById("erase").onclick=()=>{
  
  // Check if a cell is selected and it's not a fixed cell
  if(selectedCell && !selectedCell.classList.contains("fixed")){
    // Clear the cell's content
    selectedCell.textContent=""
  }
  
}

/*VALIDATION FOR SUBMIT*/

    // function isValid(row, col, digit) {

    //     for (let i = 0; i < 9; i++) {

    //         // Rule 1: Check the entire row
    //         if (board[row][i] === digit) {
    //             return false;
    //         }

    //         // Rule 2: Check the entire column
    //         if (board[i][col] === digit) {
    //             return false;
    //         }

    //         // Rule 3: Check the 3x3 sub-box
    //         // Find the starting row & col of the 3x3 box
    //         const boxRow = 3 * Math.floor(row / 3) + Math.floor(i / 3);
    //         const boxCol = 3 * Math.floor(col / 3) + (i % 3);

    //         if (board[boxRow][boxCol] === digit) {
    //             return false;
    //         }
    //     }

    //     // If no conflicts found, placement is valid
    //     return true;
    // }

// Function to validate a completed board
function isValidSolution(board) {
  // RULE 1 : Check each row
  for (let r = 0; r < 9; r++) {
    let rowSet = new Set();
    for (let c = 0; c < 9; c++) {
      let digit = board[r][c];
      if (digit === "." || rowSet.has(digit)) return false;
      rowSet.add(digit);
    }
  }
  
  // RULE 2 : Check each column
  for (let c = 0; c < 9; c++) {
    let colSet = new Set();
    for (let r = 0; r < 9; r++) {
      let digit = board[r][c];
      if (digit === "." || colSet.has(digit)) return false;
      colSet.add(digit);
    }
  }
  
  // RULE 3 : Check each 3x3 box
  for (let boxRow = 0; boxRow < 9; boxRow += 3) {
    for (let boxCol = 0; boxCol < 9; boxCol += 3) {
      let boxSet = new Set();
      for (let r = boxRow; r < boxRow + 3; r++) {
        for (let c = boxCol; c < boxCol + 3; c++) {
          let digit = board[r][c];
          if (digit === "." || boxSet.has(digit)) return false;
          boxSet.add(digit);
        }
      }
    }
  }
  
  return true;
}

// Add click handler for the submit button
const submitBtn = document.getElementById("submit");
if (submitBtn) {
  submitBtn.onclick = () => {
    let board = readBoard();
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (board[r][c] === ".") {
          alert("The puzzle is not fully filled.");
          return;
        }
      }
    }
    if (!isValidSolution(board)) {
      alert("Incorrect solution. Please check your entries.");
      return;
    }
    alert("Congratulations! You solved the puzzle.");
  };
}

/* VALIDATION */

// Function to check if placing a digit at a position is valid
function isValid(board,row,col,digit){
  
  // Loop through all 9 cells in the row and column
  for(let i=0;i<9;i++){
    
    // Rule 1 : Check if the digit already exists in the same row
    if(board[row][i]===digit) return false
    // Rule 2 : Check if the digit already exists in the same column
    if(board[i][col]===digit) return false
    
    // Rule 3 : Calculate the row index in the 3x3 box
    let boxRow=3*Math.floor(row/3)+Math.floor(i/3)
    // Rule 3 : Calculate the column index in the 3x3 box
    let boxCol=3*Math.floor(col/3)+(i%3)
    
    // Rule 3 : Check if the digit already exists in the same 3x3 box
    if(board[boxRow][boxCol]===digit) return false
  }
  
  // If we get here, the digit is valid
  return true
  
}

/* SOLVER */

// Function to solve the Sudoku puzzle using backtracking algorithm
function solveSudoku(board){
  
  // Inner recursive function to implement backtracking
  function backtrack(){
    
    // Loop through all rows
    for(let r=0;r<9;r++){
      // Loop through all columns
      for(let c=0;c<9;c++){
        
        // If cell is empty (contains ".")
        if(board[r][c]==="."){
          
          // Try each digit from 1 to 9
          for(let d=1;d<=9;d++){
            
            // Convert digit to string
            let digit=d.toString()
            
            // Check if this digit is valid for this position
            if(isValid(board,r,c,digit)){
              
              // Place the digit in the cell
              board[r][c]=digit
              
              // Recursively try to solve the rest of the board
              if(backtrack()) return true
              
              // If unsuccessful, backtrack by removing the digit
              board[r][c]="."
              
            }
            
          }
          
          // No digit works for this cell, backtrack
          return false
          
        }
        
      }
    }
    
    // All cells are filled, puzzle is solved
    return true
    
  }
  
  // Start the backtracking process
  backtrack()
  
}

/* GENERATE BOARD */

// Function to generate a complete solved Sudoku board
function generateSolvedBoard(){
  
  // Create a 9x9 board filled with "." (empty cells)
  let board=[...Array(9)].map(()=>Array(9).fill("."))
  
  // Inner function to fill the board with valid numbers
  function fill(){
    
    // Loop through all rows
    for(let r=0;r<9;r++){
      // Loop through all columns
      for(let c=0;c<9;c++){
        
        // If cell is empty
        if(board[r][c]==="."){
          
          // Create an array of digits 1-9
          let nums=["1","2","3","4","5","6","7","8","9"]
          
          // Shuffle the array randomly
          nums.sort(()=>Math.random()-0.5)
          
          // Try each shuffled number
          for(let n of nums){
            
            // Check if this number is valid for this position
            if(isValid(board,r,c,n)){
              
              // Place the number in the cell
              board[r][c]=n
              
              // Recursively fill the rest of the board
              if(fill()) return true
              
              // If unsuccessful, remove the number and try the next one
              board[r][c]="."
              
            }
            
          }
          
          // No number works, backtrack
          return false
          
        }
        
      }
    }
    
    // Board is completely filled
    return true
    
  }
  
  // Start the filling process
  fill()
  
  // Return the completed board
  return board
  
}

/* REMOVE CELLS */

// Function to create a puzzle by removing cells from a solved board
function removeCells(board,count=45){

   //count = 45 -> The number of cells to remove (by default) . This default creates a medium difficuty puzzle with 36bclues remaining 
  
  // Create a copy of the solved board
  let puzzle=board.map(r=>[...r])
  
  // Counter for how many cells have been removed
  let removed=0
  
  // Keep removing cells until we reach the target count
  while(removed<count){
    
    // Generate random row (0-8)
    let r=Math.floor(Math.random()*9)

    // Generate random column (0-8)
    let c=Math.floor(Math.random()*9)
    
    // If the cell is not already empty
    if(puzzle[r][c]!=="."){
      // Remove the cell by setting it to "."
      puzzle[r][c]="."
      // Increment removed counter
      removed++
    }
    
  }
  
  // Return the puzzle with cells removed
  return puzzle
  
}

/* DAILY PUZZLE --> Linkedin approach */

// Function to generate a seed based on today's date
function getDailySeed(){
  
  // Get today's date
  let today=new Date()
  
  // Return a unique number based on year, month, and day
  return today.getFullYear()*10000+ (today.getMonth()+1)*100+ today.getDate()
  
}

// Function to generate a pseudo-random number from a seed
function seededRandom(seed){
  
  // Use sine function to generate a deterministic pseudo-random number
  let x=Math.sin(seed++)*10000
  // Return the decimal part
  return x-Math.floor(x)
  
}

// Function to generate the same Sudoku puzzle every day
function generateDailySudoku(){
  
  // Get the seed based on today's date
  let seed=getDailySeed()
  
  // Override Math.random with our seeded version
  Math.random=function(){
    // Increment seed to get next random number
    seed++
    // Return seeded random number
    return seededRandom(seed)
  }
  
  // Generate a completely solved board
  let solved=generateSolvedBoard()
  
  // Remove cells to create the puzzle
  return removeCells(solved,45)
  
}

/* HINT */

// Function to read the current board state from the DOM
function readBoard(){
  
  // Select all cells from the DOM
  const cells = document.querySelectorAll(".cell")
  
  // Create a 9x9 array filled with "." (empty)
  let board = Array.from({length:9},()=>Array(9).fill("."))
  
  // Loop through each cell and populate the board array
  cells.forEach((cell,i)=>{
    
    // Calculate row from cell index
    let r = Math.floor(i/9)
    // Calculate column from cell index
    let c = i % 9
    
    // Get the cell's text content or "." if empty
    board[r][c] = cell.textContent || "."
    
  })
  
  // Return the board state
  return board
}

// Add click handler to the hint button
document.getElementById("hint").onclick = () => {
  
  // Read the current board state from the DOM
  let currentBoard = readBoard()
  
  // Create a deep copy of the current board
  //JSON.stringify to convert objects into JSON
  //JSON.parse to convert JSON back into an object.
  let solvedBoard = JSON.parse(JSON.stringify(currentBoard))
  
  // Solve the copied board
  solveSudoku(solvedBoard)
  
  // Loop through the board to find the first empty cell
  for(let r=0;r<9;r++){
    for(let c=0;c<9;c++){
      
      // If we find an empty cell in the current board
      if(currentBoard[r][c] === "."){
        
        // Calculate the cell's index
        let index = r*9 + c
        
        // Fill the empty cell with the solution
        document.querySelectorAll(".cell")[index].textContent = solvedBoard[r][c]
        
        // Return early (provide only one hint)
        return
        
      }
      
    }
  }
  
}

/* DARK MODE */

// Add click handler to the theme toggle button
document.getElementById("themeToggle").onclick=()=>{
  
  // Toggle the "dark" class on the body element
  document.body.classList.toggle("dark")
  
}

/* INIT */

// Create the initial 9x9 board grid
createBoard()

// Generate a daily Sudoku puzzle
puzzle=generateDailySudoku()

// Save the original puzzle state for resetting
originalPuzzle=puzzle.map(r=>[...r])

// Load the puzzle onto the board
loadBoard(puzzle)

// Start the timer
startTimer()

// // Function to check if the board is fully and correctly solved
// function checkWin() {
//   let board = readBoard();
//   // Check for any empty cells
//   for (let r = 0; r < 9; r++) {
//     for (let c = 0; c < 9; c++) {
//       if (board[r][c] === ".") return;
//       if (!isValid(board, r, c, board[r][c])) return;
//     }
//   }
//   // If all cells are filled and valid, show success message
//   alert("Congratulations! You solved the puzzle.");
// }