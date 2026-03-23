import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import './EditUser.css'; // Import your custom CSS
import logo from '../Assets/nabjivan1-logo-Photoroom.png'


export default function EditUser() {
  let navigate = useNavigate();
  const { id } = useParams();

  const [user, setUser] = useState({
    name: "",
    phoneno: "",
    email: "",
    bloodgp: "",
    address: "",
    age: "",
    c_date:"",
    gender:"",  // Gender field
    test:"",
    pasti_or_s: "",
    medications: "",
    family_m_h: "",
    kesspaper:""
  });

  const { name, phoneno, email, bloodgp, address, age, c_date, gender,pasti_or_s,medications,family_m_h,kesspaper} = user;

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:8080/user/${id}`, user);
    navigate("/viewusers");
  };
  
  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const result = await axios.get(`http://localhost:8080/user/${id}`);
    setUser(result.data);
  };

  return (
    <div className="container edit-user-container">
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6 border rounded p-4 mt-4 form-background shadow">
        <form onSubmit={(e) => onSubmit(e)}>
          
          <h2 className="text-center mb-4 form-heading">
          <img 
                    src={logo} 
                    alt="Hospital Logo" 
                    className="hospital-logo"
                    style={{ width: '95px', height: '80px', marginRight: '0px', marginLeft:'0px', }} // Adjust size as needed
                />
            Edit Patient Details</h2>
          
            <div className="mb-3">
              <label htmlFor="Name" className="form-label">Name</label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Enter your name" 
                name="name" 
                value={name} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>
            
            <div className="mb-3">
              <label htmlFor="c_date" className="form-label">Admit Date:</label>
              <input 
                type="date" 
                className="form-control animated-input" 
                name="c_date" 
                value={c_date} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>

            {/* Gender Field */}
            <div className="mb-3">
              <label htmlFor="gender" className="form-label">Gender</label>
              <div>
                <input 
                  type="radio" 
                  className="form-check-input" 
                  name="gender" 
                  value="Male" 
                  checked={gender === "Male"} 
                  onChange={(e) => onInputChange(e)} 
                /> Male
                <input 
                  type="radio" 
                  className="form-check-input ms-3" 
                  name="gender" 
                  value="Female" 
                  checked={gender === "Female"} 
                  onChange={(e) => onInputChange(e)} 
                /> Female
                 <input 
                  type="radio" 
                  className="form-check-input ms-3" 
                  name="gender" 
                  value="Other" 
                  checked={gender === "Other"} 
                  onChange={(e) => onInputChange(e)} 
                /> Other
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="phoneno" className="form-label">Phone Number</label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Enter your phone number" 
                name="phoneno" 
                value={phoneno} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>

            <div className="mb-3">
              <label htmlFor="age" className="form-label">Age:</label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Edit your Date of Birth" 
                name="age" 
                value={age} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>

            <div className="mb-3">
              <label htmlFor="Email" className="form-label">Email</label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Enter your email" 
                name="email" 
                value={email} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>

            <div className="mb-3">
              <label htmlFor="Bloodgp" className="form-label">Blood Group</label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Enter your blood group" 
                name="bloodgp" 
                value={bloodgp} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="form-label">Address</label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Edit Address" 
                name="address" 
                value={address} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>
            <div className="mb-3">
              <label htmlFor="pasti_or_s" className="form-label">Patient Medical History</label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Patient Medical History" 
                name="pasti_or_s" 
                value={pasti_or_s} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>
            <div className="mb-3">
              <label htmlFor="medications" className="form-label">Currently Medications</label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Currently Medications" 
                name="medications" 
                value={medications} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>
            <div className="mb-3">
              <label htmlFor="family_m_h" className="form-label">Family Medical History </label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Family Medical History" 
                name="family_m_h" 
                value={family_m_h} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>

            <div className="mb-3">
              <label htmlFor="kesspaper" className="form-label">Case Paper</label>
              <input 
                type="text" 
                className="form-control animated-input" 
                placeholder="Case paper charges" 
                name="kesspaper" 
                value={kesspaper} 
                onChange={(e) => onInputChange(e)} 
              />
            </div>

            

            <button type="submit" className="btn btn-primary animated-button">Submit</button>
            <Link className="btn btn-danger mx-2 animated-button" to="/viewusers">Cancel</Link>
          </form>
        </div>
      </div>
    </div>
  );
}
