import { FC } from 'react';

interface Svg6Props {
    className?: string;
}

const Bundle: FC<Svg6Props> = ({ className }) => {
    return (
        <>
           

            <svg xmlns="http://www.w3.org/2000/svg" className={className} width="18" height="18" fill="none" viewBox="0 0 18 18">
                <g clipPath="url(#clip0_2148_15764)">
                    <path
                        fill="currentColor"
                        d="M12.117.863l5.844 2.921V10.3l-1.063-.53V4.97l-4.25 2.125v2.142l-1.062.531V7.096l-4.25-2.125v1.885l-1.063-.532v-2.54L12.117.863zm0 5.312l1.47-.739-3.844-2.2-1.751.88 4.125 2.059zm2.615-1.303l1.51-.756-4.125-2.066-1.237.622 3.852 2.2zM10.523 10.3l-1.062.532v-.009l-3.188 1.594v3.777l3.188-1.602v1.195l-3.719 1.86-4.781-2.4v-5.61l4.781-2.391 4.781 2.39v.665zm-5.312 5.894v-3.777l-3.188-1.594v3.769l3.188 1.602zm.531-4.698l3.063-1.527-3.063-1.536L2.68 9.969l3.063 1.527zm4.781-.008l3.72-1.86 3.718 1.86v4.374l-3.719 1.86-3.719-1.86v-4.374zm3.188 4.78v-2.53l-2.125-1.063v2.531l2.125 1.063zm3.187-1.062v-2.531l-2.125 1.062v2.532l2.125-1.063zm-2.656-2.39l2-1.005-2-.996-2 .996 2 1.005z"
                    ></path>
                </g>
                <defs>
                    <clipPath id="clip0_2148_15764">
                        <path fill="#fff" d="M0 0H17V17H0z" transform="translate(.96 .846)"></path>
                    </clipPath>
                </defs>
            </svg>
        </>
    );
};

export default Bundle;
