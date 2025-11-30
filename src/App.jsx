import React, { useState } from 'react';
import './App.css';

// 勝敗判定のロジック
const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // 横
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // 縦
    [0, 4, 8], [2, 4, 6],            // 斜め
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

const Square = ({ value, onSquareClick, isWinningSquare }) => {
  return (
    <button
      className={`square ${value === 'X' ? 'x-style' : 'o-style'} ${isWinningSquare ? 'winning' : ''}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
};

export default function Game() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(Boolean);

  const handleClick = (i) => {
    if (squares[i] || winner) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  // ステータス表示の生成
  let status;
  if (winner) {
    status = `Winner: ${winner} 🎉`;
  } else if (isDraw) {
    status = "Draw! 🤝";
  } else {
    status = `Next Player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="game-container">
      <div className="glass-panel">
        <h1 className="title">Tic Tac Toe</h1>
        <div className="status-bar">{status}</div>
        
        <div className="board">
          {squares.map((square, i) => (
            <Square
              key={i}
              value={square}
              onSquareClick={() => handleClick(i)}
            />
          ))}
        </div>

        <button className="reset-btn" onClick={resetGame}>
          Reset Game
        </button>
      </div>
      
      {/* 背景の装飾用サークル */}
      <div className="circle circle-1"></div>
      <div className="circle circle-2"></div>
    </div>
  );
}