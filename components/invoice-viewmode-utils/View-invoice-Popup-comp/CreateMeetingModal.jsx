import { nmesv, sevsm } from '@/books-utilities/components/global/SVGS/AllSvgs';
import Dropdown from '@/components/dropdown';
import Global_date_input from '@/components/global/Global_date_input';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import React, { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import ReactQuill from 'react-quill';
import { useSelector } from 'react-redux';
import PerfectScrollbar from 'react-perfect-scrollbar';
export default function CreateMeetingModal() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();
    const [isOpen, setIsOpen] = useState(false);
    const [selectedContacts, setSelectedContacts] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOption, setSelectedOption] = useState('To-do');
    const dropdownRef = useRef(null);
    const [selectedOption2, setSelectedOption2] = useState('In 2 business days (Wednesday)');
    const [selectedOption3, setSelectedOption3] = useState('Busy');
    const [selectedOption4, setSelectedOption4] = useState('Inbound');
   
    const contacts = [
        { id: 1, name: 'Mehmood Rajoka', email: 'mehmoodrajoka@bryxo.com' },
 
    ];



    const isRtl = useSelector((state) => state.themeConfig.rtlClass) === 'rtl';
    const filteredContacts = contacts.filter((contact) => contact.name.toLowerCase().includes(searchTerm.toLowerCase()) || contact.email.toLowerCase().includes(searchTerm.toLowerCase()));

    const handleSelect = (contact) => {
        if (selectedContacts.some((c) => c.id === contact.id)) {
            setSelectedContacts((prev) => prev.filter((c) => c.id !== contact.id));
        } else {
            setSelectedContacts((prev) => [...prev, contact]);
        }
    };

    const toggleDropdown = () => {
        setIsOpen((prev) => !prev);
    };

    const closeDropdown = () => {
        setIsOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                closeDropdown();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const [values, setValues] = useState('jawad ali');
    const times = [
        '01:00',
        '01:15',
        '01:30',
        '01:45',
        '02:00',
        '02:15',
        '02:30',
        '02:45',
        '03:00',
        '03:15',
        '03:30',
        '03:45',
        '04:00',
        '04:15',
        '04:30',
        '04:45',
        '05:00',
        '05:15',
        '05:30',
        '05:45',
        '06:00',
        '06:15',
        '06:30',
        '06:45',
        '07:00',
        '07:15',
        '07:30',
        '07:45',
        '08:00',
        '08:15',
        '08:30',
        '08:45',
        '09:00',
        '09:15',
        '09:30',
        '09:45',
        '10:00',
        '10:15',
        '10:30',
        '10:45',
        '11:00',
        '11:15',
        '11:30',
        '11:45',
        '12:00',
        '12:15',
        '12:30',
        '12:45',
    ];

    return (
        <div>
            <div className="mt-2 grid w-full max-w-[500px] grid-cols-2 items-center gap-4 md:grid-cols-3">
                <div className="relative" ref={dropdownRef}>
                    {/* Selected Value */}
                    <label className="-mt-2 text-[14px]">Attendees</label>
                    <div className="mt-4 flex cursor-pointer  items-center gap-2" onClick={toggleDropdown}>
                        <span className="text-[14px] font-bold text-primary">{selectedContacts.length > 0 ? selectedContacts.map((c) => c.name).join(', ') : 'Select Contact'}</span>
                        <span className="text-gray-400">{nmesv}</span>
                    </div>

                    {/* Dropdown Content */}
                    {isOpen && (
                        <div className="absolute z-10 mt-2 max-h-60 w-64 overflow-y-auto rounded-md border border-gray-300 bg-white shadow-lg">
                            {/* Search Bar */}
                            <input
                                type="text"
                                placeholder="Search Contacts"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full border-b border-gray-300 px-3 py-2 text-sm focus:outline-none"
                            />

                            {/* Contact List */}
                            {filteredContacts.map((contact) => (
                                <div key={contact.id} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100">
                                    <input type="checkbox" checked={selectedContacts.some((c) => c.id === contact.id)} onChange={() => handleSelect(contact)} className="text-blue-500 form-checkbox" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-800">{contact.name}</p>
                                        <p className="text-xs text-gray-500">{contact.email}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="dropdown">
                <label className="-mt-1 text-[14px]">Wrong number</label>

                    <Dropdown
                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                        btnClassName="dropdown-toggle text-[14px] mt-4 font-semibold text-primary gap-2 items-center"
                        button={
                            <>
                                {selectedOption3} {/* Display the selected option */}
                                {sevsm}
                            </>
                        }
                    >
                        <ul className="z-50 !min-w-[170px] text-[12px] ">
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption3('Busy')} // Update selectedOption
                                >
                                 Busy
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption3('Connected')} // Update selectedOption
                                >
                                   Connected
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption3('Left live message')} // Update selectedOption
                                >
                                   Left live message
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption3('Left voicemail')} // Update selectedOption
                                >
                                  Left voicemail
                                </button>
                            </li>

                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption3('No answer')} // Update selectedOption
                                >
                                 No answer
                                </button>
                            </li>

                            
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption3('Wrong number')} // Update selectedOption
                                >
                                Wrong number
                                </button>
                            </li>
                        </ul>
                    </Dropdown>
                </div>
                <div className=" h-fit">
                    <Global_date_input errors={errors} label={`Date`} label_style={'text-[14px] font-[600]'} name={'Credit date'} register={register} validation={true} type={'date'} />
                </div>
           
            </div>

            <div className="mt-5 grid max-w-[350px] grid-cols-2 gap-6">

            <div>
                    <GlobalDropdown
                        label={'Time'}
                        label_style={' text-[14px] font-[600]'}
                        name={'Time'}
                        register={register}
                        errors={errors}
                        validation={false}
                        placeholder={'Time'}
                        setValue={setValue}
                        options={times}
                        defaultValue={times[0]}
                        searching={true}
                    />
                </div>


            <div className="dropdown">
                <label className="-mt-1 text-[14px]">Duration</label>

                    <Dropdown
                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                        btnClassName="dropdown-toggle text-[14px] mt-4 font-semibold text-primary gap-2 items-center"
                        button={
                            <>
                                {selectedOption4} {/* Display the selected option */}
                                {sevsm}
                            </>
                        }
                    >
                        <ul className="z-50 !min-w-[170px] text-[12px] ">
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption4('15 Minutes')} // Update selectedOption
                                >
                    15 Minutes
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption4('  30 Minutes')} // Update selectedOption
                                >
                              30 Minutes
                                </button>
                            </li>

                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption4('45 Minutes')} // Update selectedOption
                                >
                       45 Minutes
                                </button>
                            </li>


                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption4('1 Hour')} // Update selectedOption
                                >
                       1 Hour
                                </button>
                            </li>

                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption4('1 Hour 15 Minutes')} // Update selectedOption
                                >
                     1 Hour 15 Minutes
                                </button>
                            </li>
                            
                           
                        </ul>
                    </Dropdown>
                </div>

        




                
            </div>

            <div className="mt-2 w-full border-b" />

            <div className="mt-6">
                <ReactQuill theme="snow" value={values} onChange={setValues} />
            </div>
            <div className="mt-4 flex gap-2">
                <input type="checkbox" className="form-checkbox outline-primary " defaultChecked />
                <h2 className="text-[14px] font-semibold text-[#888EA8]">Create a</h2>

                <div className="dropdown">
                    <Dropdown
                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                        btnClassName="dropdown-toggle text-[14px] font-semibold text-primary gap-2 items-center"
                        button={
                            <>
                                {selectedOption} {/* Display the selected option */}
                                {sevsm}
                            </>
                        }
                    >
                        <ul className="z-50 !min-w-[170px] ">
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption('Call')} // Update selectedOption
                                >
                                    Call
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption('Email')} // Update selectedOption
                                >
                                    Email
                                </button>
                            </li>
                            <li>
                                <button
                                    type="button"
                                    className="text-black hover:text-primary"
                                    onClick={() => setSelectedOption('To-do')} // Update selectedOption
                                >
                                    To-do
                                </button>
                            </li>
                        </ul>
                    </Dropdown>
                </div>

                <h2 className="text-[14px] font-semibold text-[#888EA8]">task to follow up</h2>

                <div className="dropdown">
                    <Dropdown
                        placement={`${isRtl ? 'bottom-start' : 'bottom-end'}`}
                        btnClassName="dropdown-toggle text-[14px] font-semibold text-primary gap-2 items-center"
                        button={
                            <>
                                {selectedOption2} {/* Display the selected option */}
                                {sevsm}
                            </>
                        }
                    >
                        <ul className="z-50 !min-w-[250px] ">
                            <PerfectScrollbar
                                className="perfect-scrollbar relative h-[200px] overflow-hidden"
                                options={{
                                    suppressScrollX: true, // Disable horizontal scrolling
                                }}
                            >
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('Call')} // Update selectedOption
                                    >
                                        Today
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('Tomorrow')} // Update selectedOption
                                    >
                                        Tomorrow
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('In 2 business days (Wednesday)')} // Update selectedOption
                                    >
                                        In 2 business days (Wednesday)
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('In 3 business days (Thursday)')} // Update selectedOption
                                    >
                                        In 3 business days (Thursday)
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('In 1 Week (January 27)')} // Update selectedOption
                                    >
                                        In 1 Week (January 27)
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('In 2 Week (February3)')} // Update selectedOption
                                    >
                                        In 2 Week (February3)
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('In 1 month (February20)')} // Update selectedOption
                                    >
                                        In 1 month (February20)
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('In 3 month (April 21)')} // Update selectedOption
                                    >
                                        In 3 month (April 21)
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('In 6 months (July 21)')} // Update selectedOption
                                    >
                                        In 6 months (July 21)
                                    </button>
                                </li>
                                <li>
                                    <button
                                        type="button"
                                        className="text-[12px] text-black hover:text-primary"
                                        onClick={() => setSelectedOption2('Custom Date')} // Update selectedOption
                                    >
                                        Custom Date
                                    </button>
                                </li>
                            </PerfectScrollbar>
                        </ul>
                    </Dropdown>
                </div>
            </div>
            <div className="btn btn-primary mt-4 w-fit">Log Meeting</div>
        </div>
    );
}
