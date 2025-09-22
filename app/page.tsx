'use client'

import axios from "axios";
import Navbar from "./components/Navbar";
import { QueryClient, useQuery } from "@tanstack/react-query";
import { WeatherForecast, ForecastDay, HourForecast, Condition } from "./utils/weatherTypes";
import { format } from "date-fns";
import { parseISO } from "date-fns/fp";
import Container from "./components/Container";
import WeatherIcon from "./components/WeatherIcon";
import parseSafeDate from "./utils/parseSafeDate";
import Image from "next/image";
import WeatherDetails from "./components/WeatherDetails";
import ForecastWeatherDetail from "./components/ForecastWeatherDetail";
import { useAtom } from "jotai";
import { loadingCiyAtom, placeAtom } from "./atom";
import { useEffect } from "react";
import WeatherSkeleton from "./components/WeatherSkeleton";
import RealWeatherContent from "./components/RealWeatherContent";


export default function Home() {
  const [place, setPlace] = useAtom(placeAtom);
  const [loadingCity, ] = useAtom(loadingCiyAtom);
  
  const { data, isLoading, error, refetch } = useQuery<WeatherForecast>({
    queryKey: ["reportData"],
    queryFn: async () => {
      const { data } = await axios.get("/api/weather?q=" + place);
      return data;
    }
  });

  useEffect(() => {
    refetch();
  }, [place, refetch])

  console.log(data, data?.current.condition.text);
  if (isLoading) return (
    <WeatherSkeleton />);
  if (error) return <div>Error: {error.message}</div>;
  
  const firstData = data?.current;
  const todayForecast = data?.forecast.forecastday[0].hour;
  const forecast = data?.forecast.forecastday;
  const temp = data?.current.last_updated;
  const lastUpdated = parseSafeDate(data?.current.last_updated);
  const forecastWithNoToday = forecast?.slice(1);

  return (
    <div className="flex flex-col gap-4 bg-gray-100 min-h-screen">
      <Navbar location={data?.location.name} />
      {loadingCity ? <WeatherSkeleton /> :
       data && <RealWeatherContent data={data} />
      }
      
    </div>
  );
}
