const result = document.querySelector('.result')
const humanScore = document.querySelector('#human-score')
const machineScore = document.querySelector('#machine-score')
const restartButton = document.querySelector('#restart')
const buttonsBox = document.querySelector('.buttons')

const WINS_TO_CHAMPION = 3 // melhor de 5

let humanScoreNumber = 0
let machineScoreNumber = 0
let gameOver = false

const playHuman = (humanChoice) => {
    if (gameOver) return
    playTheGame(humanChoice, playMachine())
}

const playMachine = () => {
    const choices = ['rock', 'paper', 'scissors']
    const randomNumber = Math.floor(Math.random() * 3)

    return choices[randomNumber]
}

const playTheGame = (human, machine) => {
    const wins = { rock: 'scissors', paper: 'rock', scissors: 'paper' }

    if (human === machine) {
        result.textContent = 'Deu empate'
        return
    }

    if (wins[human] === machine) {
        humanScoreNumber++
        humanScore.textContent = humanScoreNumber
        result.textContent = 'Você ganhou a rodada!'
    } else {
        machineScoreNumber++
        machineScore.textContent = machineScoreNumber
        result.textContent = 'Você perdeu a rodada'
    }

    checkChampion()
}

const checkChampion = () => {
    if (humanScoreNumber === WINS_TO_CHAMPION) {
        endGame('🏆 Parabéns, você é o campeão!')
    } else if (machineScoreNumber === WINS_TO_CHAMPION) {
        endGame('🤖 A máquina é a campeã. Tente de novo!')
    }
}

const endGame = (message) => {
    gameOver = true
    result.textContent = message
    result.classList.add('champion')
    buttonsBox.classList.add('disabled')
    restartButton.classList.remove('hidden')
}

const restartGame = () => {
    humanScoreNumber = 0
    machineScoreNumber = 0
    gameOver = false

    humanScore.textContent = 0
    machineScore.textContent = 0
    result.textContent = ''
    result.classList.remove('champion')
    buttonsBox.classList.remove('disabled')
    restartButton.classList.add('hidden')
}