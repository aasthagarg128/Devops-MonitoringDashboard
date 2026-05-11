import { useEffect, useState } from "react";

function App() {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    const res = await fetch("/api/logs");
    const data = await res.json();
    setLogs(data);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🚀 DevOps Monitoring Dashboard</h1>
      <button onClick={fetchLogs}>Refresh</button>

      <ul>
        {logs.map((log, i) => (
          <li key={i}>{log.time}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;