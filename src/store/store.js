import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import postsCrudReducer from "./postsCrudSlice";
import usersListReducer from "./usersListSlice";

/**
 * configureStore — Redux Toolkit ka recommended store setup (devtools + thunk default)
 */
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    usersList: usersListReducer,
    postsCrud: postsCrudReducer,
  },
});
