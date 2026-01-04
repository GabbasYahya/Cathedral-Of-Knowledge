import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import CourseList from './components/CourseList';
import AddCourse from './components/AddCourse';
import Login from './components/Login';
import Register from './components/Register';
import Profile from './components/Profile';
import AudioAmbience from './components/AudioAmbience';

function App() {
  return (
    <Router>
      <div className="gothic-layout">
        <AudioAmbience />
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<CourseList />} />
            <Route path="/add" element={<AddCourse />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
        <footer className="main-footer">
          <p>&copy; 2025 Cathedral of Knowledge. All rights reserved in perpetuity.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
