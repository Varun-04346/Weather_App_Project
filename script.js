const apiKey = '791ac6be951841333bdfac05a16a2a15';
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const cityName = document.getElementById('cityName');
const temperature = document.getElementById('temperature');
const humidity = document.getElementById('humidity');
const condition = document.getElementById('condition');
const weatherIcon = document.getElementById('weatherIcon');
const weatherResult = document.getElementById('weatherResult');
const errorElement = document.getElementById('error');

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (!city) return alert('Please enter a city name.');

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    console.log('Fetching:', apiUrl);  // Debug: See full API request

    fetch(apiUrl)
        .then(response => {
            if (!response.ok) {
                console.error('API Error Status:', response.status);
                throw new Error('City not found');
            }
            return response.json();
        })
        .then(data => {
            console.log('API Response:', data);  // Debug: Log full API response

            cityName.textContent = data.name;
            temperature.textContent = data.main.temp;
            humidity.textContent = data.main.humidity;
            condition.textContent = data.weather[0].description;
            weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

            weatherResult.classList.remove('hidden');
            errorElement.textContent = '';
        })
        .catch(err => {
            console.error('Fetch Error:', err);
            errorElement.textContent = 'City not found. Please try again.';
            weatherResult.classList.add('hidden');
        });
});
