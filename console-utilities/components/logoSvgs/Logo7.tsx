import { FC } from 'react';

interface Logo7Props {
    className?: string;
}

const Logo7: FC<Logo7Props> = ({ className }) => {
    return (
        <>
            <svg height="29" width="29" fill="none" className={className} viewBox="0 0 29 29" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M24.7614 13.8011C24.7614 19.5061 20.6197 24.8495 14.9614 26.4128C14.5764 26.5178 14.1563 26.5178 13.7713 26.4128C8.11298 24.8495 3.97131 19.5061 3.97131 13.8011V8.67947C3.97131 7.7228 4.69467 6.6378 5.593 6.27614L12.0913 3.61617C13.5496 3.02117 15.1946 3.02117 16.6529 3.61617L23.1513 6.27614C24.0379 6.6378 24.773 7.7228 24.773 8.67947L24.7614 13.8011Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                />
                <path d="M9.60425 14.2351L13.1801 17.811L19.14 11.8511" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
            </svg>
        </>
    );
};

export default Logo7;
