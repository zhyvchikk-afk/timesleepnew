import { useState } from "react";


const CYCLE_MINUTES = 90;
const FALL_ASLEEP_MINUTES = 15;

export function calculateWakeTimes(timeString = null) {
    const results = [];

    const baseTime = timeString
        ? new Date(`2000-01-01T${timeString}`)
        : new Date();

    for (let cycles = 1; cycles <= 6; cycles++) {
        const wakeTime = new Date(
            baseTime.getTime() +
                (cycles * 90 + 15) * 60000
        );

        results.push({
            cycles,
            time: wakeTime.toLocaleTimeString('uk-UA', {
                hour: '2-digit',
                minute: '2-digit',
            }),
        });
    }

    return results;
}

export function calculateBedTimes(timeString) {
    const [hours, minutes] = timeString.split(':');

    const wakeTime = new Date();

    wakeTime.setHours(hours);
    wakeTime.setMinutes(minutes);
    wakeTime.setSeconds(0);

    const results = [];

    for (let cycles = 6; cycles >= 1; cycles--) {
        const bedtime = new Date(
            wakeTime.getTime() - 
                (cycles * CYCLE_MINUTES + FALL_ASLEEP_MINUTES) * 60000
        );

        results.push({
            cycles,
            time: bedtime.toLocaleTimeString('uk-UA', {
                hour: '2-digit',
                minute: '2-digit',
            }),
        });
    }

    return results;
}