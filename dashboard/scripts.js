// ========================
// ELEMENTS
// ========================

const globalLoading =
    document.getElementById(
        "globalLoading"
    );

const loadTime =
    document.getElementById(
        "loadTime"
    );

const refreshBtn =
    document.getElementById(
        "refreshBtn"
    );

// ========================
// WIDGETS
// ========================

const widgets = [

    document.getElementById(
        "widget-user"
    ),

    document.getElementById(
        "widget-weather"
    ),

    document.getElementById(
        "widget-country"
    )

];

// ========================
// UI
// ========================

function showWidgetLoading(index){

    widgets[index].innerHTML = `
        <div class="widget-loading">
            Loading...
        </div>
    `;
}

function renderWidget(index,data){

    switch(index){

        // Random User

        case 0:

            const user =
                data.results[0];

            widgets[index].innerHTML = `
                <h2>Random User</h2>

                <img
                    class="user-avatar"
                    src="${user.picture.large}"
                >

                <p>
                    ${user.name.first}
                    ${user.name.last}
                </p>

                <p>${user.email}</p>
            `;

            break;

        // Weather

        case 1:

            widgets[index].innerHTML = `
                <h2>Weather Hanoi</h2>

                <p>
                    🌡
                    ${data.current_weather.temperature}
                    °C
                </p>

                <p>
                    Wind:
                    ${data.current_weather.windspeed}
                    km/h
                </p>
            `;

            break;

        // Country

        case 2:

            const country = data[0];

            widgets[index].innerHTML = `
                <h2>${country.name.common}</h2>

                <img
                    src="${country.flags.png}"
                    width="120"
                >

                <p>
                    Population:
                    ${country.population
                        .toLocaleString()}
                </p>

                <p>
                    Capital:
                    ${country.capital[0]}
                </p>
            `;

            break;
    }
}

function renderWidgetError(
    index,
    message
){

    widgets[index].innerHTML = `
        <div class="widget-error">

            <h2>Error</h2>

            <p>${message}</p>

        </div>
    `;
}

// ========================
// DASHBOARD
// ========================

async function loadDashboard(){

    const startTime =
        Date.now();

    globalLoading.style.display =
        "block";

    loadTime.textContent = "";

    widgets.forEach((_,index)=>{
        showWidgetLoading(index);
    });

    const results =
        await Promise.allSettled([

            fetch(
                "https://randomuser.me/api/"
            ).then(response=>{
                if(!response.ok){
                    throw new Error(
                        "User API Error"
                    );
                }
                return response.json();
            }),

            fetch(
                "https://api.open-meteo.com/v1/forecast?latitude=21.03&longitude=105.85&current_weather=true"
            ).then(response=>{
                if(!response.ok){
                    throw new Error(
                        "Weather API Error"
                    );
                }
                return response.json();
            }),

            fetch(
                "https://restcountries.com/v3.1/name/vietnam"
            ).then(response=>{
                if(!response.ok){
                    throw new Error(
                        "Country API Error"
                    );
                }
                return response.json();
            })
        ]);

    results.forEach(
        (result,index)=>{

            if(
                result.status ===
                "fulfilled"
            ){

                renderWidget(
                    index,
                    result.value
                );

            }else{

                renderWidgetError(
                    index,
                    result.reason.message
                );
            }
        }
    );

    globalLoading.style.display =
        "none";

    loadTime.innerHTML = `
        <span class="success">
            Data loaded in
            ${
                Date.now() -
                startTime
            } ms
        </span>
    `;
}

// ========================
// EVENTS
// ========================

refreshBtn.addEventListener(
    "click",
    loadDashboard
);

// ========================
// START
// ========================

loadDashboard();