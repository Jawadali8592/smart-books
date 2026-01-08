'use client';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import PopUp from '@/components/PopUp';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

export default function Locationsection6() {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        reset,
        formState: { errors },
    } = useForm();

    const [locations, setLocations] = useState([]);

    const addLocation = () => {
        setLocations([...locations, { name: '', qrNfc: 'NFC', geofence: '', distanceThreshold: '', codeSerialId: '' }]);
    };

    const handleChange = (index, field, value) => {
        const updatedLocations = locations.map((location, i) => (i === index ? { ...location, [field]: value } : location));
        setLocations(updatedLocations);
    };

    const deleteLocation = (index) => {
        setLocations(locations.filter((_, i) => i !== index));
    };

    const [modal, setModal] = useState(false);

    return (
        <div>
            <h2 className="text-[18px] font-bold">Create a Location/Checkpoint</h2>
            <div className="mt-5 grid grid-cols-5 bg-[#E0E6ED] dark:bg-dark dark:text-white p-2 font-semibold">
                <div>Name</div>
                <div>QR / NFC</div>
                <div>Geofence</div>
                <div>Distance threshold</div>
                <div>Code/Serial ID</div>
            </div>

            {locations.map((location, index) => (
                <div key={index} className="mt-2 grid grid-cols-5 gap-2 border-b p-2">
                    <input
                        type="text"
                        value={location.name}
                        onChange={(e) => handleChange(index, 'name', e.target.value)}
                        placeholder="Location Name"
                        className="form-input max-w-[170px] rounded border p-2"
                    />
                    <select value={location.qrNfc} onChange={(e) => handleChange(index, 'qrNfc', e.target.value)} className="max-w-[100px] rounded border dark:bg-dark p-2 focus:outline-primary">
                        <option value="QR">QR</option>
                        <option value="NFC">NFC</option>
                    </select>
                    <button type="button" onClick={() => setModal(true)} className="bg-blue-500 form-input max-w-[100px] rounded border  p-1">
                        Set Geofence
                    </button>
                    <input
                        type="text"
                        value={location.distanceThreshold}
                        onChange={(e) => handleChange(index, 'distanceThreshold', e.target.value)}
                        placeholder="Dist. threshold"
                        className="form-input max-w-[170px] rounded border p-1"
                    />
                    <input
                        type="text"
                        value={location.codeSerialId}
                        onChange={(e) => handleChange(index, 'codeSerialId', e.target.value)}
                        placeholder="Serial ID"
                        className="form-input max-w-[170px] rounded border p-1"
                    />
                    <button type="button" onClick={() => deleteLocation(index)} className="btn btn-outline-danger w-fit">
                        Delete
                    </button>
                </div>
            ))}

            <button onClick={addLocation} type="button" className="bg-blue-500 mt-4 flex gap-1 rounded border px-4 py-2 hover:border-primary hover:text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="true">
                    <path
                        d="M14.9998 10.8317H10.8332V14.9984C10.8332 15.2194 10.7454 15.4313 10.5891 15.5876C10.4328 15.7439 10.2209 15.8317 9.99984 15.8317C9.77882 15.8317 9.56686 15.7439 9.41058 15.5876C9.2543 15.4313 9.1665 15.2194 9.1665 14.9984V10.8317H4.99984C4.77882 10.8317 4.56686 10.7439 4.41058 10.5876C4.2543 10.4313 4.1665 10.2194 4.1665 9.99837C4.1665 9.77736 4.2543 9.5654 4.41058 9.40912C4.56686 9.25284 4.77882 9.16504 4.99984 9.16504H9.1665V4.99837C9.1665 4.77736 9.2543 4.5654 9.41058 4.40912C9.56686 4.25284 9.77882 4.16504 9.99984 4.16504C10.2209 4.16504 10.4328 4.25284 10.5891 4.40912C10.7454 4.5654 10.8332 4.77736 10.8332 4.99837V9.16504H14.9998C15.2209 9.16504 15.4328 9.25284 15.5891 9.40912C15.7454 9.5654 15.8332 9.77736 15.8332 9.99837C15.8332 10.2194 15.7454 10.4313 15.5891 10.5876C15.4328 10.7439 15.2209 10.8317 14.9998 10.8317Z"
                        fill="currentColor"
                    />
                </svg>{' '}
                Add new
            </button>

            <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[600px]">
                <div className="p-6">
                    <h2 className="font-bold">Set Geofence</h2>

                    <div className="mt-3 h-fit">
                        <GlobalTextInput
                            label={'Site name'}
                            name={'inv_ID'}
                            setValue={setValue}
                            label_style={' text-[14px] font-[400]'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'Enter name of site'}
                        />
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-6">
                        <GlobalTextInput
                            label={'Latitude'}
                            name={'inv_ID'}
                            setValue={setValue}
                            label_style={' text-[14px] font-[400]'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'0'}
                        />

                        <GlobalTextInput
                            label={'Latitude'}
                            name={'inv_ID'}
                            setValue={setValue}
                            label_style={' text-[14px] font-[400]'}
                            register={register}
                            validation={true}
                            errors={errors}
                            placeholder={'0'}
                        />
                    </div>

                    <iframe
                        className="mt-6 max-h-[450px]  w-full"
                        src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d782879.4062324075!2d-1.5738828608789244!3d52.5292054921869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x4870bb8c34110331%3A0x21881b6510b38d6c!2sFirst%20Floor%2C%20RR%20Accountants%2C%20Stratford%20Road%2C%20Birmingham%2C%20UK!3m2!1d52.457507199999995!2d-1.8695066!4m5!1s0x4870bb8c34110331%3A0x21881b6510b38d6c!2sFirst%20Floor%2C%20380%20Stratford%20Rd%2C%20Birmingham%20B11%204AB%2C%20United%20Kingdom!3m2!1d52.457507199999995!2d-1.8695066!5e0!3m2!1sen!2s!4v1736147093566!5m2!1sen!2s"
                        height="320"
                        loading="lazy"
                    ></iframe>

                    <div className="mt-6 flex gap-4">
                        <div onClick={() => setModal(false)} className="btn btn-outline-primary w-fit">
                            Cancel
                        </div>
                        <div className="btn btn-primary w-fit">OK</div>
                    </div>
                </div>
            </PopUp>
        </div>
    );
}
