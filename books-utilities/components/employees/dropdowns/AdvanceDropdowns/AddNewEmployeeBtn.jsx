import IconSettings from '@/components/icon/icon-settings';
import PopUp from '@/components/PopUp';
import React, { useState } from 'react';
import CreateEmployee from '../../Create/CreateEmployee';

const AddNewEmployeeBtn = ({ onCreate }) => {
    const [modal, setModal] = useState(false);
    return (
        <div>
            <button
                className="btn btn-primary btn-sm flex w-full items-center gap-2 "
                type="button"
                onClick={() => {
                    setModal(true);
                }}
            >
                <IconSettings />
                <p>Manage</p>
            </button>

            <PopUp modal={modal} setModal={setModal} maxWidth="max-w-[650px]" modalTitle="Manage Employee">
                <>
                    <CreateEmployee
                        onCreateEmployee={(obj) => {
                            console.log(obj)
                            onCreate(obj);
                        }}
                        onClose={() => {
                            setModal(false);
                        }}
                    />
                </>
            </PopUp>
        </div>
    );
};

export default AddNewEmployeeBtn;
