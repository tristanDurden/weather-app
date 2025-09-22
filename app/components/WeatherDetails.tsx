import React from 'react'
import { FiDroplet } from 'react-icons/fi'
import { ImMeter } from 'react-icons/im'
import { LuEye, LuSunrise, LuSunset } from 'react-icons/lu'
import { MdAir } from 'react-icons/md'

export type WeatherDetailsProps = {
    visability: string,
    humidity: string,
    windSpeed: string,
    airPressure: string,
    sunrise: string,
    sunset: string
}

export default function WeatherDetails(props: WeatherDetailsProps) {
    const {
        visability = "25",
        humidity = "22",
        windSpeed = "7",
        airPressure = "22",
        sunrise = "6:22",
        sunset = "18:44"
        } = props;
  return (
    <div className='flex justify-between items-center'>
        <SingleWeatherDetail
            name='Visability'
            icon={<LuEye />}
            value={props.visability + "km"} 
        />
        <SingleWeatherDetail
            name='Humidity'
            icon={<FiDroplet />}
            value={props.humidity + "%"} 
        />
        <SingleWeatherDetail
            name='Wind Speed'
            icon={<MdAir />}
            value={props.windSpeed + " km/s"} 
        />
        <SingleWeatherDetail
            name='Air Pressure'
            icon={<ImMeter />}
            value={props.airPressure + " inch"} 
        />
        <SingleWeatherDetail
            name='Sunrise'
            icon={<LuSunrise />}
            value={props.sunrise} 
        />
        <SingleWeatherDetail
            name='Sunset'
            icon={<LuSunset />}
            value={props.sunset} 
        />
    </div>
  )
}

export interface SingleWeatherDetailProps {
    name: string,
    icon: React.ReactNode,
    value: string
}

function SingleWeatherDetail(props: SingleWeatherDetailProps) {
    return (
        <div className='flex flex-col justify-between gap-5 items-center text-xs font-semibold text-black/80'>
            <p className='whitespace-nowrap'>{props.name}</p>
            <div className='text-3xl'>
                {props.icon}
            </div>
            <p>{props.value}</p>
        </div>
    )
}