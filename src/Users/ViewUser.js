import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useParams } from 'react-router-dom';
import '../Users/ViewUser.css'; // Import the CSS file

export default function ViewUser() {
    const [user, setUser] = useState({});
    const { id } = useParams();

    // Define test prices
    const testPrices = {
        'blood': 500,
        'body_test': 1000
    };

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        const result = await axios.get(`http://localhost:8080/user/${id}`);
        setUser(result.data);
    };

    // Calculate total based on the type of test
    const calculateTotal = (testType) => {
        return testPrices[testType] || 'Not Available';
    };

    return (
        <div className="view-user-container">
            <div className="row justify-content-center">
                <div className="col-md-8 card-container">
                    <h2 className="text-center mb-4">Patient Details</h2>
                    <div className="card shadow">
                        <div className="card-header custom-text">
                            Details of user ID: {user.id}
                        </div>
                        <ul className="list-group list-group-flush">
                            <li className="list-group-item">
                                <b>Name:</b> {user.name}
                            </li>
                            <li className="list-group-item">
                                <b>Admit Date:</b> {user.c_date}
                            </li>
                            <li className="list-group-item">
                                <b>Age:</b> {user.age}
                            </li>
                            <li className="list-group-item">
                                <b>Phone No:</b> {user.phoneno}
                            </li>
                            <li className="list-group-item">
                                <b>Gender:</b> {user.gender}
                            </li>
                            <li className="list-group-item">
                                <b>Email:</b> {user.email}
                            </li>
                            <li className="list-group-item">
                                <b>Address:</b> {user.address}
                            </li>
                            <li className="list-group-item">
                                <b>Blood Group:</b> {user.bloodgp}
                            </li>
                            <li className="list-group-item">
                                <b>Past Medical History:</b> {user.pasti_or_s}
                            </li>
                            <li className="list-group-item">
                                <b>Medications:</b> {user.medications}
                            </li>
                            <li className="list-group-item">
                                <b>Family Medical History:</b> {user.family_m_h}
                            </li>
                            <li className="list-group-item">
                                <b>Case Paper:</b> {user.kesspaper}
                            </li>
                           
                            
                        </ul>
                    </div>
                    <div className="action-buttons mt-3">
                        <Link className="btn btn-primary" to="/viewusers">Back</Link>
                        <Link className="btn btn-outline-primary ms-2" to={`/edituser/${user.id}`}>Edit Details</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
