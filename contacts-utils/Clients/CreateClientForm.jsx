'use client';
import React, { useState } from 'react';
import ViewBasicDetail from './contactsview-utils/ViewBasicDetail';

export default function CreateClientForm({ setIsOpen, org_id, customerPayload }) {
    return (
        <>
            <ViewBasicDetail customerPayload={customerPayload} org_id={org_id} setIsOpen={setIsOpen} />
        </>
    );
}
