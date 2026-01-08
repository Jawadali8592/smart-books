import { FC } from 'react';

interface IconCaretsDownProps {
    className?: string;
    fill?: boolean;
}

const IconCaretsDown: FC<IconCaretsDownProps> = ({ className, fill = false }) => {
    return (
        <>
     <svg height="25" width="25" fill="none" viewBox="0 0 25 25" xmlns="http://www.w3.org/2000/svg">
	<path d="M11.1831 17.666L6.18311 12.666L11.1831 7.66602" stroke="#4361EE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"/>
	<path d="M18.1831 17.666L13.1831 12.666L18.1831 7.66602" opacity="0.5" stroke="#4361EE" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"/>
</svg>
        </>
    );
};
export default IconCaretsDown;
