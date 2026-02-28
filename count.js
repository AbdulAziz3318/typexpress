let speedTypingTestEl = document.getElementById('speedTypingTest');
let timerEl = document.getElementById("timer");
let quoteDisplayEl = document.getElementById("quoteDisplay");
let resultEl = document.getElementById("result");
let quoteInputEl = document.getElementById("quoteInput");
let submitBtnEl = document.getElementById("submitBtn");
let resetBtnEl = document.getElementById("resetBtn");
let spinnerEl = document.getElementById("spinner");

function secondsTimer() {
    let initialSeconds = 0;
    let intervalId = setInterval(function() {
        timerEl.textContent = initialSeconds;
        initialSeconds += 1;
    }, 1000);
    submitBtnEl.onclick = function() {
        if (quoteDisplayEl.textContent === quoteInputEl.value) {
            clearInterval(intervalId);
            timerEl.textContent = initialSeconds;
            resultEl.textContent = "You typed in " + initialSeconds + " seconds";
        } else {
            resultEl.textContent = "You typed incorrect sentence ";
        }
    };
    resetBtnEl.addEventListener("click", function() {
        timerEl.textContent = 0;
        clearInterval(intervalId);
        getResponse();
        quoteInputEl.value = "";
        resultEl.textContent = "";
    });
}

function getResponse() {
    spinnerEl.classList.remove("d-none");
    speedTypingTestEl.classList.add("d-none");
    let option = {
        method: "GET"
    };

    fetch("https://apis.ccbp.in/random-quote", option)
        .then(function(response) {
            return response.json();
        })
        .then(function(jsonData) {
            quoteDisplayEl.textContent = jsonData.content;
            secondsTimer();
            spinnerEl.classList.add("d-none");
            speedTypingTestEl.classList.remove("d-none");
        });
}
getResponse();