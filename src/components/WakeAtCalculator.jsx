import { useState } from "react";
import ResultCard from "./ResultCard";
import { calculateBedTimes } from "../utils/sleepCalculator";

function WakeAtCalculator( {setMode} ) {
    const [wakeTime, setWakeTime] = useState('');
    const [results, setResults] = useState([]);

    const handleCalculate = () => {
        if(!wakeTime) return;

        setResults(calculateBedTimes(wakeTime));
    };

    return (
        <div className="content">
            <button
                className="back-btn"
                onClick={() => setMode('')}
            >
                Назад
            </button>
            <h2>О котрій хочеш прокинутися?</h2>
            

            <input 
                type="time"
                value={wakeTime}
                onChange={(e) => setWakeTime(e.target.value)}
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

export default WakeAtCalculator;