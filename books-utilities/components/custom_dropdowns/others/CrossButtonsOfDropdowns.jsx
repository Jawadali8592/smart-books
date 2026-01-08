import IconX from '@/components/icon/icon-x';
import React from 'react';

const CrossButtonsOfDropdowns = ({ onRemove, disabled = false }) => {
    return (
        <button
            disabled={disabled}
            type="button"
            onClick={() => {
                onRemove();
            }}
        >
            <IconX className={`h-5 w-5 text-danger ${disabled ? 'cursor-not-allowed' : ''}`} />
        </button>
    );
};

export default CrossButtonsOfDropdowns;
