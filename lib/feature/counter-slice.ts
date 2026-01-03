import { PayloadAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface CounterState {
  value: number;
  name: string;
  age: number;
}

const initialState: CounterState = {
  value: 0,
  name: "",
  age: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState: initialState,
  reducers: {
    increment: (state, action: PayloadAction<CounterState>) => {
      state.value += action.payload.value;
    },
    decrement: (state, action: PayloadAction<number>) => {
      // return {
      //     value: state.value - action.payload
      // }

      state.value -= action.payload;
    },
  },
});

export const { increment, decrement } = counterSlice.actions;
export default counterSlice.reducer;
