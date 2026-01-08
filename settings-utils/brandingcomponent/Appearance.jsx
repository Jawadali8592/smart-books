import React from 'react';

export default function Appearance() {
    return (
        <div className="mt-4">
            <h2 className="text-[14px] font-semibold">Appearance</h2>

            <div className=" mt-3  flex items-center justify-between rounded-[6px] bg-dark p-2">
                <div className="flex items-center gap-3">
                    {
                        <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
                            <path
                                d="M16.2258 3.47518L14.7978 4.25618L16.2258 5.03718L17.0068 6.46518L17.7878 5.03718L19.2158 4.25618L17.7878 3.47518L17.0068 2.04718L16.2258 3.47518ZM10.7938 4.28918C9.48415 4.55492 8.2619 5.14452 7.23869 6.00414C6.21548 6.86376 5.42391 7.96601 4.93627 9.21024C4.44863 10.4545 4.28045 11.801 4.44709 13.127C4.61373 14.4529 5.10988 15.716 5.89023 16.8009C6.67059 17.8857 7.71028 18.7579 8.91438 19.3376C10.1185 19.9173 11.4486 20.1861 12.7833 20.1195C14.118 20.0529 15.4148 19.653 16.5552 18.9563C17.6956 18.2596 18.6434 17.2883 19.3118 16.1312C16.937 16.1127 14.6658 15.1563 12.9931 13.4705C11.3204 11.7847 10.3818 9.50605 10.3818 7.13118C10.3818 6.15118 10.5128 5.19418 10.7938 4.28918ZM2.38184 12.1312C2.38184 6.60818 6.85884 2.13118 12.3818 2.13118H14.1158L13.2478 3.63118C12.6688 4.63118 12.3818 5.82118 12.3818 7.13118C12.3817 8.1648 12.6104 9.18562 13.0517 10.1203C13.4929 11.055 14.1356 11.8804 14.9337 12.5372C15.7319 13.194 16.6655 13.666 17.6677 13.9191C18.6698 14.1722 19.7156 14.2002 20.7298 14.0012L22.4118 13.6742L21.8688 15.3002C20.5438 19.2682 16.7988 22.1312 12.3818 22.1312C6.85884 22.1312 2.38184 17.6542 2.38184 12.1312ZM20.8818 6.54718L21.7958 8.21718L23.4658 9.13118L21.7958 10.0452L20.8818 11.7152L19.9678 10.0452L18.2978 9.13118L19.9678 8.21718L20.8818 6.54718Z"
                                fill="#888EA8"
                            />
                        </svg>
                    }

                    <h2 className="text-[18px] font-semibold text-[#888EA8]">Dark Panel</h2>
                </div>

                <label className="relative mt-1 h-6 w-12">
                    <input type="checkbox" className="custom_switch peer absolute z-10 h-full w-full cursor-pointer opacity-0" id="custom_switch_checkbox1" />
                    <span className="block h-full rounded-full bg-[#ebedf2] before:absolute before:bottom-1 before:left-1 before:h-4 before:w-4 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:left-7 dark:bg-dark dark:before:bg-white-dark dark:peer-checked:before:bg-white"></span>
                </label>
            </div>

            <div className=" mt-5 flex items-start justify-between">
                <h2 className="text-[14px] font-semibold">I'd like to keep default branding for this organization</h2>
                <div>
                    <label className="relative mb-0 h-4 w-7 cursor-pointer">
                        <input type="checkbox" className="peer absolute z-10 h-full w-full cursor-pointer opacity-0 focus:outline-none focus:ring-0" id="custom_switch_checkbox2" />
                        <span className="block h-full rounded-full border border-[#adb5bd] bg-white before:absolute before:bottom-[2px] before:h-3 before:w-3 before:rounded-full before:bg-[#adb5bd] before:transition-all before:duration-300 peer-checked:border-primary peer-checked:bg-primary peer-checked:before:bg-white dark:bg-dark dark:before:bg-white-dark ltr:before:left-0.5 ltr:peer-checked:before:left-3.5 rtl:before:right-0.5 rtl:peer-checked:before:right-3.5"></span>
                    </label>
                </div>
            </div>
        </div>
    );
}
