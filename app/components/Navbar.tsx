'use client';

import Link from 'next/link'
import React, { useState } from 'react'
import Image from 'next/image'
import { FaSun } from 'react-icons/fa';
import { MdMyLocation, MdOutlineLocationOn } from 'react-icons/md';
import SearchBar from './SearchBar';
import axios from 'axios';
import { useAtom } from 'jotai';
import { loadingCiyAtom, placeAtom } from '../atom';

type Props = {
  location?: string
}

export default function Navbar({location}: Props) {
  const [city, setCity] = useState("");
  const [error, setError] = useState("");
  //suggestions
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setshowSuggestions] = useState(false);
  const [place, setPlace] = useAtom(placeAtom);
  const [_, setLoadingCity] = useAtom(loadingCiyAtom);
  //functions
  async function handleInputChange(value: string) {
    setCity(value);
    if (value.length >=3){
      try {
        const response = await axios.get('/api/search?q=' + value);
        const suggestions = response.data.map((item: any) => item.name);
        setSuggestions(suggestions);
        if (suggestions.length === 0) {
          setError("Location not found");
        } else {
          setError("");
        }
        setshowSuggestions(true);
      } catch (error) {
        setSuggestions([]);
        setError("Error fetching suggestions");
        setshowSuggestions(false);
      }
    } else {
      setSuggestions([]);
      setError("");
      setshowSuggestions(false);
    }
  }
  function handleSuggestionsClick(value: string) {
    setCity(value);
    setshowSuggestions(false);
    setSuggestions([]);
    setError("");
  }
  function handleSubmitSearch(e: React.FormEvent<HTMLFormElement>) {
    setLoadingCity(true);
    //preventing the page to refresh
    e.preventDefault();
    setPlace(city);
    if (city && suggestions.includes(city)) {
      setError(""); // Valid city, clear error
      setshowSuggestions(false);
      setSuggestions([]);
      setLoadingCity(false);
      // ...do your search logic
    } else if (suggestions.length === 0) {
      setError("Location not found");
      setLoadingCity(false);
    } else {
      setError('');
      setTimeout(() => {
        setshowSuggestions(false);
        setSuggestions([]);
        setLoadingCity(false);
      }, 500);
    }
  }
  function handleCurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async(position) => {
        const { latitude, longitude } = position.coords;
        const query = latitude + ',' + longitude;
        try {
          const response = await axios.get('/api/weather?q=' + query);
          const location = response.data.location.name;
          console.log(query, response, location );
          setTimeout(() => {
            setLoadingCity(false);
            setPlace(location);
          }, 500)
        } catch {
          setLoadingCity(false);
        }
      });
    }
  }

  return (
    <>
    <nav className='shadow-md sticky top-0 left-0 z-50 bg-white'>
        <div className='h-[80px] w-full flex items-center justify-between px-3 max-w-7xl mx-auto'>
            {/* logo */}
            <div className='flex items-center justify-center gap-2'>
                <h2 className='text-gray-500 text-3xl'>Weather</h2>
                <FaSun className='text-yellow-200 text-3xl mt-1' />
            </div>
            {/* right side */}
            <section className='flex items-center justify-center gap-2'>
                <MdMyLocation 
                  title='Your current location'
                  onClick={handleCurrentLocation}
                  className='text-gray-500 text-2xl cursor-pointer hover:opacity-70' />
                <MdOutlineLocationOn className=' text-2xl ' />
                <p className='text-slate-900/80 text-sm'>{location}</p>
                <div className='relative hidden md:flex'>
                  <SearchBar 
                  value={city} 
                  onChange={(e) => handleInputChange(e.target.value)} 
                  onSubmit={handleSubmitSearch} />
                  <SuggestionBox 
                    {...{
                      suggestions,
                      showSuggestions,
                      handleSuggestionsClick,
                      error
                    }}/>
                </div>
            </section>
        </div>
    </nav>
    <section className='flex max-w-7xl md:hidden'>
      <div className='relative'>
        <SearchBar 
        value={city} 
        onChange={(e) => handleInputChange(e.target.value)} 
        onSubmit={handleSubmitSearch} />
        <SuggestionBox 
          {...{
            suggestions,
            showSuggestions,
            handleSuggestionsClick,
            error
          }}/>
      </div>
     </section>
    </>
    
  )
}

function SuggestionBox({
  showSuggestions,
  suggestions,
  handleSuggestionsClick,
  error
}: {
  showSuggestions: boolean,
  suggestions: string[],
  handleSuggestionsClick: (item: string) => void,
  error: string
}) {
  return (
    <> {(showSuggestions && (suggestions.length > 0 || error)) && (
        <ul className='mb-4 bg-white absolute border top-[44px] left-0 border-gray-300 rounded-md min-w-[200px] 
          flex flex-col gap-1 py-2 px-2'>
            { suggestions.length === 0 && error && (
              <li className='text-red-500'>{error}</li>
            )}
            { suggestions.map((item, id) => {
              return (
                <li className='cursor-pointer p-1 rounded hover:bg-gray-200' 
                  key={id}
                  onClick={() => handleSuggestionsClick(item)}>
                    {item}
                </li>
              )
            })}
            
        </ul>
      )}
    </>
  )
}