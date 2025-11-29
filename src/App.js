import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ListPage from './components/ListPage';
import CreatePage from './components/CreatePage';
import UpdatePage from './components/UpdatePage';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <div className="App container"> 
        <Routes>
          <Route path="/" element={<Navigate to="/list" />} /> 
          <Route path="/list" element={<ListPage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/update/:id" element={<UpdatePage />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;