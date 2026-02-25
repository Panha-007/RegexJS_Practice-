
const phoneForm = document.getElementById('phoneForm');
const phoneInput = document.getElementById('phoneNumber');
const re = /^0\d{2}[- ]?\d{3}[- ]?\d{3,4}$/; 

function isValidPhoneNumber(value) {
    let OK = re.test(value); 
    
    if (!OK) {
        alert(value + "😒😒🤷‍♂️Look at place holder format?? Worng format ");
    } else {
        alert('Correct phone number' + value);
    }
}

phoneForm.addEventListener('submit', (event) => {
    event.preventDefault(); 
    isValidPhoneNumber(phoneInput.value);
});


// Date time
const display = document.getElementById('display');

let timer = null;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;
let myVar = null;

function myTimer() {
    let d = new Date();
    let t = d.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Phnom_Penh",
        hour12: false
    });
    document.getElementById("demo").innerHTML = t;
}

function startTimer() {
    if (!myVar) {
        myVar = setInterval(myTimer, 1000);
        myTimer(); 
    }
}
function stopTimer() {
    clearInterval(myVar);
    myVar = null; 
}

function resetTimer() {
    clearInterval(myVar);
    myVar = null;
    document.getElementById("demo").innerHTML = "00:00:00";
}

document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('stopBtn').addEventListener('click', stopTimer);
document.getElementById('resetBtn').addEventListener('click', resetTimer);