'use client';
import React from 'react';

const Mails = () => {
    const emails = [
        {
            to: 'muneeb@gmail.com',
            subject: 'Invoice Notification - Invoice - INV-000005 from Rajoka Limited - Sent Using Zoho Books',
            date: '09/04/2024 01:26 PM',
            amount: '722.68',
            status: 'Invoice',
        },
        {
            to: 'Zaain@live.com',
            subject: 'Payment Acknowledgment - Payment Received by Rajoka Limited - Sent Using Zoho Books',
            date: '09/04/2024 01:26 PM',
            status: 'Payment',
        },
        {
            to: 'sameer@live.com',
            subject: 'Payment Reminder - Payment of £10.00 is due for INV-000001',
            date: '09/04/2024 01:26 PM',
            status: 'Reminder',
        },
        {
            to: 'Zaain@live.com',
            subject: 'Payment Acknowledgment - Payment Received by Rajoka Limited - Sent Using Zoho Books',
            date: '09/04/2024 01:26 PM',
            status: 'Payment',
        },
        {
            to: 'Husnain@live.com',
            subject: 'Invites - Rajoka Limited has invited you to join their portal',
            date: '09/04/2024 01:26 PM',
            status: 'Invite',
        },
        {
            to: 'Zaain@live.com',
            subject: 'Payment Acknowledgment - Payment Received by Rajoka Limited - Sent Using Zoho Books',
            date: '09/04/2024 01:26 PM',
            status: 'Payment',
        },

        {
            to: 'sameer@live.com',
            subject: 'Payment Reminder - Payment of £10.00 is due for INV-000001',
            date: '09/04/2024 01:26 PM',
            status: 'Reminder',
        },
        {
            to: 'sameer@live.com',
            subject: 'Payment Reminder - Payment of £10.00 is due for INV-000001',
            date: '09/04/2024 01:26 PM',
            status: 'Reminder',
        },
        {
            to: 'sameer@live.com',
            subject: 'Payment Reminder - Payment of £10.00 is due for INV-000001',
            date: '09/04/2024 01:26 PM',
            status: 'Reminder',
        },
        {
            to: 'sameer@live.com',
            subject: 'Payment Reminder - Payment of £10.00 is due for INV-000001',
            date: '09/04/2024 01:26 PM',
            status: 'Reminder',
        },
        {
            to: 'sameer@live.com',
            subject: 'Payment Reminder - Payment of £10.00 is due for INV-000001',
            date: '09/04/2024 01:26 PM',
            status: 'Reminder',
        },
    ];

    emails.forEach((email) => {
        email.initial = email.to.charAt(0).toUpperCase();
    });

    return (
        <div>
            <div className="flex items-center justify-between rounded-t-2xl bg-[#F1F2F3] px-4 py-2">
                <span className="text-xs font-bold">System Mails</span>
                <span className="text-xs font-bold">Link Email account</span>
            </div>

            {emails.map((value, index) => (
                <div class=" flex items-center  border-b transition-all duration-300 cursor-pointer hover:bg-[#F1F2F3]  border-[#F1F2F3] bg-white p-4 shadow-sm" key={index}>
                    <div class=" mr-4  flex h-10  w-10 items-center justify-center rounded-full bg-[#EFF0F6] font-bold">{value.initial}</div>
                    <div class=" flex w-full flex-col gap-2 text-sm text-gray-600">
                        <span className='text-sm text-indigo-600'>To: {value.to}</span>
                        <div class="flex w-full  items-center justify-between">
                            <div class=" font-semibold text-xs text-gray-800">{value.subject}</div>
                            <div class=" text-xs text-gray-500">{value.date}</div>
                        </div>
                    </div>
                </div>
            ))}



            
        </div>
    );
};

export default Mails;
