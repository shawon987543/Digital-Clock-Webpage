const hourEl = document.getElementById("hour");
const minuteEl = document.getElementById("minutes");
const secondEl = document.getElementById("seconds");
const ampmEl = document.getElementById("ampm");

function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? "PM" : "AM";

    // Convert to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // 0 -> 12

    // Pad with leading zeros
    const hh = hours < 10 ? "0" + hours : String(hours);
    const mm = minutes < 10 ? "0" + minutes : String(minutes);
    const ss = seconds < 10 ? "0" + seconds : String(seconds);

    hourEl.innerText = hh;
    minuteEl.innerText = mm;
    secondEl.innerText = ss;
    ampmEl.innerText = ampm;
}

// Update immediately and then every second
updateClock();
setInterval(updateClock, 1000);