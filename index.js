const workerURL = "https://lively-union-28f4.anthony-2192780.workers.dev/";
const mainImg = document.getElementById("mainImage");
const five_minutes = 5*60*1000;
let timer = 0;

function SetData() {
    let req = await fetch(workerURL);
    let data = await req.json()

    console.log(data); // just to test -- remove later

    mainImg.src = data.image
};

const timerId = setInterval(() => {
    console.log("Five minutes!");
}, five_minutes)