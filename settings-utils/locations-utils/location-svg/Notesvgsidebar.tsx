import { FC } from 'react';

interface IconMailProps {
    className?: string;
}

const Notesvgsidebar: FC<IconMailProps> = ({ className }) => {
    return (
        <>
       

            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="21" height="20" viewBox="0 0 21 20" fill="none">
                <path
                    d="M11.2321 5.84753L15.2105 6.90669M10.3805 9.01086L12.3688 9.54086M10.4796 14.9717L11.2746 15.1842C13.5246 15.7842 14.6496 16.0834 15.5363 15.5742C16.4221 15.0659 16.7238 13.9467 17.3263 11.71L18.1788 8.54586C18.7821 6.30836 19.083 5.19003 18.5713 4.30836C18.0596 3.4267 16.9355 3.12753 14.6846 2.52836L13.8896 2.31586C11.6396 1.71586 10.5146 1.41669 9.62879 1.92586C8.74212 2.43419 8.44046 3.55336 7.83712 5.79003L6.98546 8.95419C6.38212 11.1917 6.08046 12.31 6.59296 13.1917C7.10462 14.0725 8.22962 14.3725 10.4796 14.9717Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M10.4994 17.4548L9.70604 17.6715C7.46104 18.2823 6.33937 18.5881 5.45437 18.069C4.57104 17.5506 4.26937 16.4106 3.66854 14.129L2.8177 10.9023C2.21604 8.62147 1.9152 7.48064 2.42604 6.58231C2.8677 5.80481 3.8327 5.83314 5.0827 5.83314"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </>
    );
};
export default Notesvgsidebar;
