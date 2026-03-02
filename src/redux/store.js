import {configureStore} from '@reduxjs/toolkit';
import exmpleReducer from './exmpleSlice';

export const store = configureStore({
  reducer: {
    exmple: exmpleReducer,
  },
});
