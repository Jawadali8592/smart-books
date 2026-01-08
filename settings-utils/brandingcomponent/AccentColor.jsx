"use client"
import React, { useState } from 'react';
import { ChromePicker } from 'react-color';

export default function AccentColor() {

  const [color, setColor] = useState('#EC563C'); // Default color
    const [isPickerOpen, setIsPickerOpen] = useState(false); // To toggle the color picker

    const handleColorChange = (newColor) => {
        setColor(newColor.hex); // Update the color state
    };


    const pen = (
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
            <g clipPath="url(#clip0_3802_1355)">
                <path
                    d="M19.0531 5.88753C19.3184 5.62965 19.5302 5.32204 19.6765 4.98229C19.8228 4.64253 19.9008 4.27727 19.906 3.90738C19.9111 3.53748 19.8434 3.17019 19.7066 2.82648C19.5698 2.48277 19.3666 2.16938 19.1087 1.9042C18.5741 1.39524 17.8608 1.11696 17.1228 1.12943C16.3848 1.1419 15.6813 1.44414 15.1642 1.97087L12.2642 4.83198C12.0426 5.05182 11.7431 5.17517 11.4309 5.17517C11.1187 5.17517 10.8192 5.05182 10.5976 4.83198L10.2253 4.45976L9.45312 5.25976L15.7642 11.5709L16.5531 10.782L16.1809 10.4098C15.9611 10.1881 15.8377 9.8886 15.8377 9.57642C15.8377 9.26425 15.9611 8.96472 16.1809 8.74309L19.0531 5.88753ZM15.4087 7.97087C15.1144 8.26451 14.9068 8.63358 14.8087 9.03753L11.9865 6.21531C12.3904 6.11717 12.7595 5.90956 13.0531 5.61531L15.9198 2.74309C16.2339 2.41703 16.6641 2.22824 17.1167 2.21784C17.5693 2.20743 18.0077 2.37625 18.3365 2.68753C18.6477 3.01628 18.8166 3.45468 18.8062 3.9073C18.7958 4.35992 18.607 4.79011 18.2809 5.1042L15.4087 7.97087Z"
                    fill="white"
                />
                <path
                    d="M4.77529 17.8097C4.5668 18.0182 4.28403 18.1354 3.98918 18.1354C3.69433 18.1354 3.41156 18.0182 3.20307 17.8097C2.99458 17.6013 2.87745 17.3185 2.87745 17.0236C2.87745 16.7288 2.99458 16.446 3.20307 16.2375L11.042 8.39863L10.2531 7.6153L2.41418 15.4542C2.06797 15.796 1.84352 16.242 1.77527 16.7238C1.70703 17.2055 1.79877 17.6963 2.0364 18.1209L1.21418 18.9431C1.15955 18.995 1.11604 19.0574 1.08632 19.1267C1.05659 19.1959 1.04126 19.2705 1.04126 19.3459C1.04126 19.4212 1.05659 19.4958 1.08632 19.565C1.11604 19.6343 1.15955 19.6967 1.21418 19.7486C1.26582 19.8007 1.32727 19.842 1.39497 19.8702C1.46267 19.8984 1.53528 19.913 1.60862 19.913C1.68196 19.913 1.75458 19.8984 1.82228 19.8702C1.88997 19.842 1.95142 19.8007 2.00307 19.7486L2.79751 18.9486C3.14549 19.1667 3.54794 19.2823 3.95862 19.282C4.2561 19.2818 4.55062 19.2229 4.82522 19.1085C5.09981 18.994 5.34907 18.8264 5.55862 18.6153L13.3975 10.7542L12.6142 9.97085L4.77529 17.8097Z"
                    fill="white"
                />
            </g>
            <defs>
                <clipPath id="clip0_3802_1355">
                    <rect width="20" height="20" fill="white" transform="translate(0.719727 0.304199)" />
                </clipPath>
            </defs>
        </svg>
    );

    const tick = (
        <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none">
            <path
                d="M10.3916 17.6042C6.63155 17.6042 3.59155 14.5642 3.59155 10.8042C3.59155 7.04421 6.63155 4.00421 10.3916 4.00421C14.1516 4.00421 17.1916 7.04421 17.1916 10.8042C17.1916 14.5642 14.1516 17.6042 10.3916 17.6042ZM10.3916 4.80421C7.07155 4.80421 4.39155 7.48421 4.39155 10.8042C4.39155 14.1242 7.07155 16.8042 10.3916 16.8042C13.7116 16.8042 16.3916 14.1242 16.3916 10.8042C16.3916 7.48421 13.7116 4.80421 10.3916 4.80421Z"
                fill="white"
            />
            <path d="M9.59157 13.7642L6.11157 10.2842L6.67157 9.72421L9.59157 12.6442L14.1116 8.12421L14.6716 8.68421L9.59157 13.7642Z" fill="white" />
        </svg>
    );

    return (
        <div className="mt-7">
            <h2 className="text-[14px] font-semibold dark:text-dark-light">Accent Color</h2>
            <div className="flex gap-4 mt-3">
                <div className="flex w-fit items-center gap-1 rounded-[6px] bg-[#2B78B1] p-1 px-5 ">
                    {tick}
                    <h2 className="text-[14px] font-semibold text-white">Blue</h2>
                </div>

                <div className="h-[30px] w-[37px] rounded-[6px] bg-[#EC563C]"></div>

                <div className="h-[30px] w-[37px] rounded-[6px] bg-[#F6D65B]"></div>

                <div className="h-[30px] w-[37px] rounded-[6px] bg-[#3EAEA3]"></div>

                <div className="flex h-[30px] w-[37px] items-center justify-center rounded-[6px] bg-pink"
                 style={{ backgroundColor: color }}
                 onClick={() => setIsPickerOpen(!isPickerOpen)} // Toggle color picker
                >{pen}</div>


               

                {isPickerOpen && (
                    <div style={{ position: 'absolute', zIndex: 2 }}>
                        <ChromePicker
                            color={color}
                            onChange={handleColorChange} // Update color state on change
                        />
                        <button
                            className="mt-2 p-1 bg-gray-200 rounded text-sm"
                            onClick={() => setIsPickerOpen(false)} // Close picker
                        >
                            Close
                        </button>
                    </div>
                )}


            </div>
        </div>
    );
}
