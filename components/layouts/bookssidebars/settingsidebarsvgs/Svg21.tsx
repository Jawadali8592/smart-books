import { FC } from 'react';

interface Svg21Props {
    className?: string;
}

const Svg21: FC<Svg21Props> = ({ className }) => {
    return (
        <>
            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M1.66602 10.027C1.66602 6.88432 1.66602 5.31298 2.64232 4.33666C3.61864 3.36035 5.18998 3.36035 8.33268 3.36035H11.666C14.8087 3.36035 16.3801 3.36035 17.3563 4.33666C18.3327 5.31298 18.3327 6.88432 18.3327 10.027V11.6937C18.3327 14.8364 18.3327 16.4078 17.3563 17.384C16.3801 18.3604 14.8087 18.3604 11.666 18.3604H8.33268C5.18998 18.3604 3.61864 18.3604 2.64232 17.384C1.66602 16.4078 1.66602 14.8364 1.66602 11.6937V10.027Z"
                    stroke="currentColor"
                />
                <path d="M5.83398 3.36035V2.11035" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
                <path d="M14.166 3.36035V2.11035" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
                <path d="M1.66602 7.52734H18.3327" opacity="0.5" stroke="currentColor" strokeLinecap="round" />
            </svg>
        </>
    );
};

export default Svg21;
