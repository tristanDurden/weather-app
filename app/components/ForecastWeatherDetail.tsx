import React from 'react'
import Container from './Container'
import WeatherIcon from './WeatherIcon'
import WeatherDetails, { WeatherDetailsProps } from './WeatherDetails'

export interface ForecastWeatherDetailProps extends WeatherDetailsProps {
    weatherIcon: string,
    date: string,
    day: string,
    temp: number,
    feels_like: number,
    temp_min:number,
    temp_max: number,
    description: string
}

export default function ForecastWeatherDetail(props: ForecastWeatherDetailProps) {
    const {
        weatherIcon= "22",
        date= "11.22",
        day= "Thursday" ,
        temp=22,
        temp_min=11,
        temp_max=33 ,
        description="yo" 
        } = props;
  return (
    <Container className='gap-4'>
        <section className='flex gap-4 items-center px-4'>
            <div className='flex flex-col justify-center items-center'>
                <WeatherIcon icon={props.weatherIcon} text={props.description} />
                <p>{props.date}</p>
                <p>{props.day}</p>
            </div>
            <div className='w-full'>
                <WeatherDetails
                    visability={props.visability}
                    humidity={props.humidity}
                    airPressure={props.airPressure}
                    windSpeed={props.windSpeed}
                    sunrise={props.sunrise}
                    sunset={props.sunset}
                />
            </div>
        </section>
    </Container>
  )
}