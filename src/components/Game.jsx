import React, { useState, useEffect } from 'react';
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
  const [xIsNext, setXIsNext] = useState(true); // trueならX(Human)の番
  const [isAiThinking, setIsAiThinking] = useState(false);

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(Boolean);

  // --- AIのターン制御 ---
  useEffect(() => {
    // 1人用モード かつ 決着がついていない かつ AI(O)のターン かつ AI思考中でない場合
    if (mode === 'solo' && !xIsNext && !winner && !isDraw && !isAiThinking) {
      // 少しだけ待ってから打つ（人間味を出すため）
      const timeOutId = setTimeout(() => {
        setIsAiThinking(true);
        const bestMove = getBestMove([...squares]); // AIに考えさせる
        if (bestMove !== -1) {
          handleMove(bestMove);
        }
        setIsAiThinking(false);
      }, 600); // 0.6秒待つ

      return () => clearTimeout(timeOutId);
    }
  }, [xIsNext, mode, winner, isDraw]);

  // マスをクリックした時の処理
  const handleClick = (i) => {
    // 既に埋まっている、勝者がいる、またはAIが思考中なら何もしない
    if (squares[i] || winner || (mode === 'solo' && !xIsNext)) return;
    handleMove(i);
  };

  // 実際にマスを埋める処理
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