'use client';
import IconCaretDown from '@/components/icon/icon-caret-down';
import React, { useEffect, useState } from 'react';

let instances = [];

export default function BarsDropDown({ svg, text, isDropdown = false, children, btn }) {
    // Local state to manage open/close
    const [isOpen, setIsOpen] = useState(false);

    // On mount, register this instance in the shared array
    // On unmount, remove it
    useEffect(() => {
        // Push a reference to our "setIsOpen" into the instances array
        instances.push(setIsOpen);

        return () => {
            // Clean up: remove this instance’s setter when unmounting
            instances = instances.filter((setter) => setter !== setIsOpen);
        };
    }, []);

    // When user clicks, close *all other* dropdowns, then toggle this one
    const handleClick = () => {
        if (isOpen) {
          // If this dropdown is already open, close it
          setIsOpen(false);
        } else {
          // Otherwise, close all other dropdowns first...
          instances.forEach((setter) => setter(false));
          // ...and open this one
          setIsOpen(true);
        }
      };
    return (
        <div>
            {isDropdown ? (
                <div
                    // onClick={() => {
                    //     setIsOpen(!isOpen);
                    // }}
                    onClick={handleClick}
                    className="flex cursor-pointer items-center justify-between gap-4 rounded-md bg-white-light bg-opacity-20 p-3 dark:bg-black md:px-6"
                >
                    <div className="flex items-center gap-3">
                        {svg && svg}
                        {text && <p>{text}</p>}
                    </div>
                    <IconCaretDown className={`${isOpen ? 'rotate-180' : ''} transition-all delay-200`} />
                </div>
            ) : (
                <div className="flex items-center justify-between gap-4 rounded-md bg-white-light bg-opacity-20 p-3 dark:bg-black md:px-6">
                    <div className="flex items-center gap-3">
                        {svg && svg}
                        {text && <p>{text}</p>}
                    </div>
                    {btn && btn}
                </div>
            )}
            {children && <div className={`overflow-hidden transition-all delay-200 ${isOpen ? 'max-h-auto' : 'max-h-0'}`}>{children}</div>}
        </div>
    );
}
