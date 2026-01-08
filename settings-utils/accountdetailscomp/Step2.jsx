'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import GlobalTextInput from '@/components/global/GlobalTextInput';
import { useForm } from 'react-hook-form';
import ReactPhoneInput from '@/components/global/ReactPhoneInput';
import { Languages, timeZones } from '@/app/constants/dropdowns';
import GlobalDropdown from '@/components/global/GlobalDropdown';
import Currency_dropdown_rhf from '@/books-utilities/components/global/Currency_dropdown_rhf';
import queryString from 'query-string';
import React from 'react';

const Step2 = ({ organization }) => {
    const pathname = usePathname();
    const params = useSearchParams();
    const router = useRouter();

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        getValues,
        reset,
        formState: { errors },
    } = useForm();

    const formMethods = {
        register,
        handleSubmit,
        watch,
        setValue,
        getValues,
        reset,
        errors,
    };

    useEffect(() => {
        if (organization) {
            setValue('first_name', organization.first_name || '');
            setValue('last_name', organization.last_name || '');
            setValue('title', organization.title || '');
            setValue('time_zone', organization.time_zone || '');
            setValue('phone', organization.phone || '');
            setValue('currency', organization.currency || '');
        }
    }, [organization]);

    const onSubmit = (data) => {
        // console.log('Form Data:', data);

        const paramsObject = Object.fromEntries(params.entries());
        console.log('URL Search Params:', paramsObject);

        delete paramsObject.step;

        // new object data
        var formPayload = { ...data, ...paramsObject };

        const searchParmasStepOne = queryString.stringify(formPayload, { skipNull: true, skipEmptyString: true });

        router.push(`${pathname}?step=3&${searchParmasStepOne}`);
    };

    const currencies = [
        'AED - UAE Dirham',
        'AFN - Afghan Afghani',
        'ALL - Albanian Lek',
        'AMD - Armenian Dram',
        'ANG - Netherlands Antillean Guilder',
        'AOA - Angolan Kwanza',
        'ARS - Argentine Peso',
        'Australian Dollar',
        'AWG - Aruban Guilder',
        'AZN - Azerbaijanian Manat',
        'BAM - Bosnia and Herzegovina Convertible Marks',
        'BBD - Barbadian Dollar',
        'BDT - Bangladeshi Taka',
        'BGN - Bulgarian Lev',
        'BHD - Bahraini Dinar',
        'Burundian Franc',
        'BMD - Bermudian Dollar (Bermuda Dollar)',
        'BND - Brunei Dollar',
        'BOB - Bolivian Boliviano',
        'BOV - Mvdol',
        'BRI - Brazilian Real',
        'BSD - Bahamian Dollar',
        'BTN - Bhutanese Ngultrum',
        'BWP - Botswana Pula',
        'BYN - Belarussian Ruble',
        'BZD - Belize Dollar',
        'CAD - Canadian Dollar',
        'CDF - Congolese franc',
        'CHE - WIR Euro',
        'CHF - Swiss Franc',
        'CLF - Chilean Unidades de fomento',
        'CLP - Chilean peso',
        'CNY - Yuan Renminbi',
        'COP - Colombian Peso',
        'COU - Unidad de Valor real',
        'CRC - Costa Rica Colon',
    ];

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 ">
               
            </form>
        </div>
    );
};

export default Step2;
