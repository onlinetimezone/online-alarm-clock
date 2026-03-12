// Core Alarm Trigger Logic
function triggerAlarm(alarmTime, currentTime) {
    if (alarmTime === currentTime) {
        console.log("Alarm Ringing!");
        playToneSequence('siren');
        showModal('Time is up!');
    }
}

// Function to handle snooze
function snoozeAlarm(durationMinutes) {
    let now = new Date();
    now.setMinutes(now.getMinutes() + durationMinutes);
    console.log("Snoozed until: " + now.toLocaleTimeString());
    return now.toLocaleTimeString();
}