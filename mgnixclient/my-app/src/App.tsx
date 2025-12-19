import { useEffect, useState } from "react";

interface WeatherData {
  date: string;
  temperatureC: number;
  summary: string;
}

export default function App() {
  const [data, setData] = useState<WeatherData[]>([]);

  useEffect(() => {
    fetch("http://localhost:5138/weatherforecast")
      .then(res => res.json())
      .then(setData);
  }, []);

  return (
    <div>
      <h1>.NET API + React + TypeScript</h1>
      {data.map((x, i) => (
        <p key={i}>
          {x.date} — {x.temperatureC}°C — {x.summary}
        </p>
      ))}
    </div>
  );
}
