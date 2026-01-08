import React, { useState } from 'react';
import ReactQuill from 'react-quill';

export default function CreateNoteModal() {
    const [values, setValues] = useState('jawad ali');
    return (
        <div>
            <h2 className="text-[14px]">For</h2>

            <h3 className="mt-2 text-[14px] font-bold text-primary">Mehmoodrajoka@live.com</h3>

            <div className="mt-2 w-full border-b" />
            <div className="mt-6">
                <ReactQuill theme="snow" value={values} onChange={setValues} />
            </div>
            <div className="btn btn-primary mt-3 w-fit">Create Note</div>
        </div>
    );
}
