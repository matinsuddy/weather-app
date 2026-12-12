import { useState, useEffect } from "react";
import "./App.css";
import WeatherBackground from "./WeatherBackground";

// ==================== ترجمه‌ها ====================
const translations = {
  fa: {
    cityFactTitle: "💡 دانستنی جالب درباره شهر",
    factLoading: "در حال پیدا کردن یک دانستنی...",
    factError: "فعلاً دانستنی‌ای برای این شهر پیدا نشد.",
    title: "🌤️ پیش‌بینی آب‌وهوا",
    subtitle: "اطلاعات دقیق آب‌وهوا از سراسر جهان",
    placeholder: "نام شهر را وارد کنید",
    search: "جستجو",
    searching: "در حال جستجو...",
    loading: "⏳ در حال دریافت اطلاعات...",
    feelsLike: "🌡️ احساس واقعی",
    humidity: "💧 رطوبت",
    wind: "💨 سرعت باد",
    forecastTitle: "پیش‌بینی ۷ روز آینده",
    footer: " ساخته شده توسط متین ، امیدوارم لذت ببرید ",
    errorNotFound: "شهری با این نام پیدا نشد. لطفاً نام دیگری امتحان کنید.",
    errorGeneral: "مشکلی در دریافت اطلاعات پیش آمد. دوباره تلاش کنید.",
    kmh: "کیلومتر/ساعت",
    mm: "میلی‌متر",
    weather: {
      0: "آسمان صاف",
      1: "عمدتاً صاف",
      2: "نیمه ابری",
      3: "ابری",
      45: "مه",
      48: "مه یخبندان",
      51: "باران ریز سبک",
      53: "باران ریز",
      55: "باران ریز شدید",
      56: "باران ریز یخبندان سبک",
      57: "باران ریز یخبندان",
      61: "باران سبک",
      63: "باران",
      65: "باران شدید",
      66: "باران یخبندان سبک",
      67: "باران یخبندان",
      71: "برف سبک",
      73: "برف",
      75: "برف شدید",
      77: "دانه‌های برف",
      80: "رگبار سبک",
      81: "رگبار",
      82: "رگبار شدید",
      85: "رگبار برف سبک",
      86: "رگبار برف شدید",
      95: "رعد و برق",
      96: "رعد و برق با تگرگ",
      99: "رعد و برق شدید با تگرگ",
    },
  },
  en: {
    cityFactTitle: "💡 Interesting Fact About This City",
    factLoading: "Finding an interesting fact...",
    factError: "No fact found for this city.",
    title: "🌤️ Weather Forecast",
    subtitle: "Accurate weather information from around the world",
    placeholder: "Enter city name",
    search: "Search",
    searching: "Searching...",
    loading: "⏳ Loading weather data...",
    feelsLike: "🌡️ Feels like",
    humidity: "💧 Humidity",
    wind: "💨 Wind speed",
    forecastTitle: "7-Day Forecast",
    footer: "Made by Matin, I hope you enjoy it.",
    errorNotFound: "City not found. Please try another name.",
    errorGeneral: "Something went wrong. Please try again.",
    kmh: "km/h",
    mm: "mm",
    weather: {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Drizzle",
      55: "Dense drizzle",
      56: "Light freezing drizzle",
      57: "Freezing drizzle",
      61: "Slight rain",
      63: "Rain",
      65: "Heavy rain",
      66: "Light freezing rain",
      67: "Freezing rain",
      71: "Slight snow",
      73: "Snow",
      75: "Heavy snow",
      77: "Snow grains",
      80: "Slight rain showers",
      81: "Rain showers",
      82: "Violent rain showers",
      85: "Slight snow showers",
      86: "Heavy snow showers",
      95: "Thunderstorm",
      96: "Thunderstorm with hail",
      99: "Thunderstorm with heavy hail",
    },
  },
};

