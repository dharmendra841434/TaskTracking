import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { ActionCreators } from "redux-undo";
import { Undo, Redo } from "lucide-react";

const UndoRedoControls = () => {
  const dispatch = useDispatch();
  const canUndo = useSelector((state) => state.tasks.past.length > 0);
  const canRedo = useSelector((state) => state.tasks.future.length > 0);

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => dispatch(ActionCreators.undo())}
        disabled={!canUndo}
        className={`p-2 rounded-lg transition-colors ${
          canUndo
            ? "text-gray-700 hover:bg-gray-200"
            : "text-gray-300 cursor-not-allowed"
        }`}
        aria-label="Undo"
        title="Undo (Ctrl+Z)"
      >
        <Undo className="w-5 h-5" />
      </button>
      <button
        onClick={() => dispatch(ActionCreators.redo())}
        disabled={!canRedo}
        className={`p-2 rounded-lg transition-colors ${
          canRedo
            ? "text-gray-700 hover:bg-gray-200"
            : "text-gray-300 cursor-not-allowed"
        }`}
        aria-label="Redo"
        title="Redo (Ctrl+Y)"
      >
        <Redo className="w-5 h-5" />
      </button>
    </div>
  );
};

export default UndoRedoControls;
