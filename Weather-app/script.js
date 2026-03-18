const apikey = "YOUR_API_KEY";

function getWeather() {
    const city = document.getElenentById("cityInput").value;
    const url ='https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric';
    fetch(url)
    .then(response => response.json())
    .then(data => {
        document.getElementById("city").innerText = data.name;
        document.getElementById("temperature").innerText = "Temperature: " + data.main.temp + "°C";
         document.getElementById("description").innerText =
            data.weather[0].description;
    })

}