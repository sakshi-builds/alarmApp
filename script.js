const startBtn = document.getElementById("startBtn");

const hoursInput = document.getElementById("hours");
const minutesInput = document.getElementById("minutes");
const secondsInput = document.getElementById("seconds");

const timersContainer = document.getElementById("timersContainer");

const emptyMessage = document.getElementById("emptyMessage");

/* START BUTTON */

startBtn.addEventListener("click", () => {

    let hours = parseInt(hoursInput.value) || 0;

    let minutes = parseInt(minutesInput.value) || 0;

    let seconds = parseInt(secondsInput.value) || 0;

    let totalSeconds =
        (hours * 3600) +
        (minutes * 60) +
        seconds;

    /* VALIDATION */

    if(totalSeconds <= 0){

        alert("Please Enter Valid Time");

        return;
    }

    /* HIDE EMPTY MESSAGE */

    emptyMessage.style.display = "none";

    /* CREATE TIMER */

    createTimer(totalSeconds);

    /* CLEAR INPUTS */

    hoursInput.value = "";
    minutesInput.value = "";
    secondsInput.value = "";
});

/* CREATE TIMER FUNCTION */

function createTimer(totalSeconds){

    /* TIMER CARD */

    const timerCard = document.createElement("div");

    timerCard.classList.add("timer-card");

    /* LEFT SECTION */

    const leftSection = document.createElement("div");

    leftSection.classList.add("left-section");

    /* TIME LEFT TEXT */

    const timeLeftText = document.createElement("span");

    timeLeftText.classList.add("time-left");

    timeLeftText.innerText = "Time Left :";

    /* TIME DISPLAY */

    const timeDisplay = document.createElement("span");

    timeDisplay.classList.add("time-display");

    /* APPEND */

    leftSection.appendChild(timeLeftText);

    leftSection.appendChild(timeDisplay);

    /* DELETE BUTTON */

    const deleteBtn = document.createElement("button");

    deleteBtn.classList.add("delete-btn");

    deleteBtn.innerText = "Delete";

    /* APPEND TO CARD */

    timerCard.appendChild(leftSection);

    timerCard.appendChild(deleteBtn);

    /* APPEND TO CONTAINER */

    timersContainer.appendChild(timerCard);

    /* INITIAL DISPLAY */

    updateDisplay();

    /* TIMER INTERVAL */

    let interval = setInterval(() => {

        totalSeconds--;

        updateDisplay();

        /* TIMER ENDS */

        if(totalSeconds <= 0){

            clearInterval(interval);

            timerFinished();
        }

    }, 1000);

    /* DELETE BUTTON */

    deleteBtn.addEventListener("click", () => {

        clearInterval(interval);

        timerCard.remove();

        checkEmptyState();

    });

    /* UPDATE DISPLAY */

    function updateDisplay(){

        let hrs = Math.floor(totalSeconds / 3600);

        let mins =
            Math.floor((totalSeconds % 3600) / 60);

        let secs = totalSeconds % 60;

        timeDisplay.innerText =
            `${formatTime(hrs)} : ${formatTime(mins)} : ${formatTime(secs)}`;
    }

    /* TIMER FINISHED */

    function timerFinished(){

        timerCard.classList.add("timer-ended");

        timeLeftText.innerText = "";

        timeDisplay.innerText = "Timer Is Up !";

        deleteBtn.innerText = "Stop";

        playAlarm();
    }
}

/* FORMAT TIME */

function formatTime(value){

    return value < 10
        ? `0${value}`
        : value;
}

/* CHECK EMPTY STATE */

function checkEmptyState(){

    if(timersContainer.children.length === 1){

        emptyMessage.style.display = "block";
    }
}

/* PLAY ALARM */

function playAlarm(){

    const audio = new Audio(
        "https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg"
    );

    audio.play();
}