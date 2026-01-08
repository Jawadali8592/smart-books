import { FC } from 'react';

interface Svg6Props {
    className?: string;
}

const ProductSvg: FC<Svg6Props> = ({ className }) => {
    return (
        <>
          

    <svg xmlns="http://www.w3.org/2000/svg" className={className} width="20" height="20" fill="none" viewBox="0 0 20 20">
                <g clipPath="url(#clip0_2148_15749)">
                    <path
                        fill="currentColor"
                        d="M9.117 1.96l7.719 3.859v9.648l-7.719 3.85-7.719-3.85V5.819l7.72-3.86zm5.798 4.23L9.117 3.295 6.881 4.408l5.762 2.914 2.272-1.132zM9.117 9.084l2.208-1.095-5.77-2.913L3.319 6.19l5.798 2.894zm-6.531-1.93v7.57l5.937 2.97v-7.57l-5.937-2.97zm7.125 10.54l5.937-2.97v-7.57l-5.937 2.97v7.57z"
                    ></path>
                </g>
                <defs>
                    <clipPath id="clip0_2148_15749">
                        <path fill="currentColor" d="M0 0H19V19H0z" transform="translate(.21 .846)"></path>
                    </clipPath>
                </defs>
            </svg>

        </>
    );
};

export default ProductSvg;
