import { useState } from 'react'

import './App.css'

import SleepAtCalculator from './components/SleepAtCalculator';
import WakeAtCalculator from './components/WakeAtCalculator';
import SleepNowCalculator from './components/SleepNowCalculator';

function App() {
  const [mode, setMode] = useState("");

  return(
    <div className='container'>
      <div className='hero'>
        <div className='moon'>😴</div>
        
        <h1>SleepTime</h1>

        <p className='subtitle'>
          Калькулятор здорового сну
        </p>
      </div>
      
      {mode === '' && (
        <div className='actions'>
          <div 
            className='action-card'
            onClick={() => setMode('sleep')}
          >
            <span>🛌</span>

            <div>
              <h3>Я хочу лягти в ...</h3>
              <p>Дізнатися коли краще прокинутися</p>
            </div>
          </div>

          <div 
            className='action-card'
            onClick={() => setMode('wake')}
          >
            <span>⏰</span>
            
            <div>
              <h3>Я хочу прокинутися в ...</h3>
              <p>Дізнатися коли потрібно лягти</p>
            </div>
          </div>

          <div
            className='action-card'
            onClick={() => setMode('now')}
          >
            <span>🌃</span>

            <div>
              <h3>Лягаю зараз</h3>
              <p>Показати рекомендований час підйому</p>
            </div>
          </div>
        </div>
      )}
      

      {mode === 'sleep' && <SleepAtCalculator setMode={setMode} />}
      {mode === 'wake' && <WakeAtCalculator setMode={setMode} />}
      {mode === 'now' && <SleepNowCalculator setMode={setMode} />}
    
      <footer className='footer'>
        <p>
          Один цикл сну ≈ 90 хвилин.
          Час необхідний для засинання ≈ 15 хвилин
        </p>
      </footer>
    </div>
  );
}

export default App
