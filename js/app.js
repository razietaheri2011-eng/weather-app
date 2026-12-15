

const cities = {
    tehran: {
        name: "تهران",
        latitude: 35.6892,
        longitude: 51.3890
    },

    shiraz: {
        name: "شیراز",
        latitude: 29.5918,
        longitude: 52.5837
    }
};



const weatherIcons = {
    sunny: "icon/Frontend Assignment (5)/Desktop/Sun cloud mid rain.svg",
    cloudy: "icon/Frontend Assignment (1)/Desktop/Cloud 3 zap.svg",
    drizzle: "icon/Frontend Assignment (2)/Desktop/Cloud little rain.svg",
    rainy: "icon/Frontend Assignment (3)/Desktop/Cloud angled rain.svg",
    showers: "icon/Frontend Assignment (4)/Desktop/Cloud mid rain.svg",
    snowy: "icon/Frontend Assignment (6)/Desktop/Sun cloud hailstone.svg"
};


const cityName = document.querySelector("#cityName");
const temperature = document.querySelector("#temperature");
const condition = document.querySelector("#condition");

const minTemp = document.querySelector("#minTemp");
const maxTemp = document.querySelector("#maxTemp");

const weatherIcon = document.querySelector("#weatherIcon");
const forecastList = document.querySelector("#forecastList");

const date = document.querySelector("#date");

const citySelector = document.querySelector("#citySelector");
const cityButton = document.querySelector("#cityButton");
const cityOptions = document.querySelectorAll(".city-option");

const weatherContent = document.querySelector("#weatherContent");
const loadingMessage = document.querySelector("#loadingMessage");
const errorMessage = document.querySelector("#errorMessage");



function toPersianNumber(number) {
    return Number(number).toLocaleString("fa-IR", {
        maximumFractionDigits: 1
    });
}



function getWeatherInfo(code) {

    if (code === 0) {
        return {
            condition: "آفتابی",
            icon: weatherIcons.sunny
        };
    }

    if (code === 1 || code === 2) {
        return {
            condition: " ابری",
            icon: weatherIcons.sunny
        };
    }

    if (code === 3) {
        return {
            condition: "ابری",
            icon: weatherIcons.cloudy
        };
    }

    if (code === 45 || code === 48) {
        return {
            condition: "ابری",
            icon: weatherIcons.cloudy
        };
    }

    if (code >= 51 && code <= 57) {
        return {
            condition: " باران",
            icon: weatherIcons.drizzle
        };
    }

    if (
        (code >= 61 && code <= 67) ||
        (code >= 80 && code <= 82)
    ) {
        return {
            condition: "بارانی",
            icon: weatherIcons.rainy
        };
    }

    if (code >= 71 && code <= 77) {
        return {
            condition: "برفی",
            icon: weatherIcons.snowy
        };
    }

    if (code === 85 || code === 86) {
        return {
            condition: " برف",
            icon: weatherIcons.snowy
        };
    }

    if (code >= 95 && code <= 99) {
        return {
            condition: "رعدوبرق",
            icon: weatherIcons.cloudy
        };
    }

    return {
        condition: "ابری",
        icon: weatherIcons.cloudy
    };
}



function renderDate(dateString) {

    const today = new Date(
        dateString + "T12:00:00"
    );

    date.textContent = new Intl.DateTimeFormat("fa-IR", {
        weekday: "long",
        day: "numeric",
        month: "long"
    }).format(today);
}


function renderCurrent(data) {

    const weather = getWeatherInfo(
        data.current.weather_code
    );

    temperature.textContent =
        toPersianNumber(data.current.temperature_2m) + "°";

    condition.textContent = weather.condition;

    minTemp.textContent =
        toPersianNumber(data.daily.temperature_2m_min[0]) + "°";

    maxTemp.textContent =
        toPersianNumber(data.daily.temperature_2m_max[0]) + "°";

    weatherIcon.innerHTML = "";

    const image = document.createElement("img");

    image.src = weather.icon;
    image.alt = weather.condition;

    weatherIcon.appendChild(image);
}




function renderForecast(data) {

    forecastList.innerHTML = "";

    for (let i = 1; i < 7; i++) {

        const weather = getWeatherInfo(
            data.daily.weather_code[i]
        );

        const item = document.createElement("div");
        item.classList.add("forecast-row");




        const dayName = document.createElement("span");
        dayName.classList.add("forecast-day");

        const forecastDate = new Date(
            data.daily.time[i] + "T12:00:00"
        );

        dayName.textContent =
            new Intl.DateTimeFormat("fa-IR", {
                weekday: "long"
            }).format(forecastDate);


        const icon = document.createElement("img");

        icon.classList.add("forecast-icon");
        icon.src = weather.icon;
        icon.alt = weather.condition;




        const max = document.createElement("span");

        max.classList.add("forecast-max");

        max.textContent =
            toPersianNumber(
                data.daily.temperature_2m_max[i]
            ) + "° حداکثر";




        const min = document.createElement("span");

        min.classList.add("forecast-min");

        min.textContent =
            toPersianNumber(
                data.daily.temperature_2m_min[i]
            ) + "° حداقل";




        item.append(dayName, icon, max, min);

        forecastList.appendChild(item);
    }
}



let controller;

async function getWeather(city) {


    if (controller) {
        controller.abort();
    }

    const requestController = new AbortController();
    controller = requestController;

    const selectedCity = cities[city];

    cityName.textContent = selectedCity.name;

    loadingMessage.hidden = false;
    errorMessage.hidden = true;
    weatherContent.hidden = true;




    const url = new URL(
        "https://api.open-meteo.com/v1/forecast"
    );

    url.search = new URLSearchParams({

        latitude: selectedCity.latitude,

        longitude: selectedCity.longitude,

        current: "temperature_2m,weather_code",

        daily: "temperature_2m_min,temperature_2m_max,weather_code",

        timezone: "auto",

        forecast_days: 7

    }).toString();


    try {



        const response = await fetch(url, {
            signal: requestController.signal
        });




        if (!response.ok) {
            throw new Error("خطا در دریافت اطلاعات");
        }



        const data = await response.json();




        if (
            !data.current ||
            !data.daily ||
            data.daily.time.length < 7 ||
            data.daily.weather_code.length < 7 ||
            data.daily.temperature_2m_min.length < 7 ||
            data.daily.temperature_2m_max.length < 7
        ) {
            throw new Error("اطلاعات دریافتی ناقص است");
        }




        renderCurrent(data);

        renderForecast(data);

        renderDate(data.daily.time[0]);

        weatherContent.hidden = false;


    } catch (error) {



        if (error.name === "AbortError") {
            return;
        }




        errorMessage.textContent =
            "دریافت اطلاعات ناموفق بود. اتصال اینترنت را بررسی کنید و دوباره شهر را انتخاب کنید.";

        errorMessage.hidden = false;


    } finally {



        if (controller === requestController) {
            loadingMessage.hidden = true;
        }

    }
}




cityButton.addEventListener("click", function () {

    citySelector.classList.toggle("open");

    cityButton.setAttribute(
        "aria-expanded",
        citySelector.classList.contains("open")
    );

});



for (const option of cityOptions) {

    option.addEventListener("click", function () {

        const selectedCity = option.dataset.city;

        citySelector.classList.remove("open");

        cityButton.setAttribute("aria-expanded", "false");

        getWeather(selectedCity);

    });

}



getWeather("tehran");