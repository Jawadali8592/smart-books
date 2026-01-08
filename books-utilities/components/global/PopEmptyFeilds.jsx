export default function PopEmptyFeilds(obj) {
    if (Array.isArray(obj)) {
        const cleanArray = obj.map((item) => PopEmptyFeilds(item)).filter((item) => item !== null && item !== undefined && item !== '');

        return cleanArray.length > 0 ? cleanArray : null;
    } else if (typeof obj === 'object' && obj !== null) {
        const cleanObj = Object.entries(obj)
            .map(([key, value]) => [key, PopEmptyFeilds(value)])
            .reduce((acc, [key, value]) => {
                if (value !== null && value !== undefined && value !== '' && !(Array.isArray(value) && value.length === 0)) {
                    acc[key] = value;
                }
                return acc;
            }, {});

        return Object.keys(cleanObj).length > 0 ? cleanObj : null;
    } else {
        return obj;
    }
}
