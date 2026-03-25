// Weather.jsx
import axios from 'axios';
import { useState } from 'react';


function Weather() {
  const [data, setData] = useState({});
  const [location, setLocation] = useState("");

  const apiKey = '3fc19044c519e1eae20efdcb0efbeb51';
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=imperial`;

  function handleSearch(event) {
    event.preventDefault();
    if (!location.trim()) return;

    axios.get(url)
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        alert("City not found. Please try again.");
        setData({});
      });
  }

  function handleInputChange(event) {
    setLocation(event.target.value);
  }

  return (
    <div className="weather-app">
      <div className="container">
        <h1 className="title">Weather App Dashboard</h1>

        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            value={location}
            onChange={handleInputChange}
            placeholder="Enter city name (e.g. Nairobi)"
            className="search-input"
            required
          />
          <button type="submit" className="search-btn">
            Search
          </button>
        </form>

        {data.name && (
          <div className="weather-info">
            <div className="info-row">
              <span className="label">City:</span>
              <span className="value">{data.name}</span>
            </div>

            <div className="info-row">
              <span className="label">Temperature:</span>
              <span className="value">
                {data.main ? `${Math.round(data.main.temp)}°F` : 'N/A'}
              </span>
            </div>

            <div className="info-row">
              <span className="label">Condition:</span>
              <span className="value">
                {data.weather ? data.weather[0].main : 'N/A'}
              </span>
            </div>

            <div className="info-row">
              <span className="label">Feels Like:</span>
              <span className="value">
                {data.main ? `${Math.round(data.main.feels_like)}°F` : 'N/A'}
              </span>
            </div>

            <div className="info-row">
              <span className="label">Pressure:</span>
              <span className="value">
                {data.main ? `${data.main.pressure} hPa` : 'N/A'}
              </span>
            </div>

            <div className="info-row">
              <span className="label">Humidity:</span>
              <span className="value">
                {data.main ? `${data.main.humidity}%` : 'N/A'}
              </span>
            </div>

            <div className="info-row">
              <span className="label">Wind Speed:</span>
              <span className="value">
                {data.wind ? `${data.wind.speed} mph` : 'N/A'}
              </span>
            </div>
          </div>
        )}

        {!data.name && location && (
          <p className="no-data">No weather data available. Search for a city.</p>
        )}
      </div>
    </div>
  );
}

export default Weather;