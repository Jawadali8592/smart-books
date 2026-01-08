import { fetchIpData } from "../Current_IpData";

const getDeviceData = () => {
    const userAgent = navigator.userAgent;
    const deviceID = localStorage.getItem('deviceID') || generateUUID();
    if (!localStorage.getItem('deviceID')) {
        localStorage.setItem('deviceID', deviceID);
    }

    return {
        deviceID,
        userAgent,
        screenWidth: window.screen.width,
        screenHeight: window.screen.height,
        screenScalingFactor: window.devicePixelRatio,
        screenColorDepth: window.screen.colorDepth,
    };
};

const getMultiFactorData = () => {
    const mfaData = [
        {
            type: 'AUTH_CODE', // Example MFA type (you can dynamically set this)
            timestamp: new Date().toISOString().split('.')[0] + 'Z', // UTC timestamp
            uniqueReference: 'fc4b5fd6816f75a7c81fc8eaa9499d6a299bd803397166e8c4cf9280b801d62c', // Example unique reference (hash)
        },
        {
            type: 'TOTP',
            timestamp: new Date().toISOString().split('.')[0] + 'Z', // UTC timestamp
            uniqueReference: '0283da60063abfb3a87f1aed845d17fe2d9ba8c780b478dc4ae048f5ee97a6d5', // Example unique reference (hash)
        },
    ];

    // Construct the header string, ensuring each field is percent-encoded
    const mfaHeaderString = mfaData
        .map((data) => `type=${encodeURIComponent(data.type)}&timestamp=${encodeURIComponent(data.timestamp)}&unique-reference=${encodeURIComponent(data.uniqueReference)}`)
        .join(',');

    return mfaHeaderString;
};

const fphHeaders = async () => {
    const ipdata = await fetchIpData();
    const deviceData = getDeviceData();
    const multiFactorData = getMultiFactorData();
    let windowLocation = window.location;
    let innerWidth = window.innerWidth;
    let innerHeight = window.innerHeight;

    let publicIP = ipdata.ip;

    let data = { deviceData, multiFactorData, windowLocation, innerWidth, innerHeight, publicIP };
    let headers = { 'fph-headers': JSON.stringify(data) };
    return headers;
};

export default fphHeaders;
