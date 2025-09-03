import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import RosterPage from './pages/RosterPage';
import LinksPage from './pages/LinksPage';
import './index.css';

export function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-900">
        <Header />
        <Routes>
          <Route path="/" element={<RosterPage />} />
          <Route path="/links" element={<LinksPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
