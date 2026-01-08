import { FC } from 'react';

interface Svg7Props {
    className?: string;
}

const Svg7: FC<Svg7Props> = ({ className }) => {
    return (
        <>
            <svg height="21" width="20" fill="none" className={className} viewBox="0 0 20 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M17.4243 9.29393C17.4243 13.3689 14.4659 17.1856 10.4243 18.3023C10.1493 18.3773 9.84919 18.3773 9.57419 18.3023C5.53255 17.1856 2.57422 13.3689 2.57422 9.29393V5.63559C2.57422 4.95225 3.0909 4.17725 3.73257 3.91892L8.37418 2.01895C9.41585 1.59395 10.5909 1.59395 11.6325 2.01895L16.2742 3.91892C16.9075 4.17725 17.4326 4.95225 17.4326 5.63559L17.4243 9.29393Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <g opacity="0.4">
                    <path
                        d="M10.0007 10.4437C10.9212 10.4437 11.6673 9.69752 11.6673 8.77702C11.6673 7.85654 10.9212 7.11035 10.0007 7.11035C9.08015 7.11035 8.33398 7.85654 8.33398 8.77702C8.33398 9.69752 9.08015 10.4437 10.0007 10.4437Z"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeMiterlimit="10"
                    />
                    <path d="M10 10.4434V12.9434" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" />
                </g>
            </svg>
        </>
    );
};

export default Svg7;
