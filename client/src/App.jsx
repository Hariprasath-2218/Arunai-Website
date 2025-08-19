import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { DepartmentProvider } from './contexts/DepartmentContext';
import Header from './components/common/Header';
// import Footer from './components/common/Footer';
import {Home} from './pages/Home';
// import About from './pages/About';
// import Departments from './pages/Departments';
import DepartmentDetail from './components/department/DepartmentDetail';
// import Contact from './pages/Contact';
// import './styles/globals.css';

function App() {
  return (
    <DepartmentProvider>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              {/* <Route path="/about" element={<About />} /> */}
              {/* <Route path="/departments" element={<Departments />} /> */}
              <Route path="/department/:slug" element={<DepartmentDetail />} />
              {/* <Route path="/contact" element={<Contact />} /> */}
            </Routes>
          </main>
          {/* <Footer /> */}
        </div>
      </Router>
    </DepartmentProvider>
  );
}

export default App;