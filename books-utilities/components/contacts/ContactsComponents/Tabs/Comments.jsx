'use client';
import React from 'react';
import { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const Comments = () => {
    const [value, setValue] = useState('');

    const handleSubmit = () => {
        console.log(value);
    };
    return (
        <div>
            <ReactQuill theme="snow" value={value} placeholder="Leave a comment...." onChange={setValue} />
            <div className="px-4 py-2 border rounded-b-lg">
                <button onClick={handleSubmit} className="px-3 py-1 text-xs border rounded-lg border-slate-300">
                    Add Comment
                </button>
            </div>

            <div className="flex items-center justify-center px-2 py-4 mt-5 border-t border-slate-200">
                <span className='text-slate-400'>No comments yet.</span>
            </div>
        </div>
    );
};

export default Comments;
