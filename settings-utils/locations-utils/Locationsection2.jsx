'use client';
import { add, plu } from '@/books-utilities/components/global/SVGS/AllSvgs';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function Locationsection2() {
    const {
        register,
        setValue,
        formState: { errors },
    } = useForm();
    const [contacts, setContacts] = useState([{ id: 1 }]); // Contact 1 is always present

    const addContact = () => {
        setContacts([...contacts, { id: contacts.length + 1 }]);
    };

    const removeContact = (id) => {
        if (id !== 1) {
            // Prevent Contact 1 from being deleted
            setContacts(contacts.filter((contact) => contact.id !== id));
        }
    };

    return (
        <div>
            {contacts.map((contact, index) => (
                <div key={contact.id} className="mb-6 rounded-lg border p-4 shadow-sm">
               <h2 className="text-[14px] font-bold">Contact {contact.id}</h2>

                    <div>
                        <label className="mt-3 inline-flex">
                            <input type="checkbox" className="form-checkbox outline-primary" />
                            <span className="text-[#888EA8]">Visible on Mobile</span>
                        </label>
                    </div>

                    <div className="grid md:grid-cols-2 gap-10">
                        <div className="mt-3 h-fit">
                            <GlobalTextInput
                                label={'First Name'}
                                name={`firstName_${contact.id}`}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'first name'}
                            />
                        </div>

                        <div className="mt-3 h-fit">
                            <GlobalTextInput
                                label={'Last Name'}
                                name={`lastName_${contact.id}`}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'Last name'}
                            />
                        </div>

                        <div className="h-fit">
                            <GlobalTextInput
                                label={'Email address'}
                                name={`email_${contact.id}`}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'email address'}
                            />
                        </div>

                        <div className="h-fit">
                            <GlobalTextInput
                                label={'Mobile number'}
                                name={`mobile_${contact.id}`}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'mobile #'}
                            />
                        </div>

                        <div className="h-fit">
                            <GlobalTextInput
                                label={'Contact Type'}
                                name={`contactType_${contact.id}`}
                                setValue={setValue}
                                label_style={' text-[14px] font-[400]'}
                                register={register}
                                validation={true}
                                errors={errors}
                                placeholder={'Contact Type'}
                            />
                        </div>

                        <div className="mt-1 h-fit">
                            <div>
                                <label htmlFor={`notes_${contact.id}`}>Notes</label>
                                <textarea id={`notes_${contact.id}`} rows={3} className="form-textarea" placeholder="Enter Address" required></textarea>
                            </div>
                        </div>
                    </div>


                    <div className="flex items-center ">
                       
                        {contact.id !== 1 && ( // Show delete button only for contacts after Contact 1
                            <button type="button" className="btn btn-outline-danger" onClick={() => removeContact(contact.id)}>
                                Delete
                            </button>
                        )}
                    </div>

                </div>
            ))}

            <button type="button" className="bg-blue-500 mt-4 flex gap-1 rounded border px-4 py-2 hover:border-primary hover:text-primary" onClick={addContact}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="true">
                    <path
                        d="M14.9998 10.8317H10.8332V14.9984C10.8332 15.2194 10.7454 15.4313 10.5891 15.5876C10.4328 15.7439 10.2209 15.8317 9.99984 15.8317C9.77882 15.8317 9.56686 15.7439 9.41058 15.5876C9.2543 15.4313 9.1665 15.2194 9.1665 14.9984V10.8317H4.99984C4.77882 10.8317 4.56686 10.7439 4.41058 10.5876C4.2543 10.4313 4.1665 10.2194 4.1665 9.99837C4.1665 9.77736 4.2543 9.5654 4.41058 9.40912C4.56686 9.25284 4.77882 9.16504 4.99984 9.16504H9.1665V4.99837C9.1665 4.77736 9.2543 4.5654 9.41058 4.40912C9.56686 4.25284 9.77882 4.16504 9.99984 4.16504C10.2209 4.16504 10.4328 4.25284 10.5891 4.40912C10.7454 4.5654 10.8332 4.77736 10.8332 4.99837V9.16504H14.9998C15.2209 9.16504 15.4328 9.25284 15.5891 9.40912C15.7454 9.5654 15.8332 9.77736 15.8332 9.99837C15.8332 10.2194 15.7454 10.4313 15.5891 10.5876C15.4328 10.7439 15.2209 10.8317 14.9998 10.8317Z"
                        fill="currentColor"
                    />
                </svg>{' '}
                New Contact
            </button>
        </div>
    );
}
