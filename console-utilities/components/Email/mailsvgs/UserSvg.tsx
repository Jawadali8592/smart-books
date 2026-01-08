import { FC } from 'react';

interface UserSvgProps {
    className?: string;
}

const UserSvg: FC<UserSvgProps> = ({ className }) => {
    return (
        <>
            <svg height="21" width="21" fill="none" className={className} viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M10.0543 9.11344C11.8952 9.11344 13.3876 7.62106 13.3876 5.78011C13.3876 3.93916 11.8952 2.44678 10.0543 2.44678C8.21333 2.44678 6.72095 3.93916 6.72095 5.78011C6.72095 7.62106 8.21333 9.11344 10.0543 9.11344Z"
                    stroke="currentColor"
                />
                <path
                    d="M16.7208 15.3638C16.7208 17.4349 16.7208 19.1138 10.0541 19.1138C3.38745 19.1138 3.38745 17.4349 3.38745 15.3638C3.38745 13.2927 6.37222 11.6138 10.0541 11.6138C13.736 11.6138 16.7208 13.2927 16.7208 15.3638Z"
                    stroke="currentColor"
                />
            </svg>
        </>
    );
};

export default UserSvg;
