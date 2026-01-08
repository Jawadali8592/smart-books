import { FC } from 'react';

interface ProfileManageUserSvgProps {
    className?: string;
}

const ProfileManageUserSvg: FC<ProfileManageUserSvgProps> = ({ className }) => {
    return (
        <>
            <svg height="20" width="21" fill="none" className={className} viewBox="0 0 21 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M10.0643 8.33329C11.9052 8.33329 13.3976 6.84091 13.3976 4.99996C13.3976 3.15901 11.9052 1.66663 10.0643 1.66663C8.22334 1.66663 6.73096 3.15901 6.73096 4.99996C6.73096 6.84091 8.22334 8.33329 10.0643 8.33329Z"
                    stroke="currentColor"
                />
                <path
                    d="M16.731 14.5833C16.731 16.6541 16.731 18.3333 10.0644 18.3333C3.39771 18.3333 3.39771 16.6541 3.39771 14.5833C3.39771 12.5124 6.3827 10.8333 10.0644 10.8333C13.746 10.8333 16.731 12.5124 16.731 14.5833Z"
                    stroke="currentColor"
                />
            </svg>
        </>
    );
};

export default ProfileManageUserSvg;
