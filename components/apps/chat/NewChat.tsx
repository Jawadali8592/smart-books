import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import IconCamera from '@/components/icon/icon-camera';
import IconDownload from '@/components/icon/icon-download';
import IconHorizontalDots from '@/components/icon/icon-horizontal-dots';
import IconMicrophoneOff from '@/components/icon/icon-microphone-off';
import IconMoodSmile from '@/components/icon/icon-mood-smile';
import IconSend from '@/components/icon/icon-send';
import { AiBlackSvg, AiWhiteSvg, NoteSvg, NoteSvgwhite, PlusIconSvg, PlusIconSvgWhite } from '@/components/GlobalSvg';
import Link from 'next/link';
import { ChatCancelSvg, ChatExpandSvg, ChatExpandSvgwhite } from './ChatSvg';

// Define the contact type
interface Contact {
    userId: number;
    name: string;
    path: string;
    profileurl: string;
    position: string;
    pernounse: string;
    active: boolean;
}

export default function NewChat() {
    const dropdownRef = useRef<HTMLDivElement>(null); // Create a ref for the dropdown container
    const [contactList, setContactList] = useState<Contact[]>([
        {
            userId: 1,
            name: 'Nia Hillyer',
            path: 'profile-16.jpeg',
            profileurl: '/',
            position: 'Product Designer',
            pernounse: 'He/Him',
            active: true,
        },
        {
            userId: 2,
            name: 'Sean Freeman',
            path: 'profile-1.jpeg',
            profileurl: '/',
            position: 'Product Designer',
            pernounse: 'He/Him',
            active: true,
        },
        {
            userId: 3,
            name: 'Alma Clarke',
            path: 'profile-2.jpeg',
            profileurl: '/',
            position: 'Product Designer',
            pernounse: 'He/Him',
            active: true,
        },
        {
            userId: 4,
            name: 'Alan Green - Belfast',
            path: 'profile-3.jpeg',
            profileurl: '/',
            position: 'Product Designer',
            pernounse: 'He/Him',
            active: true,
        },
        {
            userId: 5,
            name: 'Shaun Park',
            path: 'profile-4.jpeg',
            profileurl: '/',
            position: 'Product Designer',
            pernounse: 'He/Him',
            active: true,
        },
        {
            userId: 6,
            name: 'Roxanne',
            path: 'profile-5.jpeg',
            profileurl: '/',
            position: 'Product Designer',
            pernounse: 'He/Him',
            active: true,
        },
    ]);

    const [selectedContacts, setSelectedContacts] = useState<Contact[]>([]);
    const [openChat, setOpenChat] = useState<boolean>(false);

    // Handle click to move contact to selected contacts and remove from original list
    const handleSelectContact = (contact: Contact) => {
        setSelectedContacts((prevSelected) => [...prevSelected, contact]);
        setContactList((prevList) => prevList.filter((item) => item.userId !== contact.userId));
    };

    const handleRemoveContact = (contact: Contact) => {
        setSelectedContacts((prevSelected) => prevSelected.filter((item) => item.userId !== contact.userId));
        setContactList((prevList) => [...prevList, contact]);
    };

    // Outside click handler
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpenChat(false); // Close the dropdown if clicked outside
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        e.preventDefault();
        const startY = e.clientY;
        const startHeight = textareaRef.current ? textareaRef.current.offsetHeight : 0;

        const onMouseMove = (e: MouseEvent) => {
            let newHeight = startHeight - (e.clientY - startY);
            // Ensure the height doesn't exceed 300px
            if (newHeight > 300) {
                newHeight = 300;
            }

            if (textareaRef.current) {
                textareaRef.current.style.height = `${newHeight}px`;
            }
        };

        const onMouseUp = () => {
            window.removeEventListener('mousemove', onMouseMove as any);
            window.removeEventListener('mouseup', onMouseUp);
        };

        window.addEventListener('mousemove', onMouseMove as any);
        window.addEventListener('mouseup', onMouseUp);
    };

    return (
        <div className="h-full">
            <div className="flex h-full  min-h-[500px] flex-col justify-between">
                <div>
                    <div className="flex items-center justify-between p-4">
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <h2 className="text-[20px] font-bold md:text-[24px]">New Conversation</h2>
                        </div>
                    </div>
                    <div className="h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>
                    <div className="relative" ref={dropdownRef} onClick={() => setOpenChat(!openChat)}>
                        <div className="flex w-full  items-baseline gap-2 p-3 text-[14px] md:text-[18px]">
                            <label htmlFor="to">To</label>
                            <div className="flex w-full  flex-wrap items-baseline gap-2 p-3 text-[14px] md:text-[18px] ">
                                {selectedContacts.map((contact) => (
                                    <div className="flex  items-center gap-2.5 rounded bg-[#E0E6ED] px-2.5 py-1" key={contact.userId}>
                                        <Image src={`/books/assets/images/${contact.path}`} width={24} height={24} alt="profile" className="rounded-md" />
                                        <p className="whitespace-nowrap text-[14px] text-[#174060] md:text-[18px]">{contact.name}</p>
                                        <button type="button" onClick={() => handleRemoveContact(contact)}>
                                            {ChatCancelSvg}
                                        </button>
                                    </div>
                                ))}
                                <input
                                    type="text"
                                    id="to"
                                    placeholder={selectedContacts.length ? '' : '@somebody, email, or +[country code] mobile (text/WhatsApp)'}
                                    className={selectedContacts.length ? 'w-auto bg-transparent focus:outline-none' : 'w-full bg-transparent focus:outline-none'}
                                />
                            </div>
                        </div>
                        <div className="h-px w-full border-b border-white-light dark:border-[#1b2e4b]"></div>
                        <div className={`absolute bg-white dark:bg-black ${openChat ? 'max-h-[250px] w-full overflow-auto' : 'max-h-0 w-full overflow-hidden  shadow-customchat'}`}>
                            <ul className="grid gap-2 p-5">
                                {contactList.map((contact) => (
                                    <li
                                        key={contact.userId}
                                        className="flex cursor-pointer items-center gap-2 hover:bg-primary-light hover:dark:bg-[#1b2e4b]"
                                        onClick={() => handleSelectContact(contact)}
                                    >
                                        <Image src={`/books/assets/images/${contact.path}`} width={24} height={24} alt="profile" className="rounded-md" />
                                        <div className="flex items-center gap-1">
                                            <p>{contact.name}</p>
                                            <span className="rounded-full bg-success p-1"></span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="w-full p-4">
                    <div className="p-4">
                        {selectedContacts.length > 0 && (
                            <>
                                {selectedContacts.length === 1 ? (
                                    <>
                                        {selectedContacts.map((contact) => (
                                            <div key={contact.userId} className="flex items-center gap-3">
                                                <Image
                                                    src={`/books/assets/images/${contact.path}`}
                                                    width={102}
                                                    height={102}
                                                    className="aspect-square max-h-[102px] rounded object-contain"
                                                    alt="Profile Pic"
                                                />
                                                <div className="flex h-full flex-col justify-center">
                                                    <p className="text-[18px] font-black md:text-[22px]">{contact.name}</p>
                                                    <p className="mt-4 text-[14px] md:text-[18px]">{contact.position}</p>
                                                    <p className="mt-1 text-[10px] md:text-[12px]">{contact.pernounse}</p>
                                                </div>
                                            </div>
                                        ))}
                                        <p className="mt-4 text-[12px] md:text-[15px]">
                                            This conversation is just between @{selectedContacts[0].name} and you. Check out their profile to learn more about them.
                                        </p>
                                        <Link
                                            href={selectedContacts[0].profileurl ? selectedContacts[0].profileurl : '#'}
                                            type="button"
                                            className="mt-4 rounded-[10px] border px-[15px] py-[8px] text-[12px] md:text-[15px]"
                                        >
                                            View Profile
                                        </Link>
                                    </>
                                ) : (
                                    <div className="flex flex-col gap-3">
                                        <div className="flex flex-wrap gap-3">
                                            {selectedContacts.map((contact) => (
                                                <div key={contact.userId} className="flex items-center gap-3">
                                                    <Image
                                                        src={`/books/assets/images/${contact.path}`}
                                                        width={102}
                                                        height={102}
                                                        className="aspect-square max-h-[102px] rounded object-contain"
                                                        alt="Profile Pic"
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                        <span className=" text-[12px] md:text-[15px]">
                                            This is the very beginning of your direct message history with{' '}
                                            <span>
                                                {selectedContacts.map((contact) => (
                                                    <> @{contact.name},</>
                                                ))}
                                            </span>
                                        </span>
                                        <p className="text-[12px] md:text-[15px]">You’ll be notified for every new message in this conversation. Change this setting.</p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                    <div className="w-full items-end space-x-3 sm:flex rtl:space-x-reverse">
                        <div className="relative -mb-1.5 flex-1">
                            <div className="relative">
                                <textarea
                                    ref={textareaRef}
                                    rows={1}
                                    className="form-input resize-none rounded-[25px] border-0 bg-[#f4f4f4] px-12 py-2 focus:outline-none"
                                    placeholder="Type a message"
                                ></textarea>
                                <div className="absolute left-1/2 top-[-8px] -translate-x-1/2 transform cursor-ns-resize " onMouseDown={handleMouseDown}>
                                    <div className="dark:hidden">{ChatExpandSvg}</div>
                                    <div className="hidden dark:block">{ChatExpandSvgwhite}</div>
                                </div>
                            </div>

                            <button type="button" className="absolute  top-2 hover:text-primary ltr:left-4 rtl:right-4">
                                <IconMoodSmile />
                            </button>
                            <button type="button" className="absolute  bottom-[14px] hover:text-primary ltr:right-4 rtl:left-4">
                                <IconSend />
                            </button>
                        </div>
                        <div className="hidden items-center space-x-3 py-3 sm:block sm:py-0 rtl:space-x-reverse">
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <div className="dark:hidden">{AiBlackSvg}</div>
                                <div className="hidden dark:block">{AiWhiteSvg}</div>
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <div className="dark:hidden">{PlusIconSvg}</div>
                                <div className="hidden dark:block">{PlusIconSvgWhite}</div>
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <div className="dark:hidden">{NoteSvg}</div>
                                <div className="hidden dark:block">{NoteSvgwhite}</div>
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <IconMicrophoneOff />
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <IconDownload />
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <IconCamera />
                            </button>
                            <button type="button" className="rounded-md bg-[#f4f4f4] p-2 hover:bg-primary-light hover:text-primary dark:bg-[#1b2e4b]">
                                <IconHorizontalDots className="opacity-70" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
