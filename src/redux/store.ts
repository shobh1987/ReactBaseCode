import { configureStore } from '@reduxjs/toolkit';
import todoReducer from '../redux/features/todoSlice';

const store = configureStore({
    reducer: {
        todoReducer: todoReducer
    }
});

export default store;