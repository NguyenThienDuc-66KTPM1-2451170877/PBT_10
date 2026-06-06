const cityInput =
    document.getElementById("cityInput");

const searchBtn =
    document.getElementById("searchBtn");

const result =
    document.getElementById("result");

const historyContainer =
    document.getElementById("history");

// =======================
// EVENTS
// =======================

searchBtn.addEventListener(
    "click",
    () => {
        const city =
            cityInput.value.trim();

        if(city){
            getWeather(city);
        }
    }
);

cityInput.addEventListener(
    "keydown",
    (e)=>{
        if(e.key === "Enter"){
            searchBtn.click();
        }
    }
);

// =======================
// WEATHER API
// =======================

async function getWeather(city){

    showLoading();

    try{

        const response =
            await fetch(
                `https://wttr.in/${city}?format=j1`
            );

        if(!response.ok){
            throw new Error();
        }

        const data =
            await response.json();

        const current =
            data.current_condition[0];

        renderWeather({
            city,
            temp: current.temp_C,
            humidity: current.humidity,
            desc:
                current.weatherDesc[0].value,
            icon:
                current.weatherIconUrl[0].value
        });

        saveHistory(city);

    }
    catch(error){

        showError(
            "Không tìm thấy thành phố hoặc mất kết nối."
        );
    }
}

// =======================
// UI STATES
// =======================

function showLoading(){

    result.innerHTML = `
        <div class="loading">

            <div class="spinner"></div>

            <p>Đang tải...</p>

        </div>
    `;
}

function showError(message){

    result.innerHTML = `
        <div class="error">
            ${message}
        </div>
    `;
}

function renderWeather(weather){

    result.innerHTML = `
        <div class="weather-card">

            <h2>${weather.city}</h2>

            <img
                src="${weather.icon}"
                alt="weather icon"
            >

            <p>
                🌡 Nhiệt độ:
                ${weather.temp}°C
            </p>

            <p>
                💧 Độ ẩm:
                ${weather.humidity}%
            </p>

            <p>
                ☁ ${weather.desc}
            </p>

        </div>
    `;
}

// =======================
// LOCAL STORAGE
// =======================

function saveHistory(city){

    let history =
        JSON.parse(
            localStorage.getItem(
                "weatherHistory"
            )
        ) || [];

    history =
        history.filter(
            item =>
            item.toLowerCase() !==
            city.toLowerCase()
        );

    history.unshift(city);

    history = history.slice(0,5);

    localStorage.setItem(
        "weatherHistory",
        JSON.stringify(history)
    );

    renderHistory();
}

function renderHistory(){

    const history =
        JSON.parse(
            localStorage.getItem(
                "weatherHistory"
            )
        ) || [];

    if(history.length === 0){

        historyContainer.innerHTML = "";
        return;
    }

    historyContainer.innerHTML =
        `<h3 class="history-title">
            Tìm kiếm gần đây
        </h3>`;

    history.forEach(city => {

        const button =
            document.createElement(
                "button"
            );

        button.textContent = city;

        button.className =
            "history-btn";

        button.addEventListener(
            "click",
            ()=>{
                cityInput.value = city;
                getWeather(city);
            }
        );

        historyContainer
            .appendChild(button);
    });
}

renderHistory();