import React, { useState, useEffect } from 'react';

import { fetchWeatherData } from './api/weatherApi';
import WeatherSelect from './components/WeatherSelect';
import WeatherDisplay from './components/WeatherDisplay';
import './styles/WeatherApp.css'; // CSS 파일 연결

function WeatherApp() {
  const [city, setCity] = useState('Seoul');
  const [weather, setWeather] = useState(null);
  // [추가] 로딩 상태를 관리할 State
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true); // API 요청 시작 전에 로딩을 true로!

    fetchWeatherData(city).then((data) => {
      setWeather(data);
      setLoading(false); // 데이터 받아오면 로딩을 false로!
    });
  }, [city]);

  return (
    <div className="weather-container">
      <h2>🌤 실시간 날씨 대시보드</h2>
      <WeatherSelect city={city} setCity={setCity} />
      <hr />
      <WeatherDisplay 
      loading={loading} 
      weather={weather} 
      city={city} />
      
    </div>
  );
}
export default WeatherApp;