import { FC } from 'react';

interface KeyIcon {
    className?: string;
}

const KeyIcon: FC<KeyIcon> = ({ className }) => {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20" className={className}>
            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="14" fill="none" viewBox="0 0 13 14" className={className}>
                <path stroke="#000" strokeLinecap="round" strokeLinejoin="round" d="m4.316 10.5 1.167-1.167H6.65l.793-.793a3.792 3.792 0 1 0-2.332-2.329L.816 10.5v2.333H3.15l1.166-1.166z"></path>
            </svg>
        </svg>
    );
};

export default KeyIcon;
