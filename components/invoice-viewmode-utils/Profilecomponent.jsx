'use client';
import React, { useState, useEffect, useRef } from 'react';

import {
    edit1,
    cll,
    mese,
    celend,
    notis,
    what,
    gri,
    svvv,
    sir,
    mesag,
    phon,
    enroll,
    locked,
    linkdin,
    smsv,
    log,
    dropwhatsap,
    dropcal,
    dropmeeting,
    dropem,
    postdrop,
} from '@/books-utilities/components/global/SVGS/AllSvgs';
import Invoicelistcomp from './Invoicelistcomp';
import Sidebar from '../global/ModuleSidebar';
import CreateTask from './View-invoice-Popup-comp/CreateTask';
import StretchablePopup from '../global/StreatchablePopup';
import CreateSmsModal from './View-invoice-Popup-comp/CreateSmsModal';
import CreateWhatsapModal from './View-invoice-Popup-comp/CreateWhatsapModal';
import CreateCallModal from './View-invoice-Popup-comp/CreateCallModal';
import CreateMeetingModal from './View-invoice-Popup-comp/CreateMeetingModal';
import CreateLinkdinModal from './View-invoice-Popup-comp/CreateLinkdinModal';
import CreateNoteModal from './View-invoice-Popup-comp/CreateNoteModal';
import CreatePostMailModal from './View-invoice-Popup-comp/CreatePostMailModal';

