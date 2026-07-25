function ResultCard({ time, cycles }) {
    let cardClass = 'card';
    let label = '';
    let labelClass = 'label'

    if (cycles >= 5) {
        cardClass += ' excellent';
        label = '⭐ Рекомендовано';
        labelClass += ' goodLabel';
    } else if (cycles === 4) {
        cardClass += ' good';
        label = "👍 Вже недостатньо але нехай";
        labelClass += ' sosoLabel';
    } else {
        cardClass += ' poor';
        label = "⚠️ Дуже мало";
        labelClass += ' badLabel';
    }

    return (
        <div 
            className={cardClass}
        >
            <h3>{time}</h3>
            <div className={labelClass}>
                {label}
            </div>
            <p>
                Циклів сну: {cycles}
            </p>
        </div>
    );
}

export default ResultCard