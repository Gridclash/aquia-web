"use client";

import { useEffect, useState } from "react";

type WeatherState = {
  tempF: number;
  windKts: number;
  condition: string;
};

const FALLBACK: WeatherState = {
  tempF: 81,
  windKts: 11,
  condition: "Clear Tradewinds",
};

function decodeWeather(code: number): string {
  if (code === 0) return "Clear Horizon";
  if (code <= 3) return "Fair Coastal Breeze";
  if (code <= 48) return "Warm Marine Mist";
  if (code <= 67) return "Passing Island Shower";
  return "Tradewind Skies";
}

export default function WestEndTelemetry({ compact = false }: { compact?: boolean }) {
  const [timeStr, setTimeStr] = useState<string>("--:-- AST");
  const [weather, setWeather] = useState<WeatherState>(FALLBACK);

  useEffect(() => {
    const updateClock = () => {
      try {
        const fmt = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Anguilla",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTimeStr(`${fmt} AST`);
      } catch {
        setTimeStr("AST (UTC-4)");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const CACHE_KEY = "aquia_westend_telemetry_v1";
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Date.now() - parsed.ts < 20 * 60 * 1000 && parsed.data) {
          setWeather(parsed.data);
          return;
        }
      }
    } catch {
      // ignore storage errors
    }

    const ctrl = new AbortController();
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=18.17&longitude=-63.15&current=temperature_2m,wind_speed_10m,weather_code&temperature_unit=fahrenheit&wind_speed_unit=kn",
      { signal: ctrl.signal }
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!json?.current) return;
        const next: WeatherState = {
          tempF: Math.round(json.current.temperature_2m ?? 81),
          windKts: Math.round(json.current.wind_speed_10m ?? 11),
          condition: decodeWeather(Number(json.current.weather_code ?? 0)),
        };
        setWeather(next);
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: next }));
        } catch {
          // ignore
        }
      })
      .catch(() => {
        // graceful static fallback already set
      });

    return () => ctrl.abort();
  }, []);

  return (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.2em] ${
        compact ? "aq-muted" : "text-[#F3EFE6]/75"
      }`}
    >
      <span>18°10&apos;N · 63°09&apos;W · WEST END, ANGUILLA</span>
      <span className="opacity-35">/</span>
      <span>LOCAL {timeStr}</span>
      <span className="opacity-35">/</span>
      <span>
        {weather.tempF}°F · {weather.windKts} KT · {weather.condition}
      </span>
    </div>
  );
}
