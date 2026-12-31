const monthEl = document.querySelector(".month");
const dayEl = document.querySelector(".day");
const dateEl = document.querySelector(".date");
const yearEl = document.querySelector(".year");
const newDateEl = new Date();

const curentDate = newDateEl.getDate();
const curentMonth = newDateEl.getMonth();



monthEl.innerText = newDateEl.toLocaleString("en", {
    month:"long"
})


dayEl.innerText = newDateEl.toLocaleString("en", {
    weekday:"long"
})

dateEl.innerText = curentDate;

yearEl.innerText = newDateEl.getFullYear();