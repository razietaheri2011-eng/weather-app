const cities = {

    shiraz: {
        name: "شیراز",
        latitude: 29.5918,
        longitude: 52.5837
    },

    shirvan: {
        name: "شیروان",
        latitude: 37.4090,
        longitude: 57.9270
    },

    shirgah: {
        name: "شیرگاه",
        latitude: 36.2960,
        longitude: 52.8870
    },

    shiroud: {
        name: "شیرود",
        latitude: 36.8580,
        longitude: 50.7600
    }

};


// آیکون‌های وضعیت آب‌وهوا

const weatherIcons = {

    sunny: "icon/Frontend Assignment (5)/Desktop/Sun cloud mid rain.svg",

    cloudy: "icon/Frontend Assignment (1)/Desktop/Cloud 3 zap.svg",

    drizzle: "icon/Frontend Assignment (2)/Desktop/Cloud little rain.svg",

    rainy: "icon/Frontend Assignment (3)/Desktop/Cloud angled rain.svg",

    showers: "icon/Frontend Assignment (4)/Desktop/Cloud mid rain.svg",

    snowy: "icon/Frontend Assignment (6)/Desktop/Sun cloud hailstone.svg"

};


// انتخاب عناصر HTML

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


// تبدیل اعداد به فارسی

function toPersianNumber(number) {

    return Number(number).toLocaleString("fa-IR", {
        maximumFractionDigits: 1
    });

}


// تشخیص وضعیت آب‌وهوا

function getWeatherInfo(code) {

    if (code === 0) {
        return {
            condition: "آفتابی",
            icon: weatherIcons.sunny
        };
    }

    if (code === 1 || code === 2) {
        return {
            condition: "نیمه‌ابری",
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
            condition: "مه‌آلود",
            icon: weatherIcons.cloudy
        };
    }

    if (code >= 51 && code <= 57) {
        return {
            condition: "نم‌نم باران",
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
            condition: "برف",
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


// نمایش تاریخ شمسی

function renderDate() {

    const today = new Date();

    date.textContent = new Intl.DateTimeFormat(
        "fa-IR-u-ca-persian",
        {
            weekday: "long",
            day: "numeric",
            month: "long"
        }
    ).format(today);

}


// انتخاب تم بر اساس ساعت

function getThemeByHour(hour) {

    if (hour >= 6 && hour < 18) {
        return "day";
    }

    return "night";

}


// اعمال تم

function applyTheme(hour = new Date().getHours()) {

    const theme = getThemeByHour(hour);

    document.documentElement.dataset.theme = theme;

}


// نمایش اطلاعات آب‌وهوای فعلی

function renderCurrent(data) {

    const weather = getWeatherInfo(
        data.current.weather_code
    );

    temperature.textContent =
        toPersianNumber(
            data.current.temperature_2m
        ) + "°";

    condition.textContent = weather.condition;

    minTemp.textContent =
        toPersianNumber(
            data.daily.temperature_2m_min[0]
        ) + "°";

    maxTemp.textContent =
        toPersianNumber(
            data.daily.temperature_2m_max[0]
        ) + "°";

    weatherIcon.innerHTML = "";

    const image = document.createElement("img");

    image.src = weather.icon;
    image.alt = weather.condition;

    weatherIcon.appendChild(image);

}


// نمایش پیش‌بینی شش روز آینده

function renderForecast(data) {

    forecastList.innerHTML = "";

    for (let i = 1; i < 7; i++) {

        const weather = getWeatherInfo(
            data.daily.weather_code[i]
        );

        const item = document.createElement("div");

        item.classList.add("forecast-row");


        // نام روز

        const dayName = document.createElement("span");

        dayName.classList.add("forecast-day");

        const forecastDate = new Date(
            data.daily.time[i] + "T12:00:00"
        );

        dayName.textContent =
            new Intl.DateTimeFormat("fa-IR", {
                weekday: "long"
            }).format(forecastDate);


        // آیکون هوا

        const icon = document.createElement("img");

        icon.classList.add("forecast-icon");

        icon.src = weather.icon;

        icon.alt = weather.condition;


        // حداکثر دما

        const max = document.createElement("span");

        max.classList.add("forecast-max");

        max.textContent =
            toPersianNumber(
                data.daily.temperature_2m_max[i]
            ) + "° حداکثر";


        // حداقل دما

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


// کنترل درخواست‌های API

let controller;


// دریافت اطلاعات آب‌وهوا

async function getWeather(city) {

    if (!cities[city]) {
        return;
    }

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


    // ساخت آدرس API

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


        // بررسی کامل بودن اطلاعات دریافتی

        if (
            !data.current ||
            !data.daily ||
            !data.daily.time ||
            !data.daily.weather_code ||
            !data.daily.temperature_2m_min ||
            !data.daily.temperature_2m_max ||
            data.daily.time.length < 7 ||
            data.daily.weather_code.length < 7 ||
            data.daily.temperature_2m_min.length < 7 ||
            data.daily.temperature_2m_max.length < 7
        ) {
            throw new Error("اطلاعات دریافتی ناقص است");
        }


        // نمایش اطلاعات

        renderCurrent(data);

        renderForecast(data);

        weatherContent.hidden = false;


    } catch (error) {

        if (error.name === "AbortError") {
            return;
        }

        errorMessage.textContent ="دریافت اطلاعات ناموفق بود. اتصال اینترنت را بررسی کنید و دوباره تلاش کنید.";

        errorMessage.hidden = false;


    } finally {

        if (controller === requestController) {
            loadingMessage.hidden = true;
        }

    }

}


// باز و بسته کردن فهرست شهرها

cityButton.addEventListener("click", function () {

    citySelector.classList.toggle("open");

    cityButton.setAttribute(
        "aria-expanded",
        citySelector.classList.contains("open")
    );

});


// انتخاب شهر

for (const option of cityOptions) {

    option.addEventListener("click", function () {

        const selectedCity = option.dataset.city;

        localStorage.setItem(
            "selectedCity",
            selectedCity
        );

        citySelector.classList.remove("open");

        cityButton.setAttribute("aria-expanded", "false");

        getWeather(selectedCity);

    });

}


// بستن فهرست با کلیک خارج از آن

document.addEventListener("click", function (event) {

    if (!citySelector.contains(event.target)) {

        citySelector.classList.remove("open");

        cityButton.setAttribute("aria-expanded", "false");

    }

});


// بستن فهرست با کلید Escape

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        citySelector.classList.remove("open");

        cityButton.setAttribute("aria-expanded", "false");

    }

});


// به‌روزرسانی تاریخ و تم

function updatePageTime() {

    renderDate();

    applyTheme();

}

updatePageTime();

setInterval(updatePageTime, 60 * 1000);


// بازیابی شهر ذخیره‌شده

const savedCity = localStorage.getItem("selectedCity");

const initialCity = cities[savedCity]
    ? savedCity
    : "shiraz";

getWeather(initialCity);