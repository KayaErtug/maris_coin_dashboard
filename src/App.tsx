import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login'; // Login bileşeni içinde hem AuthForm hem ConnectButton olabilir
import Dashboard from './pages/Dashboard';
import { useUser } from './context/UserProvider';

function App() {
  const { user } = useUser();

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/" />} />
    </Routes>
  );
}

export default App;
