const workerURL = "https://lively-union-28f4.anthony-2192780.workers.dev/";
const mainImg = document.getElementById("mainImage");
const fiveMinutes = 5 * 60 * 1000;

async function SetData() {
    const response = await fetch(workerURL);
    if (!response.ok) {
        throw new Error(`Cat worker returned ${response.status}`);
    }

    const data = await response.json();

    mainImg.src = data.image;
    mainImg.alt = data.breed ? `${data.breed} cat` : "Random cat";
    document.getElementById("breed").textContent = data.breed ?? "";
    document.getElementById("origin").textContent = data.origin ?? "";
    document.getElementById("lifeSpan").textContent = data.lifeSpan ?? "";
    document.getElementById("temperament").textContent = data.temperament ?? "";
    document.getElementById("history").textContent = data.history ?? "";
    document.getElementById("description").textContent = data.description ?? "";
}

void SetData();

setInterval(() => {
    void SetData();
}, fiveMinutes);
