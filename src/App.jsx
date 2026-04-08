import { useState } from 'react'
import './App.css'

const MOVES = [
  { name: 'Rock', emoji: '✊', beats: 'Scissors' },
  { name: 'Paper', emoji: '✋', beats: 'Rock' },
  { name: 'Scissors', emoji: '✌️', beats: 'Paper' }
];

function App() {
  const [playerMove, setPlayerMove] = useState(null)
  const [computerMove, setComputerMove] = useState(null)
  const [winner, setWinner] = useState("")
  const [scores, setScores] = useState({ player: 0, computer: 0 })

  const handlePlay = (move) => {
    const randomIdx = Math.floor(Math.random() * MOVES.length);
    const computer = MOVES[randomIdx];
    
    setPlayerMove(move);
    setComputerMove(computer);

    if (move.name === computer.name) {
      setWinner("It's a Tie!");
    } else if (move.beats === computer.name) {
      setWinner("You Won!");
      setScores(prev => ({ ...prev, player: prev.player + 1 }));
    } else {
      setWinner("Computer Won!");
      setScores(prev => ({ ...prev, computer: prev.computer + 1 }));
    }
  }

  const handleReset = () => {
    setPlayerMove(null);
    setComputerMove(null);
    setWinner("");
    setScores({ player: 0, computer: 0 });
  }

  return (
    <main className="game-container">
      <header>
        <h1>Rock Paper Scissors</h1>
        <div className="score-board">
          <div>Player: <span>{scores.player}</span></div>
          <div>Computer: <span>{scores.computer}</span></div>
        </div>
      </header>

      <div className="choice-grid">
        {MOVES.map((move) => (
          <button 
            key={move.name} 
            className="choice-btn"
            onClick={() => handlePlay(move)}
            aria-label={`Choose ${move.name}`}
          >
            <span className="emoji">{move.emoji}</span>
            <span>{move.name}</span>
          </button>
        ))}
      </div>

      <section className="result-section">
        {winner ? (
          <>
            <div className="moves-display">
              <div className="move-item">
                <span className="emoji">{playerMove.emoji}</span>
                <span>You</span>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800 }}>VS</div>
              <div className="move-item">
                <span className="emoji">{computerMove.emoji}</span>
                <span>CPU</span>
              </div>
            </div>
            <h2 className="winner-text">{winner}</h2>
          </>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>Choose your move to start!</p>
        )}
      </section>

      <button className="restart-btn" onClick={handleReset}>
        Reset Game
      </button>
    </main>
  )
}

export default App
