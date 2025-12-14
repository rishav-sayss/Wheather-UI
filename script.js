let searchinput = document.querySelector(".search-input")
let searchbtn = document.querySelector(".search-btn")
let temp = document.querySelector(".temp");
let citys = document.querySelector(".city");
let humidity = document.querySelector(".humidity");
let wind = document.querySelector(".wind");
let whetherimg = document.querySelector(".whetherimg");
searchbtn.addEventListener("click", () => {
    let city = searchinput.value.trim();
    if (city === "") {
        alert("plese enter a city name")
        return
    }
    api(city)
})

async function api(city) {
    let APIkey = "1b848d1ddbb359237d3dc8d12ea730b3";
    let data = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIkey}`)
    let response = await data.json();
    console.log(response)
    if (response.cod == 404) {
        document.querySelector(".error").style.display = "block"
        document.querySelector(".whether").style.display = "none"
    }
    citys.textContent = response.name
    temp.textContent = Math.round(response.main.temp) - 273 + "°C"
    humidity.textContent = response.main.humidity + "%"
    wind.textContent = (response.wind.speed) + "KM/h"
    if (response.weather[0].main === "Haze") {
        whetherimg.src = "./Haze.png"
    }
    else if (response.weather[0].main === "Smoke") {
        whetherimg.src = "./smoke.png"
    }
    else if (response.weather[0].main === "Clouds") {
        whetherimg.src = "./cloud.png"
    }
    else if (response.weather[0].main === "Clear") {
        whetherimg.src = "./clear.png"
    }
    else if (response.weather[0].main === "Drizzle") {
        whetherimg.src = "./drizzle.png"
    }
    else if (response.weather[0].main === "Snow") {
        whetherimg.src = "./snow.png"
    }
    document.querySelector(".whether").style.display = "block"
    document.querySelector(".error").style.display = "none"
}