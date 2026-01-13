import { useEffect, useState } from 'react'
import './App.css'

// the frenquency when the mole would appear in milliseconds 
const TIME_INTERVAL = 1500;
const TIME_FOR_MOLE_TO_DISPPEAR = 1000;

function App() {
  const [intervalID, setIntervalID] = useState<number | null>(null);
  const [moles, setMoles] = useState<Boolean[]>(new Array(9).fill(false));

  useEffect(() => {
    return () => {
      if (intervalID)
        clearInterval(intervalID);
    }
  }, [])

  function startGame() {
    setMoles(new Array(9).fill(false));

    const intervalID = setInterval(() => {
      const idx = Math.floor(Math.random() * 9)
      moles[idx] = true;
      setMoles([...moles]);

      setTimeout(() => {
        if (moles[idx]) {
          moles[idx] = false;
          setMoles([...moles]);
        }
      }, TIME_FOR_MOLE_TO_DISPPEAR);
    }, TIME_INTERVAL);

    setIntervalID(intervalID);
  }

  function stopGame() {
    if (intervalID) {
      clearInterval(intervalID);
      setIntervalID(null);
    }

    setMoles(new Array(9).fill(false));
  }

  function whacAMole(idx: number) {
    if (moles[idx]) {
      moles[idx] = false;
      setMoles([...moles]);
    }
  }

  return (
    <>
      <div>
        <h1 className="text-3xl font-bold underline bg-blue-300">
          Whac A Mole
        </h1>
      </div>
      <div>
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto my-8">
          {moles.map((hasMole, idx) => (
            <div
              key={idx}
              className={`w-24 h-24 border-2 flex items-center justify-center cursor-pointer ${hasMole ? 'bg-brown-500' : 'bg-green-500'}`}
              onClick={() => whacAMole(idx)}
            >
              {hasMole ? '🐹' : ''}
            </div>
          ))}
        </div>
        <div className="flex justify-center space-x-4">
          <button
            className="px-4 py-2 bg-green-500 text-white rounded disabled:opacity-50"
            onClick={startGame}
            disabled={intervalID !== null}
          >
            Start Game
          </button>
          <button
            className="px-4 py-2 bg-red-500 text-white rounded disabled:opacity-50"
            onClick={stopGame}
            disabled={intervalID === null}
          >
            Stop Game
          </button>
        </div>
      </div>
    </>
  )
}

export default App
