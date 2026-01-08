import Payment_options_banner from '@/books-utilities/components/global/paymentoptions_banner/Payment_options_banner';
import IconQRCode from '@/components/icon/IconQRCode';
import React from 'react';

const InvoiceQRcode = () => {
    return (
        <div className="flex items-center gap-4 cursor-pointer">
            <div>
                <div className="rounded-md bg-primary p-1 shadow-lg">
                    <IconQRCode className="h-[60px] w-[60px] " />
                </div>
            </div>
            <div>
                <p className="pb-1 text-primary">Pay Online</p>
                <p className="pb-1 dark:text-dark-light">Scan the QR code for more options</p>
              <img className='block dark:hidden' height={25} width={180} src='/books/images/bryxopay.webp'/>


 <img className='hidden dark:block' height={25} width={180} src='/books/images/bryxopaydark.webp'/>

            </div>
        </div>
    );
};

export default InvoiceQRcode;