function App() {
  // ==================== State ها ====================
  const [searchQuery, setSearchQuery] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState("fa"); // زبان پیش‌فرض: فارسی
  const [cityFact, setCityFact] = useState("");
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites"); // برای شهر مورد علاقه
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);
  // دسترسی راحت به ترجمه‌های زبان فعلی
  const t = translations[language];

  // ==================== تغییر زبان ====================
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "fa" ? "en" : "fa"));
  };
  const addFavorite = () => {
    if (!weather) return;

    const exists = favorites.some((city) => city.name === weather.city);

    if (exists) return;

    setFavorites([
      ...favorites,
      {
        name: weather.city,
        country: weather.country,
      },
    ]);
  };

  const removeFavorite = (cityName) => {
    setFavorites(favorites.filter((city) => city.name !== cityName));
  };
  // ==================== تبدیل کد هوا به متن و ایموجی ====================
  const getWeatherInfo = (code) => {
    const emojiMap = {
      0: "☀️",
      1: "🌤️",
      2: "⛅",
      3: "☁️",
      45: "🌫️",
      48: "🌫️",
      51: "🌦️",
      53: "🌦️",
      55: "🌧️",
      56: "🌧️",
      57: "🌧️",
      61: "🌧️",
      63: "🌧️",
      65: "🌧️",
      66: "🌧️",
      67: "🌧️",
      71: "🌨️",
      73: "❄️",
      75: "❄️",
      77: "❄️",
      80: "🌦️",
      81: "🌧️",
      82: "🌧️",
      85: "🌨️",
      86: "❄️",
      95: "⛈️",
      96: "⛈️",
      99: "⛈️",
    };

    return {
      text: t.weather[code] || (language === "fa" ? "نامشخص" : "Unknown"),
      emoji: emojiMap[code] || "🌡️",
    };
  };
  const getCityFact = async (city, country) => {
    try {
      const lang = language === "fa" ? "fa" : "en";

      const searchUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
        city + " " + country,
      )}&format=json&origin=*&srlimit=1`;

      const searchResponse = await fetch(searchUrl);
      const searchData = await searchResponse.json();

      let result = searchData.query?.search?.[0];

      // اگر در ویکی‌پدیای فارسی نتیجه‌ای نبود، انگلیسی را امتحان کن
      if (!result && lang === "fa") {
        const fallbackUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
          city + " " + country,
        )}&format=json&origin=*&srlimit=1`;

        const fallbackResponse = await fetch(fallbackUrl);
        const fallbackData = await fallbackResponse.json();

        result = fallbackData.query?.search?.[0];

        if (result) {
          const summaryResponse = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(result.title)}`,
          );

          const summaryData = await summaryResponse.json();
          return summaryData.extract || "";
        }
      }

      if (!result) return "";

      const summaryResponse = await fetch(
        `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(result.title)}`,
      );

      const summaryData = await summaryResponse.json();

      return summaryData.extract || "";
    } catch (error) {
      console.log("City fact error:", error);
      return "";
    }
  };
  // ==================== جستجو و دریافت اطلاعات ====================
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError("");
    setWeather(null);
    setCityFact("");

    try {
      // پیدا کردن مختصات شهر
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchQuery)}&count=1&language=${language}`,
      );
      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(t.errorNotFound);
      }

      const { latitude, longitude, name, country, admin1 } = geoData.results[0];

      // دریافت اطلاعات آب‌وهوا
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,apparent_temperature&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto&forecast_days=7`,
      );
      const weatherData = await weatherResponse.json();

      setWeather({
        city: name,
        region: admin1 || "",
        country: country || "",
        current: weatherData.current,
        daily: weatherData.daily,
      });

      // دریافت فکت شهر
      const fact = await getCityFact(name, country || "");
      setCityFact(fact);
    } catch (err) {
      setError(err.message || t.errorGeneral);
    } finally {
      setLoading(false);
    }
  };

  // ==================== فرمت تاریخ ====================
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "fa" ? "fa-IR" : "en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  // ==================== JSX ====================
  return (
    <div className="app" dir={language === "fa" ? "rtl" : "ltr"}>
      <WeatherBackground weatherCode={weather?.current?.weather_code} />
      {/* هدر */}
      <header className="header">
        <div className="header-top">
          <h1>{t.title}</h1>

          {/* دکمه تغییر زبان */}
          <button
            className="lang-btn"
            onClick={toggleLanguage}
            title={language === "fa" ? "Switch to English" : "تغییر به فارسی"}
          >
            {language === "fa" ? "English" : "فارسی"}
          </button>
        </div>
        <p>{t.subtitle}</p>
      </header>

      {/* فرم جستجو */}
      <form className="search-form" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder={t.placeholder}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? t.searching : t.search}
        </button>
      </form>
      <div className="favorites">
        <h3>Your fav list⭐</h3>

        {favorites.length > 0 && (
          <div className="favorites">
            <h3>Your fav list ⭐</h3>

            {favorites.map((city) => (
              <div key={city.name} className="favorite-item">
                <span>
                  {city.name} - {city.country}
                </span>

                <button type="button" onClick={() => setSearchQuery(city.name)}>
                  Selected
                </button>

                <button type="button" onClick={() => removeFavorite(city.name)}>
                  ❌
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* پیام خطا */}
      {error && <div className="error-message">{error}</div>}

      {/* لودینگ */}
      {loading && <div className="loading">{t.loading}</div>}

      {/* نمایش اطلاعات آب‌وهوا */}
      {weather && (
        <div className="weather-container">
          {/* وضعیت فعلی */}
          <div className="current-weather">
            <button
              type="button"
              className="favorite-add-btn"
              onClick={addFavorite}
              disabled={favorites.some((city) => city.name === weather.city)}
            >
              {favorites.some((city) => city.name === weather.city)
                ? "Added ⭐"
                : "⭐ Add to favorites"}
            </button>
            <h2>
              {weather.city}
              {weather.region && `، ${weather.region}`}
              {weather.country && ` - ${weather.country}`}
            </h2>

            <div className="current-main">
              <div className="weather-icon">
                {getWeatherInfo(weather.current.weather_code).emoji}
              </div>

              <div className="temp-info">
                <div className="temperature">
                  {Math.round(weather.current.temperature_2m)}°
                </div>
                <div className="condition">
                  {getWeatherInfo(weather.current.weather_code).text}
                </div>
              </div>
            </div>

            <div className="current-details">
              <div className="detail-item">
                <span>{t.feelsLike}</span>
                <strong>
                  {Math.round(weather.current.apparent_temperature)}°
                </strong>
              </div>
              <div className="detail-item">
                <span>{t.humidity}</span>
                <strong>{weather.current.relative_humidity_2m}%</strong>
              </div>
              <div className="detail-item">
                <span>{t.wind}</span>
                <strong>
                  {Math.round(weather.current.wind_speed_10m)} {t.kmh}
                </strong>
              </div>
            </div>
          </div>

          {/* فکت جالب شهر */}
          <div className="city-fact">
            <h3>{t.cityFactTitle}</h3>

            {cityFact ? <p>{cityFact}</p> : <p>{t.factError}</p>}
          </div>

          {/* پیش‌بینی ۷ روزه */}
          <div className="forecast">
            <h3>{t.forecastTitle}</h3>
            <div className="forecast-grid">
              {weather.daily.time.map((date, index) => {
                const weatherInfo = getWeatherInfo(
                  weather.daily.weather_code[index],
                );
                return (
                  <div className="forecast-card" key={date}>
                    <div className="forecast-date">{formatDate(date)}</div>
                    <div className="forecast-emoji">{weatherInfo.emoji}</div>
                    <div className="forecast-condition">{weatherInfo.text}</div>
                    <div className="forecast-temps">
                      <span className="max">
                        {Math.round(weather.daily.temperature_2m_max[index])}°
                      </span>
                      <span className="min">
                        {Math.round(weather.daily.temperature_2m_min[index])}°
                      </span>
                    </div>
                    {weather.daily.precipitation_sum[index] > 0 && (
                      <div className="precipitation">
                        🌧️ {weather.daily.precipitation_sum[index]} {t.mm}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* فوتر */}
      <footer className="footer">
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

export default App;
