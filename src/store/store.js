import { configureStore } from "@reduxjs/toolkit";
import undoable from "redux-undo";
import taskReducer from "./taskSlice";

export const store = configureStore({
  reducer: {
    tasks: undoable(taskReducer, {
      limit: 20, // Limit history to 20 actions
      filter: (action, currentState, previousState) => {
        // Don't include setTasks in undo history (used for loading from localStorage)
        return action.type !== "tasks/setTasks";
      },
    }),
  },
});

store.subscribe(() => {
  try {
    const tasks = store.getState().tasks.present.tasks;
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (e) {
    console.error("Could not save state", e);
  }
});
