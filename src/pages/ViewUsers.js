import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import './Style/SearchForm.css';

export default function ViewUsers() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchName, setSearchName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    
    if (isAuthenticated) {
      loadUsers();
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const loadUsers = async () => {
    try {
      const result = await axios.get('http://localhost:8080/users');
      setUsers(result.data);
      setFilteredUsers(result.data);
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const deleteUser = async (id) => {
    const isConfirmed = window.confirm('Are you sure you want to delete this record?');
    
    if (isConfirmed) {
      try {
        await axios.delete(`http://localhost:8080/user/${id}`);
        loadUsers(); // Refresh the user list after deletion
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };
  

  const handleSearch = () => {
    if (searchName === '') {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(user => user.name.toLowerCase().includes(searchName.toLowerCase()));
      setFilteredUsers(filtered);
    }
  };

  return (
    <div className='wrapper'>
      <div className='content container'>
        <div className='py-4'>
          <div className="search-form">
            <input
              type="text"
              className="search-input"
              placeholder="Search by Name"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
            />
            <button className="search-button" onClick={handleSearch}>
              Search
            </button>
            <Link
              className="cancel-button"
              onClick={() => {
                setSearchName('');
                loadUsers();
              }}
            >
              Cancel
            </Link>
          </div>

          <table className="table border shadow">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Phoneno</th>
                <th scope="col">Email</th>
                <th scope="col">Admit Date:</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user, index) => (
                <tr key={index}>
                  <th scope="row">{index + 1}</th>
                  <td>{user.name}</td>
                  <td>{user.phoneno}</td>
                  <td>{user.email}</td>
                  <td>{user.c_date}</td>
                  <td>
                    <Link className='btn btn-primary mx-2' to={`/viewuser/${user.id}`}>
                      More Details
                    </Link>
                    <Link
                      className='btn btn-success mx-2'
                      to={`/dischargeform/${user.id}`}
                    >
                      Discharge & PDF
                    </Link>
                    <button
  className='btn btn-danger mx-2'
  onClick={() => deleteUser(user.id)}
>
  Del Record
</button>

                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-center mt-4">
            <Link className='btn btn-secondary' to="/">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
