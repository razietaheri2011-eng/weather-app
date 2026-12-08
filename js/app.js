
const cities = {
    tehran: {
        name: "تهران",
        temperature: 18,
        condition: "بارانی",
        min: 12,
        max: 21,
        icon: "icon/Frontend Assignment (6)/Desktop/Sun cloud hailstone.svg",

        forecast: [
            { day: "چهارشنبه", icon: "icon/Frontend Assignment (1)/Desktop/Cloud 3 zap.svg", min: 12, max: 18 },
            { day: "پنجشنبه", icon: "icon/Frontend Assignment (2)/Desktop/Cloud little rain.svg", min: 10, max: 15 },
            { day: "جمعه", icon: "icon/Frontend Assignment (3)/Desktop/Cloud angled rain.svg", min: 7, max: 12 },
            { day: "شنبه", icon: "icon/Frontend Assignment (4)/Desktop/Cloud mid rain.svg", min: 5, max: 9 },
            { day: "یکشنبه", icon: "icon/Frontend Assignment (5)/Desktop/Sun cloud mid rain.svg", min: 8, max: 13 },
            { day: "دوشنبه", icon: "icon/Frontend Assignment (6)/Desktop/Sun cloud hailstone.svg", min: 17, max: 24 }
        ]
    },

    shiraz: {
        name: "شیراز",
        temperature: 27,
        condition: "آفتابی",
        min: 19,
        max: 31,
        icon: "icon/Frontend Assignment (1)/Desktop/Cloud 3 zap.svg",

        forecast: [
            { day: "چهارشنبه", icon: "icon/Frontend Assignment (1)/Desktop/Cloud 3 zap.svg", min: 18, max: 29 },
            { day: "پنجشنبه", icon: "icon/Frontend Assignment (3)/Desktop/Cloud angled rain.svg", min: 19, max: 30 },
            { day: "جمعه", icon: "icon/Frontend Assignment (4)/Desktop/Cloud mid rain.svg", min: 20, max: 32 },
            { day: "شنبه", icon: "icon/Frontend Assignment (2)/Desktop/Cloud little rain.svg", min: 17, max: 26 },
            { day: "یکشنبه", icon: "icon/Frontend Assignment (5)/Desktop/Sun cloud mid rain.svg", min: 18, max: 28 },
            { day: "دوشنبه", icon: "icon/Frontend Assignment (6)/Desktop/Sun cloud hailstone.svg", min: 19, max: 29 }
        ]
    }
};

const cityName = document.querySelector("#cityName");
const temperature = document.querySelector("#temperature");
const condition = document.querySelector("#condition");
const minTemp = document.querySelector("#minTemp");
const maxTemp = document.querySelector("#maxTemp");
const weatherIcon = document.querySelector("#weatherIcon");

const forecastList = document.querySelector("#forecastList");


const citySelector = document.querySelector("#citySelector");
const cityButton = document.querySelector("#cityButton");
const cityOptions = document.querySelectorAll(".city-option");


function renderCurrent(data) {
    cityName.textContent = data.name;
    temperature.textContent = data.temperature + "°";
    condition.textContent = data.condition;
    minTemp.textContent = data.min + "°";
    maxTemp.textContent = data.max + "°";

    weatherIcon.innerHTML = "";

    const image = document.createElement("img");
    image.src = data.icon;
    image.alt = data.condition;
    image.classList.add("forecast-icon");
    image.style.width = "300px"
    image.style.height = "300px"

    weatherIcon.appendChild(image);
}

function renderForecast(data) {
    forecastList.innerHTML = "";

    for (const day of data.forecast) {
        const item = document.createElement("div");
        item.classList.add("forecast-row");

        const dayName = document.createElement("span");
        dayName.classList.add("forecast-day");
        dayName.textContent = day.day;

        const icon = document.createElement("img");
        icon.classList.add("forecast-icon");
        icon.src = day.icon;
        icon.alt = "وضعیت هوا";

        const max = document.createElement("span");
        max.classList.add("forecast-max");
        max.textContent = day.max + "° حداکثر";

        const min = document.createElement("span");
        min.classList.add("forecast-min");
        min.textContent = day.min + "° حداقل";

        item.append(dayName, icon, max, min);
        forecastList.appendChild(item);
    }
}


function renderCity(city) {
    const data = cities[city];

    renderCurrent(data);
    renderForecast(data);
}

cityButton.addEventListener("click", function () {
    citySelector.classList.toggle("open");
});


for (const option of cityOptions) {
    option.addEventListener("click", function () {
        const selectedCity = option.dataset.city;

        renderCity(selectedCity);

        citySelector.classList.remove("open");
    });
}
renderCity("tehran");