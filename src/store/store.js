import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./taskSlice";

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
});

store.subscribe(() => {
  try {
    const tasks = store.getState().tasks.tasks;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (e) {
    console.error("Could not save state", e);
  }
});
