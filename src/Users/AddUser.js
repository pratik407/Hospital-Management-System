import axios from "axios";
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import './AddUser.css';
import logo from '../Assets/nabjivan1-logo-Photoroom.png';

export default function AddUser() {
    let navigate = useNavigate();

    // Initialize user state
    const [user, setUser] = useState({
        name: "",
        age: "",
        phoneno: "",
        email: "",
        address: "",
        gender: "",
        bloodgp: "",
        pasti_or_s: "",
        medications: "",
        family_m_h: "",
        c_date: "",
        kesspaper: ""
    });

    const [errorMessage, setErrorMessage] = useState('');
    const { name, age, phoneno, email, address, bloodgp, gender, pasti_or_s, medications, family_m_h, c_date } = user;

    // Set default date to today when component loads
    useEffect(() => {
        const today = new Date();
        const formattedDate = today.toISOString().split('T')[0]; // Format to YYYY-MM-DD
        setUser(prevState => ({ ...prevState, c_date: formattedDate })); // Set c_date to today
    }, []);

    // Input change handler
    const onInputChange = (e) => {
        const { name, value } = e.target;

        if (name === "phoneno") {
            const regex = /^[0-9]*$/;
            if (!regex.test(value)) {
                setErrorMessage('Only numbers are allowed for the phone number.');
            } else if (value.length > 10) {
                setErrorMessage('Phone number cannot exceed 10 digits.');
            } else if (value.length < 10 && value.length > 0) {
                setErrorMessage('Phone number must be exactly 10 digits.');
            } else {
                setErrorMessage('');
            }
        }

        // Update other fields
        setUser(prevState => ({ ...prevState, [name]: value }));
    };

    const onCheckboxChange = (e) => {
        const { checked } = e.target;
        setUser(prevState => ({
            ...prevState,
            kesspaper: checked ? "500" : ""
        }));
    };

    // Form submission handler
    const onSubmit = async (e) => {
        e.preventDefault();

        if (errorMessage === '' && phoneno.length === 10) {
            await axios.post("http://localhost:8080/user", user);
            navigate("/");
        } else {
            setErrorMessage('Phone number must be exactly 10 digits.');
        }
    };

    return (
        <div className="container form-class">
            <div className="row justify-content-center">
                <div className="col-md-8 border rounded p-4 mt-4 shadow add-user-form">
                    <div className="d-flex align-items-center mb-4">
                        <h2 className="text-center mb-0">
                            <img 
                                src={logo} 
                                alt="Hospital Logo" 
                                className="hospital-logo"
                                style={{ width: '95px', height: '80px', marginRight: '10px', marginLeft:'60px', }} 
                            />Register Patient
                        </h2>
                    </div>

                    {/* Today's Date Row */}
                    <div className="row mb-0">
                        <div className="col-md-5 ms-auto d-flex align-items-center"> 
                            <label htmlFor="c_date" className="form-label me-2 mb-0">Date:</label> 
                            <input
                                type="date"
                                className="form-control"
                                name="c_date"
                                value={c_date}
                                onChange={onInputChange}
                                required
                            />
                        </div>
                    </div>

                    <form onSubmit={onSubmit}>
                        {/* First Row: Name and Age */}
                        <div className="row mb-3">
                            <div className="col-md-9">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Patient's Name"
                                    name="name"
                                    value={name}
                                    onChange={onInputChange}
                                    required
                                />
                            </div>
                            <div className="col-md-3">
                                <label htmlFor="age" className="form-label">Age</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    name="age"
                                    value={age}
                                    onChange={onInputChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Second Row: Phone Number and Email */}
                        <div className="row mb-3">
                            <div className="col-md-6">
                                <label htmlFor="phoneno" className="form-label">Phone No</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Patient's Phone Number"
                                    name="phoneno"
                                    value={phoneno}
                                    onChange={onInputChange}
                                    required
                                />
                                {errorMessage && (
                                    <div style={{ color: 'red', marginTop: '5px' }}>
                                        {errorMessage}
                                    </div>
                                )}
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter Patient's email"
                                    name="email"
                                    value={email}
                                    onChange={onInputChange}
                                    required
                                />
                            </div>
                        </div>

                        {/* Third Row: Address */}
                        <div className="form-group mb-3">
                            <label htmlFor="address" className="form-label">Address:</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter Address"
                                name="address"
                                value={address}
                                onChange={onInputChange}
                                required
                            />
                        </div>

                        {/* Fourth Row: Gender and Blood Group */}
                        <div className="row mb-3">
                            <div className="col-md-6">
                                <label className="form-label">Gender</label>
                                <div className="d-flex">
                                    <div className="form-check me-3">
                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="gender"
                                            id="male"
                                            value="Male"
                                            checked={gender === "Male"}
                                            onChange={onInputChange}
                                            required
                                        /> Male
                                    </div>
                                    <div className="form-check me-3">
                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="gender"
                                            id="female"
                                            value="Female"
                                            checked={gender === "Female"}
                                            onChange={onInputChange}
                                            required
                                        /> Female
                                    </div>
                                    <div className="form-check">
                                        <input
                                            className="form-check-input"
                                            type="radio"
                                            name="gender"
                                            id="other"
                                            value="Other"
                                            checked={gender === "Other"}
                                            onChange={onInputChange}
                                            required
                                        /> Other
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <label htmlFor="bloodgp" className="form-label">Blood Group</label>
                                <select
                                    className="form-select"
                                    id="bloodgp"
                                    name="bloodgp"
                                    value={bloodgp}
                                    onChange={onInputChange}

                                >
                                    <option value="">Select Blood Group</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="Not Specified">Dont Know Which One</option>
                                </select>
                            </div>
                        </div>

                        <div className="row mb-3">
                            <div className="col-md-4">
                                <label htmlFor="pasti_or_s" className="form-label">Past Medical History</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Past Medical History"
                                    name="pasti_or_s"
                                    value={pasti_or_s}
                                    onChange={onInputChange}
                                    
                                />
                            </div>
                            <div className="col-md-4">
                                <label htmlFor="medications" className="form-label">Medications</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Current Medications"
                                    name="medications"
                                    value={medications}
                                    onChange={onInputChange}
                                />
                            </div>
                            <div className="col-md-4">
                                <label htmlFor="family_m_h" className="form-label">Family Medical History</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Family Medical History"
                                    name="family_m_h"
                                    value={family_m_h}
                                    onChange={onInputChange}
                                />
                            </div>
                        </div>

                        {/* Checkbox for Payment Done */}
                        <div className="col-md-9 ms-auto d-flex align-items-center">
                            <label className="form-check-label" htmlFor="paymentDone">
                                Payment Done (500 Rs)
                            </label>
                            <input
                                className="form-check-input"
                                type="checkbox"
                                id="paymentDone"
                                onChange={onCheckboxChange}
                                required
                            />
                            
                        </div>

                        <div className="d-flex justify-content-center">
                            <button type="submit" className="btn btn-primary">Submit</button>
                            <Link className="btn btn-secondary mx-2" to="/adduser">Cancel</Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

