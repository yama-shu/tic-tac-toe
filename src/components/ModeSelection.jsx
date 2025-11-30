import React from 'react';

const ModeSelection = ({ onSelectMode }) => {
  return (
    <div className="glass-panel selection-panel">
      <h1 className="title">Tic Tac Toe</h1>
      <p className="subtitle">ゲームモードを選択</p>
      
      <div className="button-group">
        <button 
          className="mode-btn" 
          onClick={() => onSelectMode('solo')}
        >
          👤 vs 🤖<br/>
          <span>一人用</span>
          <small>(Unbeatable AI)</small>
        </button>

        <button 
          className="mode-btn" 
          onClick={() => onSelectMode('duo')}
        >
          👤 vs 👤<br/>
          <span>二人用</span>
          <small>(Play with friend)</small>
        </button>
      </div>
    </div>
  );
};

export default ModeSelection;