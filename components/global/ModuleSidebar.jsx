'use client';
import React, { useEffect, useRef } from 'react';

export default function ModuleSidebar({ isOpen, onClose, children, maxWidth = ''  }) {
    const modalRef = useRef(null);

    // Close the sidebar when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (modalRef.current && !modalRef.current.contains(event.target)) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        // Cleanup the event listener
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen, onClose]);

    return (
        <div
            className={`fixed inset-0 z-40 bg-black bg-opacity-50 transition-opacity duration-300 ${
                isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
            }`}
        >
            <div
                ref={modalRef}
                className={`absolute top-0 right-0 w-full h-full ${maxWidth} bg-white shadow-lg transition-transform duration-300 ease-in-out ${
                    isOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className="">{children}</div>
            </div>
        </div>
    );
}
