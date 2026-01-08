"use server";
import { cache } from "react";
import axios from "axios";

const get_currency = async () => {
  try {
    const response = await fetch(
      "https://openexchangerates.org/api/currencies.json",
      {
        cache: "no-cache",
      }
    );

    // Check for successful response (status code in the 200 range)
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (data) {
      // console.log(data.countries);
      if (Object.entries(data)?.length > 0) {
        const currencyArray = Object.entries(data).map(
          ([key, name]) => ({
            key,
            name: `${key}: ${name}`
          })
        );
        return currencyArray;
      }
      
    } else {
      return [];
    }
  } catch (error) {
    console.error("Error fetching countries:", error);
    return []; // Or handle the error differently, e.g., throw it for further handling
  }
};

// const CountriesData = cache(getCountriesData);

export default get_currency;