import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti'; // ライブラリをインポート
import { calculateWinner, getBestMove } from '../utils/logic';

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

const Game = ({ mode, onBack }) => {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [isAiThinking, setIsAiThinking] = useState(false);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(Boolean);

  // --- 花吹雪エフェクト (新規追加) ---
  useEffect(() => {
    if (winner) {
      // 勝者が出たら花吹雪を発射！
      triggerConfetti();
    }
  }, [winner]); // winnerの値が変わるたびに実行される

  const triggerConfetti = () => {
    // 画面の左右から中央に向けて発射する設定
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 1000, // パネルより手前に表示
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };
  // ------------------------------------

  // AIのターン制御
  useEffect(() => {
    if (mode === 'solo' && !xIsNext && !winner && !isDraw && !isAiThinking) {
      const timeOutId = setTimeout(() => {
        setIsAiThinking(true);
        const bestMove = getBestMove([...squares]);
        if (bestMove !== -1) {
          handleMove(bestMove);
        }
        setIsAiThinking(false);
      }, 600);

      return () => clearTimeout(timeOutId);
    }
  }, [xIsNext, mode, winner, isDraw]);

  const handleClick = (i) => {
    if (squares[i] || winner || (mode === 'solo' && !xIsNext)) return;
    handleMove(i);
  };

  const handleMove = (i) => {
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setIsAiThinking(false);
  };

  let status;
  if (winner) {
    status = `Winner: ${winner} 🎉`;
  } else if (isDraw) {
    status = "Draw! 🤝";
  } else if (mode === 'solo' && !xIsNext) {
    status = "AI is thinking... 🤔";
  } else {
    status = `Next Player: ${xIsNext ? 'X' : 'O'}`;
  }

  return (
    <div className="glass-panel">
      <div className="header-row">
        <button className="back-btn" onClick={onBack}>← Back</button>
        <h2 className="game-mode-label">{mode === 'solo' ? 'vs AI' : 'vs Human'}</h2>
      </div>
      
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
  );
};

export default Game;