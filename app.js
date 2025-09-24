let today= new Date();
console.log(today);

let ramadanDay=new Date ("18 02 2026");
console.log(ramadanDay);
let difference=ramadanDay-today;
// let day=Math.round((difference/(1000*60*60*24)));
// let hours=Math.round((difference/(1000*60*60)))
// let mint=Math.round((difference/(1000*60)))
// let second=Math.round((difference/(1000)))
console.log(Math.round((difference/(1000))));
console.log(Math.round((difference/(1000*60))));
console.log(Math.round((difference/(1000*60*60))));
console.log(Math.round((difference/(1000*60*60*24))));


function updateClock() {
    let now = new Date();
    let day =  now.getDate();
    let hours = now.getHours().toString().padStart(2, "0");
    let minutes = now.getMinutes().toString().padStart(2, "0");
    let seconds = now.getSeconds().toString().padStart(2, "0");
    let timeString =`${seconds}`;
    let timeString1 =`${minutes}`;
    let timeString2 =`${hours}`;
    let timeString3 =`${day}`;

    document.getElementById("seconds").innerText = timeString;
    document.getElementById("minutes").innerText = timeString1;
    document.getElementById("hours").innerText = timeString2;
    document.getElementById("days").innerText = timeString3;
}

setInterval(updateClock, 1000);

updateClock();





function updateCountdown() {
    let now = new Date();
    let targetDate = new Date("2026-02-18T00:00:00"); 

    let timeDifference = targetDate - now; 

    if (timeDifference > 0) {
        let days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
        let hours = Math.floor((timeDifference / (1000 * 60 * 60)) % 24);
        let minutes = Math.floor((timeDifference / (1000 * 60)) % 60);
        let seconds = Math.floor((timeDifference / 1000) % 60);

        
        hours = hours.toString().padStart(2, "0");
        minutes = minutes.toString().padStart(2, "0");
        seconds = seconds.toString().padStart(2, "0");

        // Update the countdown display
        document.getElementById("days").innerText = days;
        document.getElementById("hours").innerText = hours;
        document.getElementById("minutes").innerText = minutes;
        document.getElementById("seconds").innerText = seconds;
    } else {
        document.getElementById("countdown").innerHTML = "Ramadan Mubarak! 🎉";
        clearInterval(timerInterval);
    }
}

// Update every second
let timerInterval = setInterval(updateCountdown, 1000);
updateCountdown();