export default function Profilecomponent() {
    const [searchTerm, setSearchTerm] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); // State for toggling dropdown visibility
    const [activeOption, setActiveOption] = useState(null); // State to track the active option
    const dropdownRef = useRef(null); // Ref to track the dropdown container
    const [modalOpen, setModalOpen] = useState(false); // To handle popup visibility
    const [activeComponent, setActiveComponent] = useState(null); // To track the active component
    const [popupTitle, setPopupTitle] = useState('Dynamic Popup'); // To track the title dynamically

    // States for the new popup
    const [secondModalOpen, setSecondModalOpen] = useState(false); // NEW: To handle second popup visibility
    const [secondPopupTitle, setSecondPopupTitle] = useState(''); // NEW: To handle second popup title
    const [secondPopupContent, setSecondPopupContent] = useState(null); // NEW: To handle second popup content
    // Options data
    const options = [
        { label: 'Enroll in sequence', iconLeft: enroll, iconRight: locked },
        { label: 'Engage on LinkedIn', iconLeft: linkdin, iconRight: smsv },
        { label: 'Log SMS', iconLeft: log },
        { label: 'Log a LinkedIn message', iconLeft: linkdin },
        { label: 'Log a WhatsApp message', iconLeft: dropwhatsap },
        { label: 'Log a call', iconLeft: dropcal },
        { label: 'Log a meeting', iconLeft: dropmeeting },
        { label: 'Log an email', iconLeft: dropem },
        { label: 'Log postal mail', iconLeft: postdrop },
        { label: 'Create a WhatsApp message', iconLeft: dropwhatsap, iconRight: locked },
    ];

    // Filter options based on search term
    const filteredOptions = options.filter((option) => option.label.toLowerCase().includes(searchTerm.toLowerCase()));

    const svg = [
        { icon: edit1, component: <div><CreateNoteModal/></div>, title: 'Log Note' },
        {
            icon: cll,
            component: (
                <div>
                    <CreateCallModal />
                </div>
            ),
            title: 'Log Call',
        },
        {
            icon: mese,
            component: (
                <div>
                    <CreateSmsModal />
                </div>
            ),
            title: 'Log SMS',
        },
        { icon: celend, component: <div>Calendar Component Content</div>, title: 'Calendar Event' },
        {
            icon: notis,
            component: (
                <div>
                    <CreateTask />
                </div>
            ),
            title: 'Add Task',
        },
        {
            icon: what,
            component: (
                <div>
                    <CreateWhatsapModal />
                </div>
            ),
            title: 'Log WhatsApp Message',
        },
    ];

    const handleButtonClick = (component, title) => {
        setActiveComponent(component); // Set the active component
        setPopupTitle(title); // Set the dynamic title
        setModalOpen(true); // Open the popup
    };

    // Close the dropdown when clicking outside
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false); // Close the dropdown
            }
        };

        // Add event listener
        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            // Cleanup event listener
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, []);

    const handleOptionClick = (label) => {
        // Set data for the second popup based on the clicked option
        setSecondPopupTitle(label); // NEW: Set the popup title dynamically
        setSecondPopupContent(getPopupContent(label)); // NEW: Set the popup content dynamically
        setSecondModalOpen(true); // NEW: Open the second popup
    };

    const getPopupContent = (label) => {
        switch (label) {
            // case 'Enroll in sequence':
            //     return <p>Details about enrolling in a sequence...</p>;
            case 'Engage on LinkedIn':
                return <p></p>;
            case 'Log SMS':
                return <p><CreateSmsModal/></p>;
            case 'Log a LinkedIn message':
                return <p><CreateLinkdinModal/></p>;
            case 'Log a WhatsApp message':
                return <p><CreateWhatsapModal/></p>;
            case 'Log a call':
                return <p><CreateCallModal/></p>;
            case 'Log a meeting':
                return <p><CreateMeetingModal/></p>;
            // case 'Log an email':
            //     return <p>Details about logging an email...</p>;
            case 'Log postal mail':
                return <p><CreatePos    tMailModal/></p>;
            case 'Create a WhatsApp message':
                return <p>...</p>;
            default:
                return <p>No content available.</p>;
        }
    };

    return (
        <div>
            <div className="flex items-center gap-1">
                {svvv}
                <h2 className="text-[14px] font-semibold text-primary">Invoices</h2>
            </div>

            <div className="mt-3 flex flex-wrap gap-3 p-1 ">
                <div className="flex-shrink-0"> {sir} </div>
                <div>
                    <h2 className="text-[14px] font-bold">Bryxo Limited (Naeem Sajjad)</h2>

                    <div className="mt-2 flex items-center gap-2">
                        {mesag}
                        <h2 className="text-[14px]">mehmoodrajoka@bryxo.com</h2>
                    </div>

                    <div className="mt-2 flex items-center gap-2">
                        {phon}
                        <h2 className="text-[14px]">+44 121 7665477</h2>
                    </div>
                </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-3 text-primary">
                <h2>Edit</h2>
                <h2>Portal</h2>
                <h2>Activity</h2>
                <h2>About</h2>
            </div>

            <div className="relative">
                <div className="mt-4 flex flex-wrap justify-center gap-4">
                    {svg.map((btn, index) => (
                        <button key={index} className="" onClick={() => handleButtonClick(btn.component, btn.title)}>
                            {btn.icon}
                        </button>
                    ))}

                    {/* Gri Button to toggle dropdown */}
                    <div onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="cursor-pointer">
                        {gri}
                    </div>
                </div>

                {isDropdownOpen && (
                    <div ref={dropdownRef} className="dropdown-container absolute left-24 z-40 w-[272px] rounded-md bg-white p-2 shadow-lg">
                        {/* Search Input */}
                        <input
                            type="text"
                            placeholder="Search"
                            className="mb-2 w-full rounded-md border px-3 py-2 focus:outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />

                        {/* Options List */}
                        <div className="options-list max-h-64 overflow-y-auto">
                            {filteredOptions.map((option, index) => (
                                <div
                                    key={index}
                                    onClick={() => handleOptionClick(option.label)} // Handle option click
                                    className={`option-item flex cursor-pointer items-center justify-between rounded-md px-2 py-2.5 hover:bg-primary hover:text-white`}
                                >
                                    <div className="flex items-center gap-2">
                                        {/* Left Icon */}
                                        {option.iconLeft && <span>{option.iconLeft}</span>}
                                        {/* Label */}
                                        <span>{option.label}</span>
                                    </div>

                                    {/* Right Icon (if available) */}
                                    {option.iconRight && <span>{option.iconRight}</span>}
                                </div>
                            ))}
                        </div>

                        {/* Reorder Button */}
                        <div className="mt-3">
                            <button className="btn btn-primary bg-blue-500 w-full rounded-md py-2 text-white">Reorder activity buttons</button>
                        </div>
                    </div>
                )}

                {/* NEW: Second StretchablePopup */}
                <StretchablePopup modal={secondModalOpen} setModal={setSecondModalOpen} title={secondPopupTitle}>
                    {secondPopupContent || <p>No content available</p>}
                </StretchablePopup>
            </div>

            <StretchablePopup modal={modalOpen} setModal={setModalOpen} title={popupTitle}>
                {activeComponent || <p>No content available</p>}
            </StretchablePopup>

            <div className="mt-3 border-t"></div>

            {/* Dropdown */}

            <Invoicelistcomp />
        </div>
    );
}
