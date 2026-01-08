import React, { useState } from 'react';
import { top_up_modal_state } from './store';

export default function top_up_modal_hook() {

    const top_up_modal_key = top_up_modal_state((state) => state.key);

    const set_top_up_modal_state = top_up_modal_state((state) => state.set_top_up_modal_state);

    return { top_up_modal_key, set_top_up_modal_state };
}
