import React from 'react';

const ShareSvg = ({ className }) => {
    return (
        <>
            <svg height="20" width="20" fill="none" className={className} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M16.3352 10.0109L12.7014 6.37715V8.32465L12.0206 8.42757C8.6085 8.91049 6.29683 10.6997 4.97475 13.4388C6.81142 12.1405 9.09142 11.5151 11.9097 11.5151H12.7014V13.6447M11.1181 12.3226C7.57933 12.4888 5.046 13.7634 3.20142 16.3442C3.99308 12.3859 6.36808 8.42757 11.9097 7.6359V4.46924L17.4514 10.0109L11.9097 15.5526V12.3067C11.6485 12.3067 11.3872 12.3147 11.1181 12.3226Z"
                    fill="currentColor"
                />
            </svg>
        </>
    );
};

export default ShareSvg;
