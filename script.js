let board = document.getElementById('board');
let status = document.getElementById('status');
let player1, player2, currentPlayer;
let gameState = Array(9).fill(null);

function startGame() {
  player1 = document.getElementById('player1').value;
  player2 = document.getElementById('player2').value;
  currentPlayer = player1;
  document.getElementById('setup').style.display = 'none';
  document.getElementById('game').style.display = 'block';
  createBoard();
}

function createBoard() {
  board.innerHTML = '';
  gameState.forEach((cell, index) => {
    const div = document.createElement('div');
    div.className = 'cell';
    div.addEventListener('click', () => makeMove(index));
    if (cell) {
      div.innerHTML = `<img src="assets/${cell}.png" alt="${cell}">`;
    }
    board.appendChild(div);
  });
}

function playSound(pokemon) {
  const audio = new Audio(`assets/sounds/${pokemon}.mp3`);
  audio.play();
}

function makeMove(index) {
  if (!gameState[index]) {
    gameState[index] = currentPlayer;
    playSound(currentPlayer);
    currentPlayer = currentPlayer === player1 ? player2 : player1;
    checkWinner();
    createBoard();
  }
}

function checkWinner() {
  const combos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (let combo of combos) {
    const [a,b,c] = combo;
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      status.textContent = `${gameState[a]} vince!`;
      highlightWinner(combo);
      return;
    }
  }
}

function highlightWinner(combo) {
  const cells = document.querySelectorAll('.cell');
  combo.forEach(index => {
    cells[index].classList.add('winner');
  });
  const winSound = new Audio('assets/sounds/win.mp3');
  winSound.play();
}

function resetGame() {
  gameState = Array(9).fill(null);
  currentPlayer = player1;
  status.textContent = '';
  createBoard();
}
