import React, { useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setTasks } from "../store/taskSlice";
import { Download, Upload } from "lucide-react";

const ExportImport = () => {
  const tasks = useSelector((state) => state.tasks.present.tasks);
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const handleExport = () => {
    const dataStr = JSON.stringify(tasks, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tasks-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedTasks = JSON.parse(e.target?.result);
        if (Array.isArray(importedTasks)) {
          dispatch(setTasks(importedTasks));
          alert("Tasks imported successfully!");
        } else {
          alert("Invalid file format");
        }
      } catch (error) {
        alert("Error parsing file");
        console.error(error);
      }
    };
    reader.readAsText(file);

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-2 mt-4">
      <button
        onClick={handleExport}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
        title="Export tasks to JSON"
      >
        <Download className="w-5 h-5" />
        <span className="font-medium">Export Tasks</span>
      </button>

      <button
        onClick={() => fileInputRef.current?.click()}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
        title="Import tasks from JSON"
      >
        <Upload className="w-5 h-5" />
        <span className="font-medium">Import Tasks</span>
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        className="hidden"
      />
    </div>
  );
};

export default ExportImport;
