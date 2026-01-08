'use client';
import IconSearch from '@/components/icon/icon-search';
import React, { useState } from 'react';

export default function Locationsection10() {
    const [isAddingNew, setIsAddingNew] = useState(false);
    const [documentName, setDocumentName] = useState('');
    const [allowStaffView, setAllowStaffView] = useState(false);
    const [requiresAcknowledgement, setRequiresAcknowledgement] = useState(false);
    const [requiresSignature, setRequiresSignature] = useState(false);
    const [needsRenewal, setNeedsRenewal] = useState(false);
    const [renewalPeriod, setRenewalPeriod] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [data, setData] = useState([]);

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        setSelectedFile(file);
    };

    const handleSave = () => {
        const newRow = {
            documentName,
            dateAdded: new Date().toLocaleString(),
            allowStaffView: allowStaffView ? 'Yes' : 'No',
            requiresAcknowledgement: requiresAcknowledgement ? 'Yes' : 'No',
            requiresSignature: requiresAcknowledgement && requiresSignature ? 'Yes' : 'No',
            needsRenewal: requiresAcknowledgement && needsRenewal ? 'Yes' : 'No',
            renewalPeriod: needsRenewal ? renewalPeriod : '',
        };
        setData([...data, newRow]);
        resetForm();
    };

    const resetForm = () => {
        setDocumentName('');
        setAllowStaffView(false);
        setRequiresAcknowledgement(false);
        setRequiresSignature(false);
        setNeedsRenewal(false);
        setRenewalPeriod('');
        setSelectedFile(null);
        setIsAddingNew(false);
    };

    return (
        <div>
            {!isAddingNew ? (
                <div>
                    <div className="flex gap-4">
                        <div className="relative w-full max-w-[330px]">
                            <input type="text" className="peer form-input ltr:pr-9 rtl:pl-9" placeholder="Search" />
                            <div className="absolute top-1/2 -translate-y-1/2 peer-focus:text-primary ltr:right-2 rtl:left-2">
                                <IconSearch />
                            </div>
                        </div>
                        <div className="btn btn-primary w-fit gap-2" onClick={() => setIsAddingNew(true)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" viewBox="0 0 21 20" fill="none">
                                <path
                                    d="M15.6563 10.8307H11.4897V14.9974C11.4897 15.2184 11.4019 15.4304 11.2456 15.5867C11.0893 15.7429 10.8773 15.8307 10.6563 15.8307C10.4353 15.8307 10.2234 15.7429 10.0671 15.5867C9.9108 15.4304 9.823 15.2184 9.823 14.9974V10.8307H5.65633C5.43532 10.8307 5.22336 10.7429 5.06708 10.5867C4.9108 10.4304 4.823 10.2184 4.823 9.9974C4.823 9.77638 4.9108 9.56442 5.06708 9.40814C5.22336 9.25186 5.43532 9.16406 5.65633 9.16406H9.823V4.9974C9.823 4.77638 9.9108 4.56442 10.0671 4.40814C10.2234 4.25186 10.4353 4.16406 10.6563 4.16406C10.8773 4.16406 11.0893 4.25186 11.2456 4.40814C11.4019 4.56442 11.4897 4.77638 11.4897 4.9974V9.16406H15.6563C15.8773 9.16406 16.0893 9.25186 16.2456 9.40814C16.4019 9.56442 16.4897 9.77638 16.4897 9.9974C16.4897 10.2184 16.4019 10.4304 16.2456 10.5867C16.0893 10.7429 15.8773 10.8307 15.6563 10.8307Z"
                                    fill="white"
                                />
                            </svg>
                            <h2>Add new</h2>
                        </div>
                    </div>
                    <div className="mt-4 flex gap-3">
                        <div className="btn w-fit shadow-none">Active</div>
                        <div className="btn w-fit text-[#C6CCD6] shadow-none">Inactive</div>
                    </div>
                    <div className="mt-4 overflow-x-auto">
                        <div className="min-w-[1440px]">
                            <div className="grid grid-cols-7 bg-[#E0E6ED] p-2 dark:bg-dark dark:text-white">
                                <div>Document Name</div>
                                <div>Date Added</div>
                                <div>Allow staff to view</div>
                                <div>Requires Acknowledgement</div>
                                <div>Requires Signature</div>
                                <div>Requires Renewal</div>
                                <div>Renewal Period</div>
                            </div>
                            {data.map((row, index) => (
                                <div key={index} className="mt-2 grid grid-cols-7 gap-2 p-2">
                                    <div>{row.documentName}</div>
                                    <div>{row.dateAdded}</div>
                                    <div>{row.allowStaffView}</div>
                                    <div>{row.requiresAcknowledgement}</div>
                                    <div>{row.requiresSignature}</div>
                                    <div>{row.needsRenewal}</div>
                                    <div>{row.renewalPeriod}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <div>
                    <div className="flex flex-col gap-4 rounded bg-white p-4 shadow dark:bg-dark">
                        <div className="flex items-center gap-6">
                            <div className="w-full max-w-[440px]">
                                <label className="mb-2 block font-semibold">Document Name</label>
                                <input type="text" value={documentName} onChange={(e) => setDocumentName(e.target.value)} placeholder="Document name..." className="form-input w-full max-w-[440px]" />
                            </div>
                            <div className="mt-7 flex items-center gap-2">
                                <label htmlFor="fileInput" className="btn btn-primary w-fit">
                                    Attach File
                                </label>
                                <input id="fileInput" type="file" onChange={handleFileChange} className="hidden" />
                                {selectedFile && (
                                    <p className="text-sm text-success">
                                        <span className="font-medium">{selectedFile.name}</span>
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="max-w-[440px]">
                            <div>
                                <label className="flex items-center justify-between">
                                    <span>Allow all staff to view document?</span>
                                    <input type="checkbox" className="form-checkbox" checked={allowStaffView} onChange={(e) => setAllowStaffView(e.target.checked)} />
                                </label>
                            </div>
                            <div className="mt-6">
                                <label className="flex items-center justify-between">
                                    <span>Requires acknowledgement before next shift?</span>
                                    <input type="checkbox" className="form-checkbox" checked={requiresAcknowledgement} onChange={(e) => setRequiresAcknowledgement(e.target.checked)} />
                                </label>
                            </div>
                            {requiresAcknowledgement && (
                                <div>
                                    <label className="mt-6 flex items-center justify-between">
                                        <span>Requires Signature?</span>
                                        <input type="checkbox" className="form-checkbox" checked={requiresSignature} onChange={(e) => setRequiresSignature(e.target.checked)} />
                                    </label>
                                    <label className="mt-6 flex items-center justify-between">
                                        <span>Needs to be Renewed?</span>
                                        <input type="checkbox" className="form-checkbox" checked={needsRenewal} onChange={(e) => setNeedsRenewal(e.target.checked)} />
                                    </label>
                                    {needsRenewal && (
                                        <div className="mt-4">
                                            <label className="block font-semibold">Renewal Period (Months)</label>
                                            <select value={renewalPeriod} onChange={(e) => setRenewalPeriod(e.target.value)} className="form-select w-full max-w-[440px]">
                                                <option value="">Select</option>
                                                {[...Array(12).keys()].map((num) => (
                                                    <option key={num + 1} value={num + 1}>
                                                        {num + 1}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="mt-4 flex gap-4">
                        <button onClick={resetForm} className="btn btn-outline-primary">
                            Cancel
                        </button>
                        <button onClick={handleSave} className="btn btn-primary">
                            Save
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
