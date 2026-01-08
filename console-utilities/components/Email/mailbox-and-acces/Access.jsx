import IconSearch from '@/components/icon/icon-search';

import React, { useState } from 'react';
import UserSvg from '../mailsvgs/UserSvg';
import IconX from '@/components/icon/icon-x';

export default function Access() {
    // Initialize state: true means "Available to everyone" is selected
    const [isEveryone, setIsEveryone] = useState(true);
    const [tab, setTab] = useState(1);
    const [selectedUsers, setSelectedUsers] = useState([]);

    const users = [
        {
            name: 'Mehmood Rajoka',
            email: 'mehmoodrajoka@bryxo.com',
        },
        {
            name: 'Mian Husnain',
            email: 'husnain@bryxo.com',
        },
        {
            name: 'Saanwal Ansari',
            email: 'sanwal@bryxo.com',
        },
        {
            name: 'Ameeq Ahmad',
            email: 'ameeq@bryxo.com',
        },
    ];

    // Handler to toggle user selection
    const handleUserToggle = (user) => {
        setSelectedUsers((prevSelected) => {
            // Check if the user is already selected
            const isAlreadySelected = prevSelected.some((selectedUser) => selectedUser.email === user.email);

            if (isAlreadySelected) {
                // Remove the user from the selected list
                return prevSelected.filter((selectedUser) => selectedUser.email !== user.email);
            } else {
                // Add the user to the selected list
                return [...prevSelected, user];
            }
        });
    };

    return (
        <div>
            <h4 className="text-lg font-bold text-h_dark dark:text-white-light md:text-xl">Access</h4>
            <p className="mt-2 text-white-dark">Manage who has access to this inbox.</p>
            <div className="mt-5 grid grid-cols-1 gap-2">
                <div>
                    <label className="inline-flex cursor-pointer items-center">
                        <input
                            type="radio"
                            className="form-radio h-4 w-4"
                            name="access"
                            value="everyone"
                            checked={isEveryone}
                            onChange={() => {
                                setIsEveryone(true);
                                setSelectedUsers([]); // Clear selected users when "Everyone" is selected
                            }}
                        />
                        <span className="ml-2">Available to everyone</span>
                    </label>
                </div>
                <div>
                    <label className="inline-flex cursor-pointer items-center">
                        <input
                            type="radio"
                            className="form-radio h-4 w-4"
                            name="access"
                            value="specific"
                            checked={!isEveryone}
                            onChange={() => {
                                setIsEveryone(false);
                            }}
                        />
                        <span className="ml-2">Select users and terms who can edit</span>
                    </label>
                </div>
            </div>

            <div className="mt-4">
                {!isEveryone && (
                    <div>
                        <div className="lg:pl-8">
                            {selectedUsers.length > 0 && (
                                <div className="mt-4 grid grid-cols-1 gap-2 ">
                                    <p className="font-semibold">Who has access:</p>
                                    {selectedUsers.map((user) => (
                                        <div key={user.email} className="mx-auto flex max-w-[370px] items-center justify-between gap-4 rounded-md border bg-white p-2 dark:bg-dark lg:mx-0">
                                            <div className="flex items-center gap-3">
                                                <div className="rounded-full bg-primary bg-opacity-[0.07] p-2 dark:bg-black">
                                                    <UserSvg className="h-8 w-8" />
                                                </div>
                                                <div className="font-medium">
                                                    <p>{user.name}</p>
                                                    <p className="text-white-dark">{user.email}</p>
                                                </div>
                                            </div>
                                            <button type="button" onClick={() => handleUserToggle(user)}>
                                                <IconX className="text-danger" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="relative my-4 max-w-[300px] px-2 lg:px-0">
                                <input
                                    type="text"
                                    className="peer form-input bg-gray-100 placeholder:tracking-widest sm:bg-transparent rtl:pl-9 rtl:pr-9 rtl:sm:pl-4"
                                    placeholder="search"
                                    // Implement search functionality as needed
                                />
                                <button type="button" className="absolute inset-0 left-auto h-9 w-9 appearance-none peer-focus:text-primary">
                                    <IconSearch className="mx-auto" />
                                </button>
                            </div>
                        </div>
                        <div className="mb-4 flex items-center border-b border-b-slate-300 dark:bg-black">
                            <span
                                onClick={() => {
                                    setTab(1);
                                }}
                                className={`block w-fit cursor-pointer border-b px-6 py-3 font-medium ${tab === 1 ? 'border-primary text-primary' : 'hover:border-primary hover:text-primary'}`}
                            >
                                Terms
                            </span>
                            <span
                                onClick={() => {
                                    setTab(2);
                                }}
                                className={`block w-fit cursor-pointer border-b px-6 py-3 font-medium ${tab === 2 ? 'border-primary text-primary' : 'hover:border-primary hover:text-primary'}`}
                            >
                                Users
                            </span>
                        </div>
                        {tab === 2 && (
                            <div className="mt-4 grid grid-cols-1 gap-2 lg:pl-8">
                                {users.map((user) => (
                                    <div key={user.email}>
                                        <label className="inline-flex cursor-pointer items-center">
                                            <input
                                                type="checkbox"
                                                className="form-checkbox rounded-md outline-primary"
                                                checked={selectedUsers.some((selected) => selected.email === user.email)}
                                                onChange={() => handleUserToggle(user)}
                                            />
                                            <div className="flex items-center gap-3 pl-1">
                                                <UserSvg />
                                                <p>
                                                    {user.name} <span className="text-white-dark">({user.email})</span>
                                                </p>
                                            </div>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
