import { Routes, Route, Link } from 'react-router-dom';
import TicketsPage from './pages/TicketsPage';

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <Link to="/" className="font-bold text-lg">
          Table Dashboard
        </Link>
      </nav>

      <main className="p-6">
        <Routes>
          <Route path="/" element={<TicketsPage />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
