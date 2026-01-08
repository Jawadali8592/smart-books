'use client';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CloudSVG from '../icon/CloudSVG';
import { fetchIpData } from '@/books-utilities/utils/helper_functions/IpFunctions/Current_IpData';

export default function HomeHead({ user }) {
    const [time, setTime] = useState('');
    const [date, setDate] = useState('');
    const [greeting, setGreeting] = useState('');
    const [location, setLocation] = useState('Fetching location...');
    const [temperature, setTemperature] = useState(null);
    const [weatherDescription, setWeatherDescription] = useState('');

    // const [user_data, setUser_data] = useState(null);
    // useEffect(() => {
    //     if(user && !user_data){
    //         setUser_data(user);
    //     }
    // }, [user]);

    // async function GetOrgData() {
    //     try {
    //         let SessionUser = await loggeduser();

    //         setUser_data(SessionUser?.user);
    //     } catch (error) {
    //         console.log(error);
    //     }
    // }

    useEffect(() => {
        // Set greeting based on the current time of day
        const updateGreeting = () => {
            const currentHour = new Date().getHours();
            if (currentHour < 12) {
                setGreeting('Good morning');
            } else if (currentHour < 18) {
                setGreeting('Good afternoon');
            } else {
                setGreeting('Good evening');
            }
        };

        // Update time and date every second
        const updateTime = () => {
            const now = new Date();
            // console.log(now);
            setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
            setDate(now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }));
        };

        updateGreeting();
        updateTime();
        const timeInterval = setInterval(updateTime, 1000);

        // Get user's location using IP-based geolocation API and fetch weather
        const fetchLocationAndWeather = async () => {
            try {
                const data = await fetchIpData();

                // console.log(data)

                if (data?.city) {
                    setLocation(data?.city);
                    // Fetch weather using latitude and longitude
                    // fetchWeather(latitude, longitude);
                } else {
                    setLocation('Unable to fetch location');
                }
            } catch (error) {
                console.error('Error fetching location:', error);
                setLocation('Unable to fetch location');
            }
        };

        // Fetch weather data using OpenWeatherMap API
        // const fetchWeather = async (latitude, longitude) => {
        //     try {
        //         const apiKey = 'YOUR_OPENWEATHERMAP_API_KEY';
        //         const weatherResponse = await axios.get(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${apiKey}`);
        //         const weatherData = weatherResponse.data;

        //         setTemperature(weatherData.main.temp);
        //         setWeatherDescription(weatherData.weather[0].description);
        //     } catch (error) {
        //         console.error('Error fetching weather:', error);
        //         setWeatherDescription('Unable to fetch weather');
        //     }
        // };

        fetchLocationAndWeather();

        return () => clearInterval(timeInterval);
    }, []);

    return (
        <div className="flex flex-wrap items-center justify-center gap-4 rounded-md shadow-cardbox bg-white px-3 p-4 py-4 dark:border-[#191e3a] dark:bg-black md:justify-between">
            <div className='pl-2'>
                <h1 className="text-[20px] font-semibold capitalize md:text-[24px]">
                    {greeting}, {`${user?.user?.firstname || 'User'}!`}
                </h1>
                <p className="mt-3 text-[#444] dark:text-white-light text-[14px]">
                    <span className="font-bold">Pro tip:</span> 72% of businesses that track expenses daily save 15% annually!
                </p>
            </div>
            <div className="flex items-center gap-10 rounded-md bg-weathergrad p-2 text-white">
                <div>
                    <div className="flex items-center gap-1">
                        <CloudSVG />
                        <p className="text-[14px] md:text-[16px]">{weatherDescription ? weatherDescription.charAt(0).toUpperCase() + weatherDescription.slice(1) : 'Cloudy'}</p>
                    </div>
                    <p className="mt-5 text-[30px] md:text-[34px]">{temperature !== null ? `${temperature}°C` : '30°'}</p>
                </div>
                <div className="text-right">
                    <p className="text-[14px] md:text-[16px]">{location}</p>
                    <p className="mt-1 text-[18px] font-[700] md:text-[30px]">{time}</p>
                    <p className="mt-1 text-[11px] md:text-[13px]">{date}</p>
                </div>
            </div>
        </div>
    );
}
