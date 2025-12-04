import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { DragDropContext, Droppable } from "@hello-pangea/dnd";
import { reorderTasks } from "../store/taskSlice";
import TaskItem from "./TaskItem";
import { Plus, Search, Share2 } from "lucide-react";
import TaskModal from "./TaskModal";
import UndoRedoControls from "./UndoRedoControls";
import ShareModal from "./ShareModal";

const TaskList = ({ filter }) => {
  const tasks = useSelector((state) => state.tasks.present.tasks);
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all"
        ? true
        : filter === "active"
        ? task.status === "active"
        : filter === "completed"
        ? task.status === "completed"
        : true;

    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(tasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    dispatch(reorderTasks(items));
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 md:p-8 flex-none">
        <h2 className="text-2xl font-bold text-gray-800">
          {filter === "all"
            ? "All Tasks"
            : filter === "active"
            ? "Active Tasks"
            : "Completed Tasks"}
        </h2>

        <div className="flex gap-2 w-full md:w-auto items-center flex-wrap">
          <UndoRedoControls />

          <button
            onClick={() => setIsShareModalOpen(true)}
            className="p-2 rounded-lg text-gray-700 hover:bg-gray-200 transition-colors"
            title="Share tasks"
            aria-label="Share tasks"
          >
            <Share2 className="w-5 h-5" />
          </button>

          <div className="relative flex-1 md:flex-none">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-full md:w-64"
              aria-label="Search tasks"
            />
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shrink-0"
            aria-label="Add new task"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">Add Task</span>
          </button>
        </div>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="tasks">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-3 flex-1 overflow-y-auto px-4 pb-4 md:px-8 md:pb-8"
              role="list"
              aria-label="Task list"
            >
              {filteredTasks.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  No tasks found. Create one to get started!
                </div>
              ) : (
                filteredTasks.map((task, index) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    index={index}
                    onEdit={handleEdit}
                  />
                ))
              )}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {isModalOpen && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          taskToEdit={editingTask}
        />
      )}

      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
};

export default TaskList;
