import axios from 'axios';

const fetchIpData = async () => {
    try {
        const responseIp = await axios.get('https://api.ipify.org?format=json');
        const ip = responseIp.data.ip;

        const response = await axios.get(`https://ipapi.co/${ip}/json/`);
        const responseData = response.data;
        return responseData;
    } catch (error) {
        console.log(error.message);
        return null;
    }
};

export { fetchIpData };
