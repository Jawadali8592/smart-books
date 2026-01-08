'use client';
import Image from 'next/image';
import React, { useEffect, useRef, useState } from 'react';

import CountriesData from '@/books-utilities/utils/actions/countries_list';
import OutsideClickHandler from 'react-outside-click-handler';
const Location_drop = ({ countrylist, label, icon, setcountryDetail, defaultCountryCode, getfromIPAddress }) => {
    const [countries, setCountries] = useState([]);
    const [countries2, setCountries2] = useState([]);
    const [searchval, setSearchval] = useState('');
    const [showcountries, setShowcountries] = useState(false);
    const [selected_country, setSelected_country] = useState({
        name: 'United Kingdom',
        flag: 'https://hatscripts.github.io/circle-flags/flags/uk.svg',
        code: 'GB',
    });
    // const [countries, setCountries] = useState([]);
    // const [countries2, setCountries2] = useState([]);
    // const [searchval, setSearchval] = useState("");
    // const [showcountries, setShowcountries] = useState(false);
    // const [selected_country, setSelected_country] = useState({
    //   name: "United Kingdom",
    //   flag: "https://hatscripts.github.io/circle-flags/flags/uk.svg",
    //   code: "GB",
    // });

    var searchref = useRef(null);
    var divref = useRef(null);

    useEffect(() => {
        get_countries();
    }, []);

    async function get_countries() {
        let countries = await CountriesData();
        setCountries(countries);
        setCountries2(countries);
        setcountryDetail(selected_country);
    }

    useEffect(() => {
        // Apply filtering only when the search input is not empty
        if (searchval !== '') {
            const filteredData = countries2.filter((obj) => {
                if (obj.name) {
                    return obj.name.toLowerCase().includes(searchval.toLowerCase());
                }
                return obj.toLowerCase().includes(searchval.toLowerCase());
            });
            setCountries(filteredData);
        } else {
            // Reset citiesdata to the original data when the search input is empty
            setCountries(countries2);
        }
    }, [searchval, countries2]);
    useEffect(() => {
        // Apply filtering only when the search input is not empty
        if (searchval !== '') {
            const filteredData = countries2.filter((obj) => {
                if (obj.name) {
                    return obj.name.toLowerCase().includes(searchval.toLowerCase());
                }
                return obj.toLowerCase().includes(searchval.toLowerCase());
            });
            setCountries(filteredData);
        } else {
            // Reset citiesdata to the original data when the search input is empty
            setCountries(countries2);
        }
    }, [searchval, countries2]);

    useEffect(() => {
        if (defaultCountryCode && countries2.length > 0) {
            const country = countries2.find((obj) => obj.code.toLowerCase() === defaultCountryCode.toLowerCase());

            if (country) {
                setSelected_country({
                    name: country.name,
                    flag: `https://hatscripts.github.io/circle-flags/flags/${country.code.toLowerCase()}.svg`,
                    code: country.code,
                });
                setcountryDetail({
                    name: country.name,
                    flag: `https://hatscripts.github.io/circle-flags/flags/${country.code.toLowerCase()}.svg`,
                    code: country.code,
                });
            }
        }
    }, [defaultCountryCode, countries2]);

    const [serchicon, setSerchicon] = useState(
        <>
            <svg xmlns="http://www.w3.org/2000/svg" width="19" height="18" viewBox="0 0 19 18" fill="none">
                <path
                    d="M17.5054 17.7901C17.9654 18.2501 18.6754 17.5401 18.2154 17.0901L14.4654 13.3301C15.7812 11.8748 16.5084 9.98196 16.5054 8.02006C16.5054 3.63006 12.9354 0.0600586 8.54545 0.0600586C4.15545 0.0600586 0.585449 3.63006 0.585449 8.02006C0.585449 12.4101 4.15545 15.9801 8.54545 15.9801C10.5254 15.9801 12.3554 15.2501 13.7554 14.0401L17.5054 17.7901ZM1.58445 8.02006C1.58445 4.18006 4.71445 1.06006 8.54445 1.06006C12.3844 1.06006 15.5044 4.18006 15.5044 8.02006C15.5044 11.8601 12.3844 14.9801 8.54445 14.9801C4.71445 14.9801 1.58445 11.8601 1.58445 8.02006Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );

    return (
        <>
            <div className=" w-full">
                <label htmlFor="" className="">
                    <b className="text-[14px] font-[600]  dark:text-white">{label ? label : 'Select country'}</b>
                </label>

                <div className=" form-input relative mt-2 w-full  cursor-pointer rounded-[7px] bg-white  px-3 outline-0 dark:border-dark dark:bg-black dark:text-white">
                    <div
                        onClick={() => {
                            setShowcountries(!showcountries);
                        }}
                        ref={divref}
                        className="flex items-center justify-between "
                    >
                        <div className="flex items-center gap-2">
                            <Image height={'20'} width={'20'} className="mr-3 h-[20px] w-[20px]" src={selected_country?.flag} alt="" />
                            <p className="max-w-full overflow-hidden truncate whitespace-nowrap  dark:text-white">{selected_country?.name}</p>
                        </div>
                        {icon && <span>{icon}</span>}
                    </div>
                    {/* map */}
                    {showcountries ? (
                        <>
                            <div className="absolute left-0 top-10 z-[9999999999999] w-full overflow-hidden rounded-[7px] bg-[#FFF] p-[10px] shadow-lg dark:bg-black">
                                <div className="flex items-center rounded-md border border-slate-300 px-2 dark:bg-black">
                                    {serchicon}
                                    <input
                                        className="ml-2 w-full p-2 outline-none dark:bg-black "
                                        type="search"
                                        ref={searchref}
                                        placeholder="search"
                                        onChange={(e) => {
                                            setSearchval(e.target.value);
                                        }}
                                    />
                                </div>

                                <div className="flex max-h-[300px] flex-col gap-[10px] overflow-auto">
                                    {countries?.map((obj, key) => {
                                        return (
                                            <div key={key} id="option">
                                                <div
                                                    id="option"
                                                    onClick={() => {
                                                        setcountryDetail({
                                                            ...selected_country,
                                                            name: obj?.name,
                                                            flag: obj?.code
                                                                ? `https://hatscripts.github.io/circle-flags/flags/${obj?.code.toLowerCase()}.svg`
                                                                : `https://hatscripts.github.io/circle-flags/flags/uk.svg`,
                                                            code: obj?.code,
                                                        });
                                                        setSelected_country({
                                                            ...selected_country,
                                                            name: obj?.name,
                                                            flag: obj?.code
                                                                ? `https://hatscripts.github.io/circle-flags/flags/${obj?.code.toLowerCase()}.svg`
                                                                : `https://hatscripts.github.io/circle-flags/flags/uk.svg`,
                                                        });
                                                        setSearchval('');
                                                        setShowcountries(false);
                                                    }}
                                                    className="flex cursor-pointer items-center rounded-[7px] border border-white p-[10px]  text-[14px] font-[400] hover:bg-primary hover:text-white dark:border-none dark:text-white "
                                                >
                                                    <i id="option" className="mr-2">
                                                        <Image
                                                            id="option"
                                                            src={`https://hatscripts.github.io/circle-flags/flags/${obj?.code.toLowerCase()}.svg`}
                                                            width={'20'}
                                                            height={'20'}
                                                            alt="img"
                                                        />
                                                    </i>
                                                    <p className="" id="option">
                                                        {obj?.name}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </>
                    ) : (
                        <></>
                    )}
                </div>
            </div>

            <OutsideClickHandler
                onOutsideClick={(event) => {
                    if (showcountries == true && searchref.current != event.target && event.target.id != 'option' && !divref.current.contains(event.target)) {
                        setShowcountries(false);
                    }
                }}
            ></OutsideClickHandler>
        </>
    );
};

export default Location_drop;
