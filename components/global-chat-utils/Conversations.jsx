import React from 'react';
import { closesvg } from './Chatsvgs';

export default function Conversations({ setIsOpen }) {
    return (
        <div className="relative p-3">
            <h2 className="text-center text-[14px] font-bold text-[#174060]">Conversations</h2>
            <button className="absolute right-0 top-2" onClick={() => setIsOpen(false)}>
                {closesvg}
            </button>
        </div>
    );
}
