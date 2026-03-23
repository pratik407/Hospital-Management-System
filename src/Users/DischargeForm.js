import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import logoPng from '../Assets/nabjivan1-logo.png'; // Import your PNG logo
import imageJpg from '../Assets/plus2-logo-removebg-preview.png';
import './DischargeForm.css'; // Import your CSS file

const testPrices = {
  bloodPressure: 150,
  diabetes: 250,
  regularBlood: 200,
};

export default function DischargeForm() {
  const [user, setUser] = useState({});
  const [selectedTests, setSelectedTests] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const result = await axios.get(`http://localhost:8080/user/${id}`);
      setUser(result.data);
    } catch (error) {
      console.error('Error loading user:', error);
    }
  };

  const handleTestChange = (testName) => {
    setSelectedTests((prev) => ({
      ...prev,
      [testName]: !prev[testName],
    }));
  };

  {/*Calculate the test total*/}
  const calculatet_Total = () => {
    return Object.keys(selectedTests)
      .filter((test) => selectedTests[test])
      .reduce((t_total, test) => t_total + testPrices[test], 0);
  };

  {/*Calculate the Totoal Bill*/}
  const calculate_Total = () => {
  const baseTotal = Object.keys(selectedTests)
    .filter((test) => selectedTests[test])
    .reduce((t_total, test) => t_total + testPrices[test], 0);

  // Check if any blood test is selected
  const bloodTests = ['bloodPressure', 'diabetes', 'regularBlood'];
  const isBloodTestSelected = bloodTests.some((test) => selectedTests[test]);

  // Add extra 300 if any blood test is selected
  if(isBloodTestSelected)
  {
    const extraFee = isBloodTestSelected ? user.kesspaper : 0;
    return baseTotal + extraFee;
  }
  else
  {
    const kesspaper=user.kesspaper
    return kesspaper;
  }


};


  const createPdf = () => {
    const t_total = calculatet_Total();
    const total= calculate_Total();
    const selectedTestNames = Object.keys(selectedTests)
      .filter((test) => selectedTests[test]);

    const doc = new jsPDF();
    const borderColor = [0, 102, 204];
    const lineColor = [153, 153, 153];

    doc.setDrawColor(...borderColor);
    doc.setLineWidth(1.5);
    doc.rect(5, 5, doc.internal.pageSize.width - 10, doc.internal.pageSize.height - 10, 'S');

    doc.addImage(logoPng, 'PNG', 15, 10, 30, 30);
    doc.setFontSize(18);
    doc.text('Navjeevan Hospital', 105, 25, { align: 'center' });
    doc.addImage(imageJpg, 'PNG', 170, 10, 30, 30);

    doc.setDrawColor(...lineColor);
    doc.setLineWidth(1);
    doc.line(10, 45, 200, 45);

    doc.setFontSize(14);
    doc.text(`Discharge Details for ${user.name}`, 10, 55);
    doc.autoTable({
      startY: 65,
      head: [['Field', 'Information']],
      body: [
        ['Name', user.name],
        ['Admit Date', user.c_date],
        ['Age', user.age],
        ['Phone No', user.phoneno],
        ['Email', user.email],
        ['Address', user.address],
        ['Gender', user.gender],
        ['Blood Group', user.bloodgp],
        ['Past Medical History', user.pasti_or_s],
        ['Medications', user.medications],
        ['Family Medical History', user.family_m_h],
        ['Selected Tests', selectedTestNames.length ? selectedTestNames.join(', ') : 'None'],
        ['Test Total', `Rs ${t_total}`],
        ['Case Paper',user.kesspaper],
        ['Total Bill',`${total}`]
      ],
    });

    doc.setFontSize(12);
    doc.text('Receptionist ______________', 10, doc.internal.pageSize.height - 50);
    doc.text('Patient/Relative _____________', 140, doc.internal.pageSize.height - 50);

    const finalY = doc.previousAutoTable.finalY + 79;
    doc.line(10, finalY, 200, finalY);

    doc.text('Address: 123, Hospital Road, City, State', 105, doc.internal.pageSize.height - 25, { align: 'center' });
    doc.text('Contact: +1234567890 | Email: navjeevan@hospital.com', 105, doc.internal.pageSize.height - 15, { align: 'center' });

    doc.save(`${user.name}_discharge_details.pdf`);
  };

  return (
    <div className="discharge-form dcontainer">
      <h2>Discharge Form</h2>
      <div className="form-details">
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Admit Date:</strong> {user.c_date}</p>
        <p><strong>Phone No:</strong> {user.phoneno}</p>
        <p><strong>Address:</strong>{user.address}</p>
        <h4>Select Tests:</h4>
        {Object.keys(testPrices).map((test) => (
          <div key={test} className="test-option">
            <label>
              <input
                type="checkbox"
                checked={!!selectedTests[test]}
                onChange={() => handleTestChange(test)}
              />
              {test.charAt(0).toUpperCase() + test.slice(1).replace(/([A-Z])/g, ' $1')} - Rs {testPrices[test]}
            </label>
          </div>
        ))}
        <h5>Total Price for Selected Tests: Rs {calculatet_Total()}</h5>
        <p>{calculate_Total()}</p>
      </div>
      <div className="dform-buttons">
        <button className="btn btn-success" onClick={createPdf}>
          Create Discharge PDF
        </button>
        <button className="btn btn-secondary mx-2" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    </div>
  );
}
