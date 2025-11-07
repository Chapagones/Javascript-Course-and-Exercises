let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    losses: 0,
    ties: 0
};

updateScoreElement();

function updateResultElement(resultText){
    document.querySelector('.js-result').innerHTML = resultText;
}

function updateMovesElement(myMove, computerMove){
    document.querySelector('.js-moves').innerHTML = `You <img src="images/${myMove}-emoji.png" class="move-icon"> <img src="images/${computerMove}-emoji.png" class="move-icon"> Computer`;
}

function updateScoreElement(){
    document.querySelector('.js-score').innerHTML = `Score: ${score.wins} Wins, ${score.losses} Losses, ${score.ties} Ties`;
}

function pickComputerMove(myMove){
    let randomNumber = Math.random();
    let computerMove = '';

    if(randomNumber < 0.33){
        computerMove = 'Rock';
    } else if (randomNumber < 0.66){
        computerMove = 'Paper';
    } else {
        computerMove = 'Scissors';
    }

    if(myMove === computerMove){
        score.ties += 1;
        updateResultElement(`It is a tie!`);
        updateMovesElement(myMove, computerMove);
    } else if (
        (myMove === 'Rock' && computerMove === 'Scissors') ||
        (myMove === 'Paper' && computerMove === 'Rock') ||
        (myMove === 'Scissors' && computerMove === 'Paper')
    ){
        score.wins += 1;
        updateResultElement(`You win!`);
        updateMovesElement(myMove, computerMove);
    } else {
        score.losses += 1;
        updateResultElement(`I win!`);
        updateMovesElement(myMove, computerMove);
    }
    localStorage.setItem('score', JSON.stringify(score));
    updateScoreElement();
}