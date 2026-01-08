import { combineReducers, configureStore } from '@reduxjs/toolkit';
import themeConfigSlice from '@/store/themeConfigSlice';
import rbacSlice from '@/store/rbacSlice';

const rootReducer = combineReducers({
    themeConfig: themeConfigSlice,
    rbac: rbacSlice,
});

export default configureStore({
    reducer: rootReducer,
});

export type IRootState = ReturnType<typeof rootReducer>;
