import React from "react";
import { format } from "date-fns";
import { parseISO } from "date-fns/fp";
import Container from "./Container";
import WeatherIcon from "./WeatherIcon";
import WeatherDetails from "./WeatherDetails";
import ForecastWeatherDetail from "./ForecastWeatherDetail";
import parseSafeDate from "../utils/parseSafeDate";
import { WeatherForecast } from "../utils/weatherTypes";

type RealWeatherContentProps = {
  data: WeatherForecast;
};

export default function RealWeatherContent({ data }: RealWeatherContentProps) {
  const firstData = data.current;
  const todayForecast = data.forecast.forecastday[0].hour;
  const forecast = data.forecast.forecastday;
  const lastUpdated = parseSafeDate(data.current.last_updated);
  const forecastWithNoToday = forecast.slice(1);

  return (
    <main className="px-3 max-w-7xl mx-auto flex flex-col gap-9 w-full pb-10 pt-4">
      {/* today data */}
      <section className="space-y-4">
        <div className="space-y-2">
          {/* date + fast info */}
          <div className="flex gap-1 text-2xl items-end">
            <p className="text-lg italic">{format(parseISO(firstData.last_updated ?? ''), 'EEEE')}</p>
            <p className="text-lg">{format(parseISO(firstData.last_updated ?? ''), 'dd.MM.yyyy')}</p>
            <p className="text-lg">-{data.location.name}</p>
          </div>
          <Container className="flex gap-10 px-6 items-center">
            {/* short today info */}
            <div className="flex flex-col px-4 items-center">
              <span className="text-5xl">
                {data.current.temp_c}°
              </span>
              <div className="text-xs space-x-1 whitespace-nowrap">
                <span>Feels like{data.current.feelslike_c}°</span>
              </div>
              <div className="text-xs space-x-2 items-center">
                <span>
                  {data.forecast.forecastday[0].day.mintemp_c}°↓
                </span>
                <span>
                  {data.forecast.forecastday[0].day.maxtemp_c}°↑
                </span>
              </div>
            </div>
            {/* scrollabale forecast for the day */}
            <div className="flex gap-10 sm:gap-16 overflow-x-auto w-full justify-between pr-3">
              {todayForecast
                ?.filter((day) => {
                  const parsed = parseSafeDate(day.time);
                  return parsed !== null && lastUpdated !== null && parsed > lastUpdated;
                })
                .map((day, idx) => (
                  <div key={idx} className="flex flex-col items-center justify-center">
                    <p className="whitespace-nowrap">
                      {format(parseISO(day.time), "h:mm a")}
                    </p>
                    <WeatherIcon text={day.condition.text} icon={day.condition.icon} />
                    <p>
                      {day.temp_c}°
                    </p>
                  </div>
                ))}
            </div>
          </Container>
        </div>
        {/* extra details of today forecast */}
        <div className="flex gap-3">
          {/* left side */}
          <Container className="w-fit flex flex-col justify-center items-center px-4">
            <p className="capitalize text-center">{data.current.condition.text}</p>
            <WeatherIcon text={data.current.condition.text ?? ''} icon={data.current.condition.icon ?? ''} />
          </Container>
          {/* right side */}
          <Container className="bg-yellow-200 px-6 gap-4 justify-between overflow-x-auto">
            <WeatherDetails
              visability={firstData.vis_km?.toString() ?? ""}
              humidity={firstData.humidity?.toString() ?? ""}
              airPressure={firstData.pressure_in?.toString() ?? ""}
              windSpeed={firstData.wind_kph?.toString() ?? ""}
              sunrise={data.forecast.forecastday[0].astro.sunrise ?? ""}
              sunset={data.forecast.forecastday[0].astro.sunset ?? ""}
            />
          </Container>
        </div>
      </section>
      {/* forecast data*/}
      <section className="flex w-full flex-col gap-5">
        <p className="text-2xl">Forecast (7 days)</p>
        {forecastWithNoToday?.map((forecast, id) => (
          <ForecastWeatherDetail
            key={id}
            weatherIcon={forecast.day.condition.icon ?? ''}
            date={forecast.date ?? ''}
            day={format(parseISO(forecast.date), "EEEE")}
            temp={forecast.day.avgtemp_c}
            temp_max={forecast.day.maxtemp_c}
            temp_min={forecast.day.mintemp_c}
            description={forecast.day.condition.text}
            feels_like={forecast.day.avgtemp_c}
            visability={forecast.day.avgvis_km.toString()}
            humidity={forecast.day.avghumidity.toString()}
            windSpeed={forecast.day.maxwind_kph.toString()}
            airPressure={forecast.hour[12].pressure_in.toString()}
            sunrise={forecast.astro.sunrise}
            sunset={forecast.astro.sunset}
          />
        ))}
      </section>
    </main>
  );
}