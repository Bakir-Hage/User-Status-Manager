import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "offline",
};

export const statusSlice = createSlice({
  name: "status",
  initialState,
  reducers: {
    goOnline: (currentStatus) => {
      currentStatus.status = "online";
    },
    goOffline: (currentStatus) => {
      currentStatus.status = "offline";
    },
    goBusy: (currentStatus) => {
      currentStatus.status = "busy";
    },
  },
});

// Action creators are generated for each case reducer function
export const { goOnline, goOffline, goBusy } = statusSlice.actions;

export default statusSlice.reducer;
