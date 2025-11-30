// 勝敗判定（既存のものを流用）
export const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};

// --- Minimax アルゴリズム (最強AI) ---

// 盤面の評価関数
const evaluate = (squares) => {
  const winner = calculateWinner(squares);
  if (winner === 'O') return 10; // AI(O)が勝ち
  if (winner === 'X') return -10; // プレイヤー(X)が勝ち
  return 0; // 引き分け
};

// Minimax法本体
const minimax = (squares, depth, isMaximizing) => {
  const score = evaluate(squares);

  // 勝負がついている、または盤面が埋まっている場合
  if (score === 10) return score - depth; // 早く勝つほど高評価
  if (score === -10) return score + depth; // 遅く負けるほどマシ
  if (!squares.includes(null)) return 0;

  if (isMaximizing) {
    let best = -1000;
    for (let i = 0; i < 9; i++) {
      if (squares[i] === null) {
        squares[i] = 'O';
        // 再帰的に呼び出す
        best = Math.max(best, minimax(squares, depth + 1, false));
        squares[i] = null; // 元に戻す
      }
    }
    return best;
  } else {
    let best = 1000;
    for (let i = 0; i < 9; i++) {
      if (squares[i] === null) {
        squares[i] = 'X';
        best = Math.min(best, minimax(squares, depth + 1, true));
        squares[i] = null;
      }
    }
    return best;
  }
};

// 最善手を探す関数（AIがこれを呼び出す）
export const getBestMove = (squares) => {
  let bestVal = -1000;
  let bestMove = -1;

  for (let i = 0; i < 9; i++) {
    if (squares[i] === null) {
      squares[i] = 'O'; // AIの手を仮置き
      const moveVal = minimax(squares, 0, false);
      squares[i] = null; // 元に戻す

      if (moveVal > bestVal) {
        bestMove = i;
        bestVal = moveVal;
      }
    }
  }
  return bestMove;
};