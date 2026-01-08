'use client';
import React, { useState } from 'react';
import ReactQuill from 'react-quill';

export default function CommentsContent() {
    const [value1, setValue1] = useState('');
    return (
        <div>
            <div className="mb-5 rounded-md pb-4 md:border">
                <ReactQuill theme="snow" value={value1} onChange={setValue1} />
                <button type="button" className="btn btn-primary mt-4 md:mx-4">
                    Add Comment
                </button>
            </div>
            <div className="mt-5">
                <p className="border-b px-4 pb-2">All Comments</p>
                <p className="mt-6 text-center text-white-dark">No comments yet.</p>
            </div>
        </div>
    );
}
