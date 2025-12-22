
          

           function getComputerChoice () {
         let randomizer = Math.floor(Math.random()* 3 )
          if (randomizer == 1) {
            return "rock"; 
        } 
          if (randomizer == 2) {
                return "scissors"; 
            }
          if (randomizer == 0) {
            return "paper";
          }
           }
         
           
           function getHumanChoice () {
            let userInput = prompt ("Rock, paper or scissors?");
            const userInputLC = userInput.toLowerCase();
              return userInputLC;
           }
           
            
           let humanScore = 0;
           let computerScore = 0;
           function playGame (){

           function playRound (humanChoice,computerChoice) {
             
           if ((humanChoice === "rock" && computerChoice === "scissors") ||
           (humanChoice === "scissors" && computerChoice === "paper") ||
           (humanChoice === "paper" && computerChoice === "rock")) {
             humanScore++;
             console.log("You win. Humans are better than robots!");
           }
           else if ((humanChoice === "rock" && computerChoice === "paper") ||
            (humanChoice === "scissors" && computerChoice === "rock") ||
            (humanChoice === "paper" && computerChoice === "scissors")) {
              computerScore++;
              console.log("You lose. You loser...We're doomed...");
            }
            else if ((humanChoice === "paper" && computerChoice === "paper") ||
            (humanChoice === "rock" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "scissors")) {
              console.log("It's a draw...");
              
            }
          else {
              console.log("Invalid input...you are better than that.");
            }
          }
           const humanSelection = getHumanChoice();
           const computerSelection = getComputerChoice();
            

           playRound(humanSelection, computerSelection);
         
           }
            
          console.log (playGame());
          console.log (playGame());
          console.log (playGame());
          console.log (playGame());
          console.log (playGame());

          console.log ("Your results are" + " " + humanScore + ":" + computerScore)
          

        
           