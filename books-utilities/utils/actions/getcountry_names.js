// 'use server';
// import axios from 'axios';
// import CountriesData from './countries_list';
import country_names from '@/books-utilities/utils/helper_functions/countrynames/country_names.json';

function get_country(code) {
    try {
        let json_countrydata = country_names;
        // console.log(json_countrydata);
        // let countries = await CountriesData();

        const filteredCountry = json_countrydata?.find((country) => country.code === code);
        return filteredCountry?.name;
    } catch (error) {
        console.log(error.message);
        return null;
    }
}
export default get_country;
