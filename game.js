// Step 1: Computer's random choice
function getComputerChoice() {
  let randomNumber = Math.floor(Math.random() * 3);

  if (randomNumber === 0) {
    return "rock";
  } else if (randomNumber === 1) {
    return "paper";
  } else {
    return "scissors";
  }
}

// Step 2: Human choice
function getHumanChoice() {
  return prompt("Enter rock, paper, or scissors:").toLowerCase();
}

// Step 3: Track scores globally
let humanScore = 0;
let computerScore = 0;

// Step 4: Play one round
function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}`);
    humanScore++;
  } else {
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
    computerScore++;
  }

  console.log(`Score: Human ${humanScore} - Computer ${computerScore}`);
}

// Step 5: Play 3 rounds
function playGame() {
  for (let i = 1; i <= 3; i++) {
    console.log(`--- Round ${i} ---`);
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }

  console.log("--- Final Result ---");
  if (humanScore > computerScore) {
    console.log("You win the game!");
  } else if (computerScore > humanScore) {
    console.log("You lose the game!");
  } else {
    console.log("The game is a tie!");
  }
}

// Run the game
playGame();
