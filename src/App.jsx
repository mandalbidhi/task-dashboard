import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div>
      {user ? (
        <Dashboard onLogout={() => setUser(null)} />
      ) : (
        <Login onLogin={(username) => setUser(username)} />
      )}
    </div>
  );
}

export default App;
