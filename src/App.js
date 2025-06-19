import { Link } from 'react-router-dom';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import {Archives} from './pages/archives';
import {Bin} from './pages/bin';
import {Home} from './pages/home';

function App() {
  return (
    <div className="App">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/archives">Archives</Link>
        <Link to="/bin">Bin</Link>
      </nav>
      <div className="page-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/bin" element={<Bin />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;