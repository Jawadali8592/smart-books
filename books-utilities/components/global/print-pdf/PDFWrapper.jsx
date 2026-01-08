'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import print_report_hook from '@/books-utilities/context/print_report_states';
import Link from 'next/link';
import SimpleModal from '../global_modals/SimpleModal';
import download_pdf_hook from '@/books-utilities/context/downloadPdfHook';

const PDFWrapper = ({ children, pdfName = 'document.pdf', printcall = undefined }) => {
    const wrapperRef = useRef(null);

    // Access the global state to trigger the PDF download
    const { current_print_report, set_current_print_report } = print_report_hook();
    const { download_pdf_state, set_download_pdf_state } = download_pdf_hook();
    const [bloburl, setBloburl] = useState('');
    const [modal, setModal] = useState(false);

    const generatePDF = async () => {
        if (wrapperRef.current) {
            const element = wrapperRef.current;

            try {
                // Use html2canvas to capture the component as an image
                const canvas = await html2canvas(element, {
                    scale: 2, // Higher scale = better quality
                    useCORS: true, // For external images
                });

                const imgData = canvas.toDataURL('image/png'); // Convert canvas to image data URL

                // Create a PDF using jsPDF
                const pdf = new jsPDF('p', 'mm', 'a4'); // Portrait, millimeters, A4 size

                const imgWidth = 210; // A4 width in mm
                const imgHeight = (canvas.height * imgWidth) / canvas.width; // Calculate height to maintain aspect ratio
                // const imgHeight = 250; // Calculate height to maintain aspect ratio
               

                // console.log(canvas.height);
                // console.log(canvas.width);
                // console.log(imgHeight);

                pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
                // Add watermark at the bottom
                const iconUrl = 'https://s3.uk.bryxo.io/smartbooks/poweredbysmartbooks.png';
                const iconWidth = 35; // Icon width in mm (adjust as needed)
                const iconHeight = 3; // Icon height in mm (adjust as needed)
                const xPosition = (imgWidth - iconWidth) / 2; // Center the icon horizontally
                const yPosition = imgHeight - iconHeight + (imgHeight / 100) * 40; // Position the icon 10mm from the bottom
                // Add icon image
                pdf.addImage(iconUrl, 'PNG', xPosition, yPosition, iconWidth, iconHeight);

                // Create a Blob from the PDF
                const pdfBlob = pdf.output('blob');

                // Generate a Blob URL
                const blobURL = URL.createObjectURL(pdfBlob);

                // Open the Blob URL in a new tab
                // window.open(blobURL, '_blank');
                setBloburl(blobURL);
                setModal(true);
            } catch (error) {
                console.error('Error generating PDF:', error);
            }
        }
    };

    const downloadPDF = async () => {
        if (wrapperRef.current) {
            const element = wrapperRef.current;

            try {
                // Use html2canvas to capture the component as an image
                const canvas = await html2canvas(element, {
                    scale: 2, // Higher scale = better quality
                    useCORS: true, // For external images
                });

                const imgData = canvas.toDataURL('image/png'); // Convert canvas to image data URL

                // Create a PDF using jsPDF
                const pdf = new jsPDF('p', 'mm', 'a4'); // Portrait, millimeters, A4 size

                const imgWidth = 210; // A4 width in mm
                const imgHeight = (canvas.height * imgWidth) / canvas.width; // Calculate height to maintain aspect ratio
                // console.log(canvas.height);
                // console.log(canvas.width);
                // console.log(imgHeight);
                 pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

                 // Add watermark at the bottom
                const iconUrl = 'https://s3.uk.bryxo.io/smartbooks/poweredbysmartbooks.png';
                const iconWidth = 35; // Icon width in mm (adjust as needed)
                const iconHeight = 3; // Icon height in mm (adjust as needed)
                const xPosition = (imgWidth - iconWidth) / 2; // Center the icon horizontally
                const yPosition = imgHeight - iconHeight + (imgHeight / 100) * 40; // Position the icon 10mm from the bottom
                // Add icon image
                pdf.addImage(iconUrl, 'PNG', xPosition, yPosition, iconWidth, iconHeight);

               
                pdf.save(pdfName);
            } catch (error) {
                console.error('Error generating PDF:', error);
            }
        }
    };
    let printing;
    useMemo(() => {
        if (printing === current_print_report) {
            return;
        }
        printing = current_print_report;
        generatePDF();
    }, [current_print_report]);

    let Downloading;
    useMemo(() => {
        if (Downloading === download_pdf_state) {
            return;
        }
        Downloading = download_pdf_state;
        downloadPDF();
    }, [download_pdf_state]);

    useEffect(() => {
        if (printcall) {
            generatePDF();
        }
    }, [printcall]);

    // console.log(children)

    return (
        <>
            <div ref={wrapperRef} style={{ position: 'relative' }}>
                {children}
            </div>
            {bloburl ? (
                <>
                    <SimpleModal modal={modal} setModal={setModal}>
                        <div className="h-full w-full">
                            <iframe width="100%" height="100%" src={`${bloburl}`}></iframe>
                        </div>
                    </SimpleModal>
                </>
            ) : null}
        </>
    );
};

export default PDFWrapper;
