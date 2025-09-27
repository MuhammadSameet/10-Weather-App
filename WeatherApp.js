const Apikey = 'c7851481352edbbeb70bbf0a3fd81f82';
// const cityName = ""
const inputEl = document.getElementById("input");
const containerEl = document.getElementById("container")
const tempEl = document.getElementById("data")
const countryName = document.getElementById("country-Name")
const weather = document.getElementById("weather")
const Moisture = document.getElementById("Moisture")
const Wind = document.getElementById("Wind")
const Clouds = document.getElementById("Clouds")
const AvgTemp = document.getElementById("Avg-Temp")
const MaxTemp = document.getElementById("Max-Temp")
const MinTemp = document.getElementById("Min-Temp")

function click() {

    const cityName = inputEl.value.trim();

    if (!cityName) {
        alert("Please enter a city name.");
        return;
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${Apikey}&units=metric`;
    fetch(apiUrl)
        .then((success) => {
            return success.json()
        })
        .then((actualData) => {

            displayData(actualData)
            console.log(actualData);

        })
        .catch((err) => {
            console.log('this is yor err', err);

        })
}

const displayData = (weatherdata) => {

    if (!weatherdata || !weatherdata.main) {
        tempEl.innerHTML = 'No data Found'
        return;
    }
    else {
        const avg = ((weatherdata.main.temp_min + weatherdata.main.temp_max) / 2).toFixed(1);
        tempEl.innerText = `${weatherdata.main.temp}`
        countryName.innerText = `${weatherdata.sys.country}`
        weather.innerText = `${weatherdata.name} , ${weatherdata.weather[0].description}`
        Moisture.innerText = `${weatherdata.main.humidity} %`
        Wind.innerText = `${weatherdata.wind.speed} m/s`
        Clouds.innerText = `${weatherdata.clouds.all} %`
        MinTemp.innerText = `${weatherdata.main.temp_min} °C`
        MaxTemp.innerText = `${weatherdata.main.temp_max} °C`
        AvgTemp.innerText = `${avg} °C`;

        inputEl.value = '';

        setTimeout(() => {
            tempEl.innerText = ''
            countryName.innerText = ''
            weather.innerText = ''
            Moisture.innerText = ''
            Wind.innerText = ''
            Clouds.innerText = ''
            MinTemp.innerText = ''
            MaxTemp.innerText = ''
            AvgTemp.innerText = ''
        }, 7000)

    }

}


document.getElementById("search-btn").addEventListener("click", click);

