import { Routes, Route, NavLink } from 'react-router-dom';
import Compare from './pages/Compare.jsx';
import Health from './pages/Health.jsx';

export default function App() {
  return (
    <div className="app">
      <nav>
        <NavLink to="/" end>Compare</NavLink>
        <NavLink to="/health">Health</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Compare />} />
        <Route path="/health" element={<Health />} />
      </Routes>
    </div>
  );
}
