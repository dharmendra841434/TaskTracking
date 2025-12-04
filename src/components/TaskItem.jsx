import React from "react";
import { Draggable } from "@hello-pangea/dnd";
import { CheckCircle, Circle, Trash2, Edit2, GripVertical } from "lucide-react";
import { useDispatch } from "react-redux";
import { toggleTaskStatus, deleteTask } from "../store/taskSlice";

const TaskItem = ({ task, index, onEdit }) => {
  const dispatch = useDispatch();

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`bg-white p-4 rounded-lg shadow-sm border mb-3 flex items-center gap-4 ${
            task.status === "completed" ? "opacity-75" : ""
          }`}
        >
          <div
            {...provided.dragHandleProps}
            className="text-gray-400 cursor-grab"
          >
            <GripVertical className="w-5 h-5" />
          </div>

          <button
            onClick={() => dispatch(toggleTaskStatus(task.id))}
            className={`transition-colors ${
              task.status === "completed"
                ? "text-green-500"
                : "text-gray-300 hover:text-gray-400"
            }`}
          >
            {task.status === "completed" ? (
              <CheckCircle className="w-6 h-6" />
            ) : (
              <Circle className="w-6 h-6" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            <h3
              className={`font-medium truncate ${
                task.status === "completed"
                  ? "line-through text-gray-500"
                  : "text-gray-900"
              }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-500 mt-1 truncate">
                {task.description}
              </p>
            )}
            <div className="flex flex-wrap gap-2 mt-2">
              {task.priority && (
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    task.priority === "high"
                      ? "bg-red-100 text-red-700"
                      : task.priority === "medium"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {task.priority.charAt(0).toUpperCase() +
                    task.priority.slice(1)}
                </span>
              )}
              {task.category && (
                <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                  {task.category}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              onClick={() => onEdit(task)}
              className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => dispatch(deleteTask(task.id))}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskItem;
