async function getWeather() {
  const location = document.getElementById('locationInput').value;
  const resultDiv = document.getElementById('result');
  
  if (!location) {
    resultDiv.innerHTML = "<p>Please enter a location.</p>";
    return;
  }

  const apiKey = 'b5f2aae1f7cc49a2a5e43724251807';
  const apiUrl = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error("City not found");
    
    const data = await response.json();

    const { temp_c, condition } = data.current;
    const { name, country } = data.location;

    resultDiv.innerHTML = `
      <h2>${name}, ${country}</h2>
      <h3>${temp_c}°C</h3>
      <p>${condition.text}</p>
      <img src="https:${condition.icon}" alt="${condition.text}" />
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p>Error: ${error.message}</p>`;
  }
}
