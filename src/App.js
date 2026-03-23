import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from './Layout/Navbar';
import Footer from './Layout/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import PatientChoice from './Users/PatientSelection'; // Patient selection page
import AddUser from './Users/AddUser';
import ReRegisterPatient from './Users/ReRegisterPatient'; // Re-register patient form
import EditUser from './Users/EditUser';
import ViewUser from './Users/ViewUser';
import ViewUsers from './pages/ViewUsers';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import DischargeForm from './Users/DischargeForm';

function App() {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

  // Helper function to create protected routes
  const ProtectedRoute = ({ element }) => {
    return isAuthenticated ? element : <Navigate to="/login" />;
  };

  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route exact path="/" element={<Home />} />
          <Route exact path="/login" element={<Login />} />

          {/* Protected Routes */}
          <Route 
            path="/adduser" 
            element={<ProtectedRoute element={<PatientChoice />} />} 
          />
          <Route 
            path="/addnewpatient" 
            element={<ProtectedRoute element={<AddUser />} />} 
          />
          <Route 
            path="/reregisterpatient" 
            element={<ProtectedRoute element={<ReRegisterPatient />} />} 
          />
          <Route 
            path="/edituser/:id" 
            element={<ProtectedRoute element={<EditUser />} />} 
          />
          <Route 
            path="/viewuser/:id" 
            element={<ProtectedRoute element={<ViewUser />} />} 
          />
          <Route 
            path="/viewusers" 
            element={<ProtectedRoute element={<ViewUsers />} />} 
          />
          <Route 
            path="/dischargeform/:id" 
            element={<DischargeForm element={<DischargeForm/>} />} 
            />

          {/* Fallback Route for 404 */}
          <Route path="*" element={<h2>404 - Page Not Found</h2>} />
        </Routes>

        {/* Display Footer only when the user is authenticated */}
        {isAuthenticated && <Footer />}
      </Router>
    </div>
  );
}

export default App;
