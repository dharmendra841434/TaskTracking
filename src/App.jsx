import "./App.css";

import Layout from "./components/Layout";
import TaskList from "./components/TaskList";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <Layout>
      {({ filter }) =>
        filter === "dashboard" ? <Dashboard /> : <TaskList filter={filter} />
      }
    </Layout>
  );
}

export default App;
