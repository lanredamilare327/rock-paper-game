let score =JSON.parse(localStorage.getItem('score'))||
{wins: 0,
losses: 0,
ties: 0
};

paragraphScore();


  function playGame (playerMove) {
    const computerMove = pickComputerMove();

    let result;
    if (playerMove === 'scissors') {

      if (computerMove === 'scissors') {
      result = 'Tie.';
      } else if (computerMove === 'rock') {
      result = 'You lose.';
      } else if (computerMove === 'paper') {
      result = 'You win.';
      } else {
      result = 'error';
      }

      } else if (playerMove === 'paper') {
        if (computerMove === 'paper') {
      result = 'Tie.';
      } else if (computerMove === 'rock') {
      result = 'You win.';
      } else if (computerMove === 'scissors') {
      result = 'You lose.';
      } else {
      result = 'error';
      }

      }else if (playerMove === 'rock') {
        if (computerMove === 'rock') {
      result = 'Tie.';
      } else if (computerMove === 'paper') {
      result = 'You lose.';
      } else if (computerMove === 'scissors') {
      result = 'You win.';
      } else {
      result = 'error';
      }

    }
     if (result === 'You win.') {
      score.wins += 1;
    
    }else if (result === 'You lose.') {
      score.losses += 1;
    
    }else if (result === 'Tie.') {
      score.ties += 1;
    }
    

    localStorage.setItem('score', JSON.stringify(score));
    paragraphScore();
document.querySelector('.js-result').innerHTML= `${result}`;
document.querySelector('.js-moves').innerHTML = `
You
  <img src="images/${playerMove}-emoji.png"  class="move-icon"/>
  <img src="images/${computerMove}-emoji.png" class="move-icon">
Computer
`;
 
  }
     

  function paragraphScore () {
  let scoreChange = document.querySelector('.js-score-Element');
scoreChange.innerHTML = `wins:${score.wins}, Losses:${score.losses}, Ties:${score.ties}`;
  }


  function pickComputerMove () {
  const randomNumber = Math.random();
  let computerMove;

  if (randomNumber >= 0 && randomNumber < 1/3) {
    computerMove = 'rock'
  } else if (randomNumber >= 1/3 && randomNumber < 2/3) {
    computerMove = 'scissors'
  } else if (randomNumber >= 2/3 && randomNumber < 1) {
    computerMove = 'paper';
  } else {
    computerMove = 'error';
  }

  return computerMove;
  }

  