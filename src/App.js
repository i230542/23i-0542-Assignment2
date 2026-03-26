import React, { useState, useEffect } from 'react';
import './App.css';

const MODES = {
  AGGRESSIVE: [
    { label: 'Wicket', p: 40, color: '#d32f2f', start: 0, end: 40 },
    { label: '0', p: 10, color: '#616161', start: 40, end: 50 },
    { label: '1', p: 10, color: '#388e3c', start: 50, end: 60 },
    { label: '2', p: 10, color: '#fbc02d', start: 60, end: 70 },
    { label: '3', p: 5, color: '#f57c00', start: 70, end: 75 },
    { label: '4', p: 10, color: '#e64a19', start: 75, end: 85 },
    { label: '6', p: 15, color: '#7b1fa2', start: 85, end: 100 }
  ],
  DEFENSIVE: [
    { label: 'Wicket', p: 10, color: '#d32f2f', start: 0, end: 10 },
    { label: '0', p: 40, color: '#616161', start: 10, end: 50 },
    { label: '1', p: 30, color: '#388e3c', start: 50, end: 80 },
    { label: '2', p: 10, color: '#fbc02d', start: 80, end: 90 },
    { label: '4', p: 5, color: '#e64a19', start: 90, end: 95 },
    { label: '6', p: 5, color: '#7b1fa2', start: 95, end: 100 }
  ]
};

function App() {
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [balls, setBalls] = useState(0);
  const [style, setStyle] = useState('AGGRESSIVE');
  const [slider, setSlider] = useState(0);
  const [msg, setMsg] = useState("TAP 'HIT BALL' TO PLAY");

  const isGameOver = wickets >= 2 || balls >= 12;

  // Slider Movement Logic
  useEffect(() => {
    if (isGameOver) return;
    const speed = style === 'AGGRESSIVE' ? 3 : 1.8; // Aggressive is harder to time
    const interval = setInterval(() => {
      setSlider((prev) => (prev >= 100 ? 0 : prev + speed));
    }, 25);
    return () => clearInterval(interval);
  }, [isGameOver, style]);

  const handleShot = () => {
    if (isGameOver) return;

    const currentData = MODES[style];
    
    // SAFETY FIX: Fallback to last segment if 'find' returns undefined at boundary
    const outcome = currentData.find(s => slider >= s.start && slider < s.end) 
                    || currentData[currentData.length - 1];

    if (!outcome) return;

    setBalls(prev => prev + 1);
    
    if (outcome.label === 'Wicket') {
      setWickets(prev => prev + 1);
      setMsg("OUT! CLEAN BOWLED!");
    } else {
      const val = parseInt(outcome.label) || 0;
      setRuns(prev => prev + val);
      setMsg(val >= 4 ? "CRACKING SHOT! BOUNDARY!" : `SCORED ${val} RUNS`);
    }
  };

  const resetGame = () => {
    setRuns(0);
    setWickets(0);
    setBalls(0);
    setMsg("NEW GAME - PLAY BALL!");
    setSlider(0);
    setStyle('AGGRESSIVE');
  };

  return (
    <div className="cricket-app">
      <div className="header-info">
        <h3 style={{color: '#ffd700'}}>Tayyab Suleman | Roll No: 23i-0542</h3>
      </div>
      
      <div className="game-screen">
        {/* Left scoring zones matches Page 1 of PDF */}
        <div className="side-strip left-strip">
          <div className="zone z-0">0 Runs</div><div className="zone z-out">Out</div>
          <div className="zone z-0">0 Runs</div><div className="zone z-4">4 Runs</div>
          <div className="zone z-6">6 Runs</div>
        </div>

        <div className="overlay-board">
          <div className="stat-item"><div className="stat-label">Runs/Wkt</div><div className="stat-val">{runs}/{wickets}</div></div>
          <div className="stat-item"><div className="stat-label">Overs</div><div className="stat-val">{Math.floor(balls/6)}.{balls%6}</div></div>
        </div>

        <div className="batsman-emoji">🏏</div>

        <div className="side-strip right-strip">
          <div className="zone z-6">6 Runs</div><div className="zone z-out">Out</div>
          <div className="zone z-4">4 Runs</div><div className="zone z-0">2 Runs</div>
          <div className="zone z-0">1 Runs</div>
        </div>
      </div>

      <div className="power-section">
        <div className="bar-main">
          {MODES[style].map((seg, i) => (
            <div key={i} style={{width: `${seg.p}%`, background: seg.color, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'10px', fontWeight:'bold', borderRight: '1px solid rgba(0,0,0,0.2)'}}>
              {seg.label}
            </div>
          ))}
          <div className="slider-pin" style={{ left: `${slider}%` }}></div>
        </div>
        {/* Exact probability labels as shown on Page 3 */}
        <div className="scale-numbers">
           <span>0.00</span><span>0.25</span><span>0.50</span><span>0.75</span><span>1.00</span>
        </div>
      </div>

      <div className="controls">
        {!isGameOver ? (
          <>
            <div style={{marginBottom: '15px'}}>
              <button onClick={() => setStyle('AGGRESSIVE')} className="btn-style" style={{background: style==='AGGRESSIVE'?'#d32f2f':'#444'}}>AGGRESSIVE</button>
              <button onClick={() => setStyle('DEFENSIVE')} className="btn-style" style={{background: style==='DEFENSIVE'?'#1976d2':'#444', marginLeft:'10px'}}>DEFENSIVE</button>
            </div>
            <button className="btn-hit" onClick={handleShot}>HIT BALL</button>
          </>
        ) : (
          <div style={{textAlign: 'center'}}>
            <h2 style={{color: 'white', marginBottom: '15px'}}>GAME OVER! Total Score: {runs}/{wickets}</h2>
            <button className="btn-hit" onClick={resetGame} style={{background: '#4caf50', border: '2px solid white'}}>RESTART MATCH</button>
          </div>
        )}
        
        <h3 style={{color: '#ffd700', marginTop: '15px', textShadow: '1px 1px 10px rgba(0,0,0,1)'}}>{msg}</h3>
      </div>
    </div>
  );
}

export default App;