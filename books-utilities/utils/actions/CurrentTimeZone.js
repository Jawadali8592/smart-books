import moment from 'moment-timezone';

// Function to format the current time zone of the user
const getFormattedTimeZone = () => {
  // Detect the user's current time zone
  const userTimeZone = moment.tz.guess();

  // Get the offset in minutes
  const offset = moment.tz(userTimeZone).utcOffset(); 

  // Get the hours and minutes parts
  const hours = Math.floor(Math.abs(offset) / 60); 
  const minutes = Math.abs(offset) % 60; 

  // Determine the sign of the offset
  const sign = offset >= 0 ? '+' : '-';

  // Format the offset as (GMT +/-XX:XX)
  const formattedOffset = `(GMT ${sign}${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')})`;

  // Return the formatted time zone string in the desired format
  return `${formattedOffset} GMT ${sign}${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} (${userTimeZone})`;
};

export default getFormattedTimeZone;
