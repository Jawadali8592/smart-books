'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

function toLowerCaseSafe(code) {
    if (typeof code === 'string') {
        return code.toLowerCase();
    }
    return '';
}

const LocationIdentifier = ( code ) => {
    const [countryName, setCountryName] = useState('');
    const [error, setError] = useState(null);




    console.log(typeof(code))

    // Safely convert `code` to lowercase
    const lowerCasedCode = toLowerCaseSafe(code);


    useEffect(() => {
        const fetchCountryData = async () => {
            try {
                const response = await fetch(`https://restcountries.com/v3.1/alpha/${lowerCasedCode}`);
                if (!response.ok) {
                    throw new Error('Failed to fetch country data');
                }
                const data = await response.json();
                setCountryName(data[0]?.name?.common || 'Unknown');
            } catch (err) {
                setError(err.message);
            }
        };

        // Only fetch if code is not empty
        if (lowerCasedCode) {
            fetchCountryData();
        }
    }, [lowerCasedCode]);

    // Build the flag URL using the safe lowercase code
    const flagUrl = `https://hatscripts.github.io/circle-flags/flags/${lowerCasedCode}.svg`;

    return (
        <div>
            {error && <div>Error: {error}</div>}
            {!error && lowerCasedCode && (
                <div className="flex items-center gap-2">
                    <Image src={flagUrl} width={32} height={32} alt="country flag" />
                    <span>{countryName}</span>
                </div>
            )}
        </div>
    );
};

export default LocationIdentifier;
