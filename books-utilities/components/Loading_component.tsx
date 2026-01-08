
import React from 'react';
import Routing_loader from './global/Loder/Routing_loader';

const Loading_component = () => {
    return (
        <div className="screen_loader animate__animated fixed inset-0 z-[60] grid place-content-center bg-[#fafafa] dark:bg-[#060818]">
            <Routing_loader />
        </div>
    );
};

export default Loading_component;
