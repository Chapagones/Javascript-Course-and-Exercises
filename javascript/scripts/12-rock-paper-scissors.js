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

let isAutoPlaying = false;
let intervalID;

//const autoPlay = ()=>{

//};
function autoPlay(){
    if(!isAutoPlaying){
        document.querySelector('.js-auto-button').innerHTML = 'Stop Playing';
        intervalID = setInterval(() =>{
        let randomNumber = Math.random();
        let move = '';

        if(randomNumber < 0.33){
            move = 'Rock';
        } else if (randomNumber < 0.66){
            move = 'Paper';
        } else {
            move = 'Scissors';
        }
            pickComputerMove(move);
        }, 1000);
        isAutoPlaying = true;
    } else{
        document.querySelector('.js-auto-button').innerHTML = 'Auto Play';
        clearInterval(intervalID);
        isAutoPlaying = false;
    }
}

document.querySelector('.js-auto-button').addEventListener('click', autoPlay);
document.body.addEventListener('keydown', (event) => {
    if(event.key === 'a'){
        autoPlay();
    }
});

document.querySelector('.js-reset-button').addEventListener('click', () => {
    const html = `<div>Are you sure you want to reset the score?</div>
    <button class="yes-button js-yes-button">Yes</button>
    <button class="no-button js-no-button">No</button>`;

    document.querySelector('.reset-message').innerHTML = html;

    document.querySelector('.js-yes-button').addEventListener('click', () => {
        score.wins=0;
        score.losses=0;
        score.ties=0;
        localStorage.removeItem('score');
        updateScoreElement();
        document.querySelector('.reset-message').innerHTML = '';
    });

    document.querySelector('.js-no-button').addEventListener('click', () => {
        document.querySelector('.reset-message').innerHTML = '';
    });
});



document.querySelector('.js-rock-button').addEventListener('click', () => {
    pickComputerMove('Rock');
});
document.querySelector('.js-paper-button').addEventListener('click', () => {
    pickComputerMove('Paper');
});
document.querySelector('.js-scissors-button').addEventListener('click', () => {
    pickComputerMove('Scissors');
});

document.body.addEventListener('keydown', (event) => {
    if(event.key === 'r'){
        pickComputerMove('Rock');
    }else if(event.key === 'p'){
        pickComputerMove('Paper');
    }else if(event.key === 's'){
        pickComputerMove('Scissors');
    }
})