import React from 'react';
import { useForm } from 'react-hook-form';
import PencileSvg from '../svg/PencileSvg';
import EmojisSvg from '../svg/EmojisSvg';
import PinSvg from '../svg/PinSvg';
import ExpandSvg from '../svg/ExpandSvg';



export default function TypMessage({ to, items, setItems }) {
    // React Hook Form setup
    const { register, handleSubmit, reset } = useForm();

    // onSubmit handler
    const onSubmit = (data) => {
        // Store date and time separately
        const now = new Date();
        const newItem = {
            text: data.textInput,
            isMsg: !!to, // true if "to" is set, false otherwise
            isLog: !to, // alternative or use your existing logic
            date: now.toISOString(), // store the full timestamp for reference
            // Store a simpler time string (e.g. "3:14 PM")
            time: now.toLocaleTimeString([], { hour: 'numeric', minute: 'numeric' }),
        };

        // Append the new entry to our items array
        setItems((prevItems) => [...prevItems, newItem]);

        // Reset the form (clear the input)
        reset();
    };

    return (
        <div className="p-2">
            {/* Only show the "To" section if `to` is true */}
            {to && (
                <div className="flex items-center gap-2 text-[12px] text-white-dark">
                    <span>To</span>
                    <input type="checkbox" />
                    <span>Mehmood Rajoka (mehmoodrajoka@bryxo.com)</span>
                </div>
            )}

            {/* Form to create new Log/Message */}
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mt-4 rounded-md border border-white-dark p-1.5 text-white-dark md:p-3">
                    <div className="flex items-center justify-between gap-2 border-b pb-2">
                        <PencileSvg />
                        <input type="text" className="w-full bg-transparent outline-none" {...register('textInput', { required: true })} />
                        <div className="flex items-center gap-2">
                            <EmojisSvg />
                            <PinSvg />
                        </div>
                    </div>
                    <div className="flex items-end justify-end px-1 pt-2">
                        <ExpandSvg />
                    </div>
                </div>
                <button className="btn btn-primary mt-4" type="submit">
                    Log
                </button>
            </form>

           
           
        </div>
    );
}
