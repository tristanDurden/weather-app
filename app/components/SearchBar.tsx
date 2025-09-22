import React from 'react'
import { IoSearch } from 'react-icons/io5';
import { cn } from '@/app/utils/cn';

type Props = {
    className?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export default function SearchBar(props: Props) {
  return (
    <form onSubmit={props.onSubmit} className={cn('flex relative items-center justify-center gap-2 h-10', props.className)}>
        <input type="text" placeholder='Search for a city' value={props.value} onChange={props.onChange}
        className='h-full w-full max-w-[300px] p-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500' />
        <button type='submit' className='p-2 rounded-md cursor-pointer hover:bg-gray-100'>
            <IoSearch className='text-2xl text-gray-500' />
        </button>
    </form>
  )
}