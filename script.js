 let board = ["","","","","","","","",""];  
    let currentPlayer = "X";
    let gameActive = true;

    function makeMove(cell, index) {
      if (board[index] !== "" || !gameActive) return;

      board[index] = currentPlayer;     // put X or O in array
      cell.textContent = currentPlayer; // show on screen

      if (checkWin()) {
        document.getElementById("status").textContent = currentPlayer + " wins!";
        gameActive = false;
      } else if (!board.includes("")) {
        document.getElementById("status").textContent = "It's a draw!";
        gameActive = false;
      } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        document.getElementById("status").textContent = "Player " + currentPlayer + "'s turn";
      }
    }

    function checkWin() {
      let wins = [
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // cols
        [0,4,8],[2,4,6]          // diagonals
      ];
      return wins.some(p => board[p[0]] && board[p[0]]===board[p[1]] && board[p[0]]===board[p[2]]);
    }

    function resetGame() {
      board = ["","","","","","","","",""];
      currentPlayer = "X";
      gameActive = true;
      document.getElementById("status").textContent = "Player X's turn";
      document.querySelectorAll(".cell").forEach(c => c.textContent = "");
    }