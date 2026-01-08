'use client';
import React, { useState } from 'react';
import CreateClientForm from './CreateClientForm';

export default function CreateClient({ children, org_id }) {
    const [IsOpen, setIsOpen] = useState(false);
    return (
        <>
            {!IsOpen && (
                <div
                    className="cursor-pointer"
                    onClick={() => {
                        setIsOpen(true);
                    }}
                >
                    {children}
                </div>
            )}
            {IsOpen && (
                <div className="fixed inset-0 z-[999999] flex items-center justify-end bg-black bg-opacity-50 text-black" onClick={onclose}>
                    <CreateClientForm setIsOpen={setIsOpen} org_id={'68e9f206-fc59-4cd7-8707-52392b0e823a'} />
                </div>
            )}
        </>
    );
}
