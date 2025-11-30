import React, { useState } from 'react';
import './App.css';
import ModeSelection from './components/ModeSelection';
import Game from './components/Game';

export default function App() {
  // mode: null (選択画面), 'solo' (1人用), 'duo' (2人用)
  const [gameMode, setGameMode] = useState(null);

  return (
    <div className="game-container">
      {/* gameModeがnullなら選択画面、それ以外ならゲーム画面を表示 */}
      {!gameMode ? (
        <ModeSelection onSelectMode={setGameMode} />
      ) : (
        <Game mode={gameMode} onBack={() => setGameMode(null)} />
      )}
      
      {/* 背景の装飾 */}
      <div className="circle circle-1"></div>
      <div className="circle circle-2"></div>
    </div>
  );
}