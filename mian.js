let time = document.getElementById("time");
let smallTime = document.getElementById("small-time");
let date = document.getElementById("date");

setInterval(() => {

let now = new Date();

let hours = String(now.getHours()).padStart(2,"0");
let minutes = String(now.getMinutes()).padStart(2,"0");
let seconds = String(now.getSeconds()).padStart(2,"0");

time.textContent = `${hours}:${minutes}:${seconds}`;
smallTime.textContent = `${hours}:${minutes}`;

let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
date.textContent = days[now.getDay()];

},1000);