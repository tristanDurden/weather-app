import React from 'react'
import Image from "next/image"
import { cn } from '../utils/cn';

type Props = {
    text: string,
    icon: string
}

export default function WeatherIcon(props: Props) {
    const getWeatherIconUrl = (icon: string): string => {
        return `https://${props.icon}`;
      };
      const iconUrl = getWeatherIconUrl(props.icon);
  
  return (
    <div className={cn("relative h-20 w-20")}>
        <Image src={iconUrl} alt={props.text} width={64} height={64}
          className='absolute h-full w-full'
        />
    </div>
  )
}