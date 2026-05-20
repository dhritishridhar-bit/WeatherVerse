const apiKey =
"9383b8a9f7468db9e1e25d2159e33134";

/* CURRENT WEATHER */

const searchBtn =
document.getElementById(
"searchBtn"
);

if(searchBtn){

searchBtn.addEventListener(
"click",
async () => {

    const city =
    document.getElementById(
    "cityInput"
    ).value;

    if(city === ""){

        alert("Enter city name");

        return;
    }

    /* CURRENT WEATHER API */

    const currentUrl =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response =
        await fetch(currentUrl);

        const data =
        await response.json();

        document.getElementById(
        "cityName"
        ).innerText =
        data.name;

        document.getElementById(
        "temp"
        ).innerText =
        `Temperature:
        ${Math.round(data.main.temp)}°C`;

        document.getElementById(
        "condition"
        ).innerText =
        `Condition:
        ${data.weather[0].main}`;

        document.getElementById(
        "humidity"
        ).innerText =
        `Humidity:
        ${data.main.humidity}%`;

        document.getElementById(
        "wind"
        ).innerText =
        `Wind Speed:
        ${data.wind.speed} km/h`;

        /* SAVE CITY */

        localStorage.setItem(
        "city",
        city
        );
        loadHourlyForecast(city);

    }

    catch(error){

        alert("City not found");
    }

});

}

/* FORECAST */

async function loadForecast(){

    const city =
    localStorage.getItem("city")
    || "Delhi";

    const forecastContainer =
    document.getElementById(
    "forecastContainer"
    );

    if(!forecastContainer) return;

    const forecastUrl =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response =
        await fetch(forecastUrl);

        const data =
        await response.json();

        forecastContainer.innerHTML = "";

        /* EVERY 8 ITEMS = NEXT DAY */

        const forecastData =
        data.list.filter(item =>
        item.dt_txt.includes("12:00:00")
        ).slice(0,3);

        forecastData.forEach(day => {

            const date =
            new Date(day.dt_txt);

            const dayName =
            date.toLocaleDateString(
            "en-US",
            { weekday:"short" }
            );

            const icon =
            `https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`;

            forecastContainer.innerHTML += `

            <div class="forecast-card">

                <h2>${dayName}</h2>

                <img src="${icon}">

               <p class="max-temp">
                Max:
                ${Math.round(day.main.temp_max)}°C
               </p>

               <p class="min-temp">
                Min:
                ${Math.round(day.main.temp_min)}°C
               </p> 

                <span>
                ${day.weather[0].main}
                </span>

            </div>

            `;

        });

    }

    catch(error){

        console.log(error);
    }

}

loadForecast();


/* HOURLY FORECAST */

async function loadHourlyForecast(city){

    const hourlyContainer =
    document.getElementById(
    "hourlyContainer"
    );

    if(!hourlyContainer) return;

    const url =
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response =
        await fetch(url);

        const data =
        await response.json();

        hourlyContainer.innerHTML = "";

        const hourlyData =
        data.list.slice(0,8);

        hourlyData.forEach(hour => {

            const time =
            new Date(hour.dt_txt)
            .toLocaleTimeString(
            [],
            {
                hour:'numeric'
            });

            const icon =
`https://openweathermap.org/img/wn/${hour.weather[0].icon}@2x.png`;

            hourlyContainer.innerHTML += `

            <div class="hour-card">

                <h3>${time}</h3>

                <img src="${icon}">

                <p>
                ${Math.round(hour.main.temp)}°C
                </p>

            </div>

            `;

        });

    }

    catch(error){

        console.log(error);
    }

}