
         

           function getComputerChoice () {
         let randomizer = Math.floor(Math.random()* 3 )
          if (randomizer == 1) {
            return "rock"; 
        } 
          else if (randomizer ==2) {
                return "scissors"; 
            }
          else {
            return "paper";
          }
           }

           
           function getHumanChoice () {
            let userInput = prompt ("Rock, paper or scissors?");
          
            const userInputLC = userInput.toLowerCase();
              return userInputLC;
           }
           console.log(getHumanChoice())
           let humanChoice = 0;
          let computerChoice = 0;
            
          function playRound (humanChoice,computerChoice) {

          }
            
           //commit//