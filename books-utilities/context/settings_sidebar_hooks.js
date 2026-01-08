import React, { useState } from 'react';
import { settings_sidebar_state } from './store';

export default function settings_sidebar_hook() {
    // const [index, setIndex] = useState(null);
    const toggle_settings_sidebar = settings_sidebar_state((state) => state.toggle_settings_sidebar);

    const set_toggle_settings_sidebar = settings_sidebar_state((state) => state.set_toggle_settings_sidebar);

    return { toggle_settings_sidebar, set_toggle_settings_sidebar };
}
