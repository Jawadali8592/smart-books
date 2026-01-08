'use client';
import PanelCodeHighlight from '@/components/panel-code-highlight';
import React from 'react';
import Swal from 'sweetalert2';

const ComponentsSweetAlertsDynamic = () => {
    const showAlert = async () => {
        const ipAPI = 'https://api.ipify.org?format=json';
        Swal.fire({
            title: 'Your public IP',
            confirmButtonText: 'Show my public IP',
            text: 'Your public IP will be received via AJAX request',
            showLoaderOnConfirm: true,
            customClass: {
                popup: 'sweet-alerts', // You can also define other classes for different parts like title, content, etc.
            },
            preConfirm: async () => {
                try {
                    const response = await fetch(ipAPI);
                    const data = await response.json();
                    Swal.fire({
                        title: data.ip,
                        customClass: {
                            popup: 'sweet-alerts', // You can also define other classes for different parts like title, content, etc.
                        },
                    });
                } catch {
                    Swal.fire({
                        icon: 'error',
                        title: 'Unable to get your public IP',
                        customClass: {
                            popup: 'sweet-alerts', // You can also define other classes for different parts like title, content, etc.
                        },
                    });
                }
            },
        });
    };

    return (
        <PanelCodeHighlight
            title="Dynamic queue"
            codeHighlight={`import Swal from 'sweetalert2';

const showAlert = async () => {
    const ipAPI = 'https://api.ipify.org?format=json';
    Swal.fire({
        title: 'Your public IP',
        confirmButtonText: 'Show my public IP',
        text: 'Your public IP will be received via AJAX request',
        showLoaderOnConfirm: true,
       customClass: {
                popup: 'sweet-alerts',  // You can also define other classes for different parts like title, content, etc.
            },
        preConfirm: async () => {
            try {
                const response = await fetch(ipAPI);
                const data = await response.json();
                Swal.fire({
                    title: data.ip,
                   customClass: {
                popup: 'sweet-alerts',  // You can also define other classes for different parts like title, content, etc.
            },
                });
            } catch {
                Swal.fire({
                    icon: 'error',
                    title: 'Unable to get your public IP',
                   customClass: {
                popup: 'sweet-alerts',  // You can also define other classes for different parts like title, content, etc.
            },
                });
            }
        },
    });
}

<div className="mb-5">
    <div className="flex items-center justify-center">
        <button type="button" className="btn btn-success" onClick={() => showAlert()}>
            Dynamic queue
        </button>
    </div>
</div>`}
        >
            <div className="mb-5">
                <div className="flex items-center justify-center">
                    <button type="button" className="btn btn-success" onClick={() => showAlert()}>
                        Dynamic queue
                    </button>
                </div>
            </div>
        </PanelCodeHighlight>
    );
};

export default ComponentsSweetAlertsDynamic;
