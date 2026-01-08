import Cross_svg from '@/books-utilities/components/global/Special_svgs/Cross_svg';
import Dots_svg from '@/books-utilities/components/global/Special_svgs/Dots_svg';
import { back_svg, helpline_svg, settings_svg } from '@/books-utilities/components/global/SVGS/AllSvgs';

const PayBillHeader = () => {
    return (
        <>
            <div className="flex flex-wrap items-center justify-center border-b border-slate-300 py-2 md:flex-nowrap md:justify-between">
                <div className=" flex w-[99%] flex-wrap items-center   justify-center p-2 px-2 md:mx-4 md:w-[97%] md:flex-nowrap md:justify-between">
                    <div className="flex items-center gap-1">
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="26" viewBox="0 0 25 26" fill="none">
                                <path
                                    d="M20.1656 5.77783C21.6281 5.77783 22.824 6.94068 22.9106 8.40813L22.9156 8.57876V17.2413C22.9156 18.731 21.7739 19.949 20.3331 20.0372L20.1656 20.0423H5.68774C4.22521 20.0423 3.02934 18.8794 2.94276 17.412L2.93774 17.2413V8.57876C2.93774 7.08914 4.07945 5.87112 5.52022 5.78294L5.68774 5.77783H20.1656ZM21.4147 11.8625H4.43674L4.43774 17.2413C4.43774 17.9005 4.92962 18.4427 5.55994 18.5079L5.68774 18.5145H20.1656C20.8128 18.5145 21.3451 18.0135 21.4091 17.3715L21.4156 17.2413L21.4147 11.8625ZM19.1796 15.4327C19.5938 15.4327 19.9296 15.7747 19.9296 16.1966C19.9296 16.5833 19.6474 16.9029 19.2814 16.9535L19.1796 16.9604H16.6796C16.2654 16.9604 15.9296 16.6184 15.9296 16.1966C15.9296 15.8098 16.2118 15.4902 16.5778 15.4396L16.6796 15.4327H19.1796ZM20.1656 7.30561H5.68774C5.04054 7.30561 4.50821 7.80659 4.4442 8.44859L4.43774 8.57876L4.43674 10.3347H21.4147L21.4156 8.57876C21.4156 7.91956 20.9237 7.37738 20.2934 7.31218L20.1656 7.30561Z"
                                    fill="#888EA8"
                                />
                            </svg>
                        </div>
                        <h1 className="w-full text-[20px] font-semibold text-h_dark dark:text-white-light">Pay Bills</h1>
                    </div>
                </div>
                <div className="mt-6 flex flex-wrap items-center   gap-4 md:mt-0">
                    <div className="flex ">
                        <i className="mx-2 cursor-pointer">{back_svg}</i>
                        <i className="mx-2 cursor-pointer">{settings_svg}</i>
                        <i className="mx-2 cursor-pointer">{helpline_svg}</i>
                        <i className="mx-2 cursor-pointer">
                            <Dots_svg />
                        </i>
                        <i className="mx-2 cursor-pointer">
                            <Cross_svg color={'#D25747'} />
                        </i>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PayBillHeader;
