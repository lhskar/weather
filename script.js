const input = document.getElementById("cityInput");
const button = document.getElementById("searchBtn");
const result = document.getElementById("result");

button.addEventListener("click", async function () {
    const city = input.value.trim();

if (city === "") {
 result.innerHTML = '<div class="error">Введите город</div>';
return;
}

result.innerHTML = '<div class="loading">Загрузка...</div>';

try {
const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=ru&format=json`
);
const geoData = await geoResponse.json();
if (!geoData.results) {
 result.innerHTML = '<div class="error">Город не найден</div>';
return;
}
const lat = geoData.results[0].latitude;
const lon = geoData.results[0].longitude;
const name = geoData.results[0].name;
const country = geoData.results[0].country;
const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m&hourly=temperature_2m&timezone=auto`);
const weatherData = await weatherResponse.json();

const temp = weatherData.current.temperature_2m;
const windSpeed = weatherData.current.wind_speed_10m;
const humidity = weatherData.current.relative_humidity_2m;
        
let feelsLike = temp;
if (windSpeed > 5) feelsLike = temp - 2;
else if (humidity > 70) feelsLike = temp - 1;
        
let description = "Ясно";
if (temp < 0) description = "Холодно";
else if (temp > 25) description = "Жарко";
const now = new Date();
const updateTime = now.toLocaleString('ru-RU', {
day: 'numeric',
month: 'long',
hour: '2-digit',
minute: '2-digit'
});

result.innerHTML = `
<div class="card">
<div class="city">${name}</div>
<div class="country">${country}</div>
<div class="temp">${temp}°C</div>
<div class="desc">${description}</div>
<div class="details">
<div class="detail">
<div class="detail-label">Влажность</div>
<div class="detail-value">${humidity}%</div>
</div>
<div class="detail">
<div class="detail-label">Ощущается</div>
<div class="detail-value">${Math.round(feelsLike)}°</div>
</div>
<div class="detail">
<div class="detail-label">Ветер</div>
<div class="detail-value">${windSpeed} км/ч</div>
</div>
</div>
<div class="update-time">
Обновлено: ${updateTime}
</div>
</div>
`;
        
} catch (error) {
console.log('Ошибка:', error);
result.innerHTML = '<div class="error">Ошибка интернета или сервера :( Попробуй позже</div>';
}
});

result.innerHTML = `
<div class="card">
<div style="text-align: center; color: #666; padding: 10px;">
Введите город и нажми "Узнать погоду"
</div>
</div>
`;