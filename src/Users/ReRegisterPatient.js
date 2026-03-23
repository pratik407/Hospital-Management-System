import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './ReRegisterPatient.css'; // Import the CSS file

export default function ReRegisterPatient() {
  const [id, setPatientId] = useState('');
  const [patientData, setPatientData] = useState(null);
  const [error, setError] = useState('');

  // State variables for all patient data
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');
  const [phoneno, setPhoneNo] = useState('');
  const [age, setDate] = useState('');
  const [bloodgp, setBloodGroup] = useState('');
  const [address, setAddress] = useState('');
  const [pasti_or_s, setPatientHistory] = useState('');
  const [medications, setCurrentMedicine] = useState('');
  const [family_m_h, setFamily_h] = useState('');


  const handleSearch = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/user/${id}`);
      if (response.data) {
        const data = response.data;
        setPatientData(data);

        // Populate state with fetched patient data
        setName(data.name || '');
        setGender(data.gender || '');
        setEmail(data.email || '');
        setPhoneNo(data.phoneno || '');
        setDate(data.age || '');
        setBloodGroup(data.bloodgp || '');
        setAddress(data.address || '');
        setPatientHistory(data.pasti_or_s || '');
        setCurrentMedicine(data.medications || '');
        setFamily_h(data.family_m_h || '');


        setError('');
      } else {
        setError('Patient not found.');
        clearForm();
      }
    } catch (error) {
      console.error('Error fetching patient data:', error);
      setError('Error fetching patient data.');
      clearForm();
    }
  };

  const clearForm = () => {
    setName('');
    setGender('');
    setEmail('');
    setPhoneNo('');
    setDate('');
    setBloodGroup('');
    setAddress('');
    setPatientHistory('');
    setCurrentMedicine('');
    setFamily_h('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedData = {
      id,
      name,
      gender,
      email,
      phoneno,
      age,
      bloodgp,
      address,
      family_m_h, 
      pasti_or_s,
      medications,
    };

    try {
      await axios.put(`http://localhost:8080/user/${id}`, updatedData);
      alert('Patient data updated successfully!');
    } catch (error) {
      console.error('Error updating patient data:', error);
      alert('Error updating patient data.');
    }
  };

  return (
    <div className="re-register-container">
      <h2>Re-register Patient</h2>
      <div className="form-group">
        <label>Enter Patient ID:</label>
        <input 
          type="text" 
          className="form-control" 
          placeholder="Enter patient ID"
          value={id}
          onChange={(e) => setPatientId(e.target.value)}
        />
      </div>
      <div className="button-group">
        <button className="btn btn-fprimary" onClick={handleSearch}>
          Fetch Patient Data
        </button>
        <Link className="btn btn-cdanger" to="/adduser">
          Cancel
        </Link>
      </div>

      {error && <p className="text-danger">{error}</p>}

      {patientData && (
        <form className="patient-form mt-4" onSubmit={handleSubmit}>
          <h3>Edit Patient Details</h3>

          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Age</label>
            <input
              type="age"
              className="form-control"
              value={age}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="text"
              className="form-control"
              value={phoneno}
              onChange={(e) => setPhoneNo(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Address:</label>
            <textarea
              className="form-control"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Gender:</label>
            <input
              type="text"
              className="form-control"
              value={gender}
              onChange={(e) => setGender(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Blood Group:</label>
            <input
              type="text"
              className="form-control"
              value={bloodgp}
              onChange={(e) => setBloodGroup(e.target.value)}
            />
          </div>
          

          <div className="form-group">
            <label>History of Patient:</label>
            <textarea
              className="form-control"
              value={pasti_or_s}
              onChange={(e) => setPatientHistory(e.target.value)}
              placeholder="Enter patient's history"
            />
          </div>
          <div className="form-group">
            <label>Currently Medicine:</label>
            <input
              type="text"
              className="form-control"
              value={medications}
              onChange={(e) => setCurrentMedicine(e.target.value)}
              placeholder="Enter currently prescribed medicine"
            />
          </div>
          <div className="form-group">
            <label>Family Medical History</label>
            <input
              type="text"
              className="form-control"
              value={family_m_h}
              onChange={(e) => setFamily_h(e.target.value)}
              placeholder="Enter currently prescribed medicine"
            />
          </div>

          <button type="submit" className="btn btn-success" onClick={handleSubmit}>
            Update Patient Data
          </button>
          <Link type='cancel' className='btn btn-danger' to="/adduser">Cancel</Link>
        </form>
      )}
    </div>
  );
}
