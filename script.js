let minute = document.getElementById("minutes");
let hour = document.getElementById("hours");
let second = document.getElementById("seconds");
let secondTick = document.getElementById("secondTick");
let minuteTick = document.getElementById("minuteTick");
let hourTick = document.getElementById("hourTick");
let demo = document.getElementById("demo");


let sound = new Audio("tick.mp3");

function updateClock() {
    const now = new Date();
    const h = now.getHours() % 12 || 12;
    const m = now.getMinutes();
    const s = now.getSeconds();

    hour.textContent = String(h).padStart(2, '0');
    minute.textContent = String(m).padStart(2, '0');
    second.textContent = String(s).padStart(2, '0');

    let sDeg = s * 360 / 60 + 90
    let hdeg = h * 360 / 12 + 90
    let mDeg = m * 360 / 60 + 90

    secondTick.style.transform = ` translateX(-100%) rotate(${sDeg}deg)`;
    minuteTick.style.transform = ` translateX(-100%) rotate(${mDeg}deg)`;
    hourTick.style.transform = ` translateX(-100%) rotate(${hdeg}deg)`;

    sound.play();
}

updateClock();

setInterval(updateClock, 1000);