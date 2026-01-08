'use client';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { usePopper } from 'react-popper';

const Dropdown = (props: any, forwardedRef: any) => {
    const { disabled = false, btnClassName, button, children, placement, offset } = props;
    const [visibility, setVisibility] = useState<boolean>(false);

    const referenceRef = useRef<any>();
    const popperRef = useRef<any>();

    const { styles, attributes } = usePopper(referenceRef.current, popperRef.current, {
        placement: placement || 'bottom-end',
        modifiers: [
            {
                name: 'offset',
                options: {
                    offset: offset || [0],
                },
            },
        ],
    });

    const handleDocumentClick = (event: any) => {
        if (referenceRef.current?.contains(event.target) || popperRef.current?.contains(event.target)) {
            return;
        }

        setVisibility(false);
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleDocumentClick);
        return () => {
            document.removeEventListener('mousedown', handleDocumentClick);
        };
    }, []);

    useImperativeHandle(forwardedRef, () => ({
        close() {
            setVisibility(false);
        },
    }));

    // Disable button functionality if `disabled` is true
    const handleClick = () => {
        if (!disabled) {
            setVisibility(!visibility);
        }
    };

    return (
        <>
            <button
                ref={referenceRef}
                type="button"
                className={`${btnClassName} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={handleClick}
                disabled={disabled}
            >
                {button}
            </button>

            <div ref={popperRef} style={styles.popper} {...attributes.popper} className="z-50" >
                {visibility && children}
            </div>
        </>
    );
};

export default forwardRef(Dropdown);
