import axios from 'axios';

const fetchTimeZones = (labelOrValues) => {
    const getTimeZones = () => {
        return Intl.supportedValuesOf('timeZone').map((timeZone) => {
            const date = new Date();
            const timeZoneOffset = new Intl.DateTimeFormat('en-US', {
                timeZone,
                timeZoneName: 'short',
            })
                .formatToParts(date)
                .find((part) => part.type === 'timeZoneName')?.value;
            if (labelOrValues == 'label') {
                return `(GMT ${timeZoneOffset}) ${timeZone}`;
            } else if (labelOrValues == 'values') {
                return timeZone;
            } else {
                return {
                    label: `(GMT ${timeZoneOffset}) ${timeZone}`,
                    value: timeZone,
                };
            }
        });
    };

    let TimeZonesData = getTimeZones();
    // console.log(TimeZonesData)
    return TimeZonesData;
};

export { fetchTimeZones };
