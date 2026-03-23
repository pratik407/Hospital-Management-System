import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './PatientSelection.css';

export default function PatientSelection() {
  const navigate = useNavigate();

  // Navigate to Add New Patient form
  const handleAddNewPatient = () => {
    navigate('/addnewpatient'); // Redirect to the Add New Patient form page
  };

  // Navigate to Re-register Patient form
  const handleReRegisterPatient = () => {
    navigate('/reregisterpatient'); // Redirect to the Re-register Patient form page
  };

  return (
    <div className="pscontainer ">
      <h1 className="text-center">Patient Registration</h1>
      <p className="text-center">Please choose an option:</p>
      <div className="d-flex justify-content-center mt-4">
        <button className="btn btn-primary mx-2" onClick={handleAddNewPatient}>
          Add New Patient
        </button>
        <button className="btn btn-secondary mx-2" onClick={handleReRegisterPatient}>
          Re-register Patient
        </button>
        <Link className="btn btn-psdanger mx-2" to="/">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
