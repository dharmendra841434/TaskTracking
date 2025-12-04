import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { CheckCircle2, Circle, ListTodo, TrendingUp } from "lucide-react";

// Register ChartJS components
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

const Dashboard = () => {
  const tasks = useSelector((state) => state.tasks.present.tasks);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "completed").length;
    const active = total - completed;
    const completionRate =
      total > 0 ? ((completed / total) * 100).toFixed(1) : 0;

    const byCategory = tasks.reduce((acc, task) => {
      const cat = task.category || "uncategorized";
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});

    const byPriority = tasks.reduce((acc, task) => {
      const priority = task.priority || "medium";
      acc[priority] = (acc[priority] || 0) + 1;
      return acc;
    }, {});

    return { total, completed, active, completionRate, byCategory, byPriority };
  }, [tasks]);

  const statusChartData = {
    labels: ["Completed", "Active"],
    datasets: [
      {
        data: [stats.completed, stats.active],
        backgroundColor: ["#10b981", "#3b82f6"],
        borderColor: ["#059669", "#2563eb"],
        borderWidth: 2,
      },
    ],
  };

  const categoryChartData = {
    labels: Object.keys(stats.byCategory),
    datasets: [
      {
        label: "Tasks by Category",
        data: Object.values(stats.byCategory),
        backgroundColor: ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"],
      },
    ],
  };

  const priorityChartData = {
    labels: ["High", "Medium", "Low"],
    datasets: [
      {
        label: "Tasks by Priority",
        data: [
          stats.byPriority.high || 0,
          stats.byPriority.medium || 0,
          stats.byPriority.low || 0,
        ],
        backgroundColor: ["#ef4444", "#f59e0b", "#10b981"],
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="max-w-6xl mx-auto h-full flex flex-col w-full">
      <div className="p-4 md:px-8 md:pt-8 flex-none">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Dashboard</h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-3 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Tasks</p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats.total}
                </p>
              </div>
              <ListTodo className="w-10 h-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white p-3 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Completed</p>
                <p className="text-3xl font-bold text-green-600">
                  {stats.completed}
                </p>
              </div>
              <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
          </div>

          <div className="bg-white p-3 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Active</p>
                <p className="text-3xl font-bold text-blue-600">
                  {stats.active}
                </p>
              </div>
              <Circle className="w-10 h-10 text-blue-500" />
            </div>
          </div>

          <div className="bg-white p-3 rounded-lg shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Completion Rate</p>
                <p className="text-3xl font-bold text-purple-600">
                  {stats.completionRate}%
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-purple-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts - Scrollable */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 md:px-8 md:pb-8 mt-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-3 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Task Status
            </h3>
            <div className="h-64">
              {stats.total > 0 ? (
                <Pie data={statusChartData} options={chartOptions} />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  No tasks yet
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-3 rounded-lg shadow-sm border">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Tasks by Category
            </h3>
            <div className="h-64">
              {Object.keys(stats.byCategory).length > 0 ? (
                <Bar data={categoryChartData} options={chartOptions} />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  No tasks yet
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-3 rounded-lg shadow-sm border lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Tasks by Priority
            </h3>
            <div className="h-64">
              {stats.total > 0 ? (
                <Bar data={priorityChartData} options={chartOptions} />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">
                  No tasks yet
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
