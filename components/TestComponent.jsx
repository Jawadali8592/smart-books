'use client';
import React, { useState } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const TestComponent = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const handleBeforeUnload = (event) => {
            event.preventDefault();
            event.returnValue = '';
        };

        window.addEventListener('beforeunload', handleBeforeUnload);
        setLoading(true);
        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
        };
    }, [router]);

    return <div>Back navigation is disabled"! {loading ? 'done' : 'wait'}</div>;
};

export default TestComponent;
