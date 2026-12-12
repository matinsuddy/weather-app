import "./WeatherBackground.css";
function getWeatherType(code) {
  if (code === 0) return "clear";

  if (code === 1 || code === 2 || code === 3 || code === 45 || code === 48) {
    return "cloudy";
  }

  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return "rain";
  }

  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return "snow";
  }

  if (code >= 95 && code <= 99) return "storm";

  return "clear";
}

function WeatherBackground({ weatherCode }) {
  const type = getWeatherType(weatherCode);

  const particlesCount =
    type === "rain" || type === "storm" ? 40 : type === "snow" ? 25 : 0;

  return (
    <div className={`weather-background weather-${type}`}>
      {type === "clear" && <div className="sun-glow"></div>}

      {(type === "cloudy" || type === "rain" || type === "storm") && (
        <>
          <div className="cloud cloud-one"></div>
          <div className="cloud cloud-two"></div>
          <div className="cloud cloud-three"></div>
        </>
      )}

      {Array.from({ length: particlesCount }, (_, i) => (
        <span
          key={i}
          className={type === "snow" ? "snowflake" : "raindrop"}
          style={{
            left: `${(i * 37) % 100}%`,
            animationDelay: `${-((i * 13) % 10)}s`,
            animationDuration:
              type === "snow" ? `${5 + (i % 5)}s` : `${0.6 + (i % 5) * 0.2}s`,
          }}
        />
      ))}

      {type === "storm" && <div className="lightning"></div>}
    </div>
  );
}

export default WeatherBackground;
