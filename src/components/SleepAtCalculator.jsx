import { useState } from "react";
import ResultCard from "./ResultCard";
import { calculateWakeTimes } from "../utils/sleepCalculator";

function SleepAtCalculator( {setMode} ) {
    const [sleepTime, setSleepTime] = useState('');
    const [results, setResults] = useState([]);

    const handleCalculate = () => {
        if (!sleepTime) return;

        setResults(calculateWakeTimes(sleepTime))
    };

    return (
        <div className="content">
            <button
                className="back-btn"
                onClick={() => setMode('')}
            >
                Назад
            </button>
            <h2>О котрій лягаєш?</h2>
            

            <input 
                type="time"
                value={sleepTime}
                onChange={(e) => setSleepTime(e.target.value)}
            />

            <button onClick={handleCalculate}>
                Розрахувати
            </button>

            <div className="results">
                {results.map((item) => (
                    <ResultCard 
                        key={`${item.time}-${item.cycles}`}
                        time={item.time}
                        cycles={item.cycles}
                    />
                ))}
            </div>
            <p className="info">
                Підібрано середній час циклів сну 
                та час необхідний аби заснути.
            </p>
        </div>
    );
}

export default SleepAtCalculator;