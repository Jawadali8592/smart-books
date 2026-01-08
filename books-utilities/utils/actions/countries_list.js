'use server';
import { countries } from 'country-data';

const CountriesData = async () => {
    try {
        const countriesArray = Object.values(countries).filter((c) => c && c.status === 'assigned');

        const seenNames = new Set();
        const seenCodes = new Set();
        const data = [];

        for (const obj of countriesArray) {
            const name = obj.name || '';
            const code = obj.alpha2 || '';
            const currency = obj.currencies?.[0] || '';

            // Skip if name or code already added
            if (seenNames.has(name) || seenCodes.has(code)) {
                continue;
            }

            seenNames.add(name);
            seenCodes.add(code);

            data.push({ name, code, currency });
        }

        return data;
    } catch (error) {
        console.error('Error fetching countries:', error);
        return [];
    }
};

export default CountriesData;