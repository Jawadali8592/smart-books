import { FC } from 'react';

interface Logo2Props {
    className?: string;
}

const Logo2: FC<Logo2Props> = ({ className }) => {
    return (
        <>
            <svg height="21" width="31" fill="none" className={className} viewBox="0 0 31 21" xmlns="http://www.w3.org/2000/svg">
                <g clipPath="url(#clip0_2957_17811)">
                    <path
                        d="M20.7791 0.652354C19.024 0.649868 17.2994 1.11132 15.7804 1.98991C17.3004 2.86748 18.5624 4.12931 19.4399 5.64864C20.3173 7.16797 20.7792 8.89129 20.7791 10.6455H10.7791C10.7787 12.4 11.2407 14.1238 12.1187 15.6432C12.9967 17.1627 14.2596 18.4242 15.7804 19.301C17.2994 20.1796 19.024 20.6411 20.7791 20.6386C23.4312 20.6386 25.9748 19.5857 27.8501 17.7117C29.7255 15.8376 30.7791 13.2958 30.7791 10.6455C30.7791 7.99513 29.7255 5.45334 27.8501 3.57927C25.9748 1.7052 23.4312 0.652354 20.7791 0.652354Z"
                        fill="#E4B843"
                    />
                    <path
                        d="M15.7804 1.98975C14.2596 2.86655 12.9967 4.12813 12.1187 5.64758C11.2407 7.16703 10.7787 8.89075 10.7791 10.6453H20.7791C20.7792 8.89113 20.3173 7.16781 19.4399 5.64848C18.5624 4.12915 17.3004 2.86732 15.7804 1.98975Z"
                        fill="url(#paint0_linear_2957_17811)"
                    />
                    <path
                        d="M15.7804 1.9899C17.3004 2.86748 18.5624 4.12931 19.4399 5.64864C20.3173 7.16797 20.7791 8.89129 20.7791 10.6455H10.7791C10.7787 12.4 11.2407 14.1238 12.1187 15.6432C12.9967 17.1626 14.2596 18.4242 15.7804 19.301C14.2603 20.1794 12.535 20.6408 10.7791 20.6386C8.12689 20.6386 5.58336 19.5857 3.708 17.7117C1.83264 15.8376 0.779053 13.2958 0.779053 10.6455C0.779053 7.99513 1.83264 5.45334 3.708 3.57927C5.58336 1.70519 8.12689 0.652351 10.7791 0.652351C12.535 0.650164 14.2603 1.11158 15.7804 1.9899Z"
                        fill="#2D2D63"
                    />
                    <path
                        style={{ mixBlendMode: 'multiply' }}
                        d="M10.7791 10.6455H20.7791L15.786 19.3011C14.2641 18.425 13.0001 17.1637 12.1211 15.6442C11.2421 14.1247 10.7792 12.4006 10.7791 10.6455Z"
                        fill="url(#paint1_linear_2957_17811)"
                        opacity="0.3"
                    />
                    <path
                        style={{ mixBlendMode: 'multiply' }}
                        d="M10.7791 10.6621C10.7789 12.4163 11.2411 14.1395 12.119 15.6585C12.997 17.1775 14.2598 18.4386 15.7804 19.3149C14.2603 20.1932 12.535 20.6547 10.7791 20.6525C9.02698 20.6546 7.30545 20.1941 5.7887 19.3177L10.7791 10.6621Z"
                        fill="url(#paint2_linear_2957_17811)"
                        opacity="0.3"
                    />
                </g>
                <defs>
                    <linearGradient id="paint0_linear_2957_17811" gradientUnits="userSpaceOnUse" x1="5.71432" x2="21.548" y1="18.1532" y2="2.96961">
                        <stop stopColor="#FFCF8E" />
                        <stop offset="1" stopColor="#FF8B79" />
                    </linearGradient>
                    <linearGradient id="paint1_linear_2957_17811" gradientUnits="userSpaceOnUse" x1="15.7804" x2="15.7804" y1="27.3071" y2="10.9152">
                        <stop offset="0.49" stopColor="white" />
                        <stop offset="0.54" stopColor="#F3F3F3" />
                        <stop offset="0.62" stopColor="#D1D1D1" />
                        <stop offset="0.73" stopColor="#9C9C9C" />
                        <stop offset="0.87" stopColor="#515151" />
                        <stop offset="1" />
                    </linearGradient>
                    <linearGradient id="paint2_linear_2957_17811" gradientUnits="userSpaceOnUse" x1="7.72756" x2="13.6374" y1="24.0321" y2="14.3932">
                        <stop offset="0.49" stopColor="white" />
                        <stop offset="0.54" stopColor="#F3F3F3" />
                        <stop offset="0.62" stopColor="#D1D1D1" />
                        <stop offset="0.73" stopColor="#9C9C9C" />
                        <stop offset="0.87" stopColor="#515151" />
                        <stop offset="1" />
                    </linearGradient>
                    <clipPath id="clip0_2957_17811">
                        <rect height="20" width="30" fill="white" transform="translate(0.779053 0.652344)" />
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};

export default Logo2;
