'use client';
import React from 'react';

export default function GlobalTab({ setTab, tab, data }) {
    return (
        <div>
            <div className="my-4 flex w-full items-center gap-4 overflow-x-auto p-2">
                {data.map((item, i) => (
                    <button
                        type="button"
                        onClick={() => {
                            setTab(item.name);
                        }}
                        className={`relative flex items-center justify-center rounded-md px-5 py-2 text-sm font-semibold ${
                            tab === item.name ? 'bg-primary bg-opacity-10 text-primary' : 'hover:bg-primary hover:bg-opacity-10 hover:text-primary'
                        }`}
                        key={i}
                        disabled={item?.isdisable ? true : false}
                    >
                        <p>{item.name}</p>
                        {item?.content && <span className="absolute right-0 top-0 h-fit rounded bg-primary px-1.5 py-0 text-[9px] text-white">{item?.content.length}</span>}
                    </button>
                ))}
            </div>
        </div>
    );
}
