import { useEffect, useState } from "react";
import ResultCard from "./ResultCard";
import { calculateWakeTimes } from "../utils/sleepCalculator";

function SleepNowCalculator( {setMode} ) {
    const [results, setResults] = useState([]);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const update = () => {
            setCurrentTime(new Date());
            setResults(calculateWakeTimes());
        }
        setResults(calculateWakeTimes());

    update();

    const interval = setInterval(update, 60000);

    return () => clearInterval(interval);
}, []);

    return (
        <div className="content">
            <button
                className="back-btn"
                onClick={() => setMode('')}
            >
                Назад
            </button>
            <h2>Якщо лягаєш спати зараз</h2>
            
            <p className="current-time">
                Зараз: {new Date().toLocaleTimeString('uk-UA', {
                    hour: '2-digit',
                    minute: '2-digit',
                })}
            </p>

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

export default SleepNowCalculator;