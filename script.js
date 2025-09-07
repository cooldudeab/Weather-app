const apiKey = 'e1a7df6e08dd756d0d06036c12b5663d'; 

function getWeather() {
  const city = document.getElementById('cityInput').value.trim();
  const errorMsg = document.getElementById('errorMsg');
  const result = document.getElementById('weatherResult');
  
  errorMsg.textContent = '';
  result.style.display = 'none';

  if (!city) {
    errorMsg.textContent = 'Please enter a city name';
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('City not found');
      }
      return response.json();
    })
    .then(data => {
      document.getElementById('cityName').textContent = data.name;
      document.getElementById('temp').textContent = `Temperature: ${data.main.temp} °C`;
      document.getElementById('description').textContent = `Weather: ${data.weather[0].description}`;
      
      const iconCode = data.weather[0].icon;
      const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
      const iconImg = document.getElementById('weatherIcon');
      iconImg.src = iconUrl;
      iconImg.alt = data.weather[0].description;

      result.style.display = 'block';
    })
    .catch(error => {
      errorMsg.textContent = error.message;
    });
}
