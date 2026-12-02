const currentWeather = {
    temperature: 34,
    description: "آفتابی",
    min: 18,
    max: 29
};
function renderCurrent(weather) {

    document.querySelector("#temperature").textContent =
        weather.temperature + "°";

    document.querySelector("#description").textContent =
        weather.description;

    document.querySelector("#min").textContent =
        weather.min + "°";

    document.querySelector("#max").textContent =
        weather.max + "°";

}

renderCurrent(currentWeather);