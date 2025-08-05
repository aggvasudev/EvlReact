import React, { useState } from 'react';

const AdminSignIn = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    emailId: '',
    mobileNumber: '',
    userId: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { password, confirmPassword, emailId } = formData;

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!emailId.includes('@')) {
      setError('Invalid email address');
      return;
    }

    try {
      const response = await fetch('https://ceoelection-oldelectoralroll.jk.gov.in/Jkec/user/AdminSignIn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.message || 'Signup failed');
      }

      const data = await response.json();
      console.log('API Success:', data);
      alert(data.message)
      setSuccess('Signup successful!');
      setFormData({
        firstName: '',
        emailId: '',
        mobileNumber: '',
        userId: '',
        password: '',
        confirmPassword: ''
      });
    } catch (err) {
      console.error('API Error:', err);
      setError(err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Admin Signup</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="email"
          name="emailId"
          placeholder="Email Address"
          value={formData.emailId}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="mobileNumber"
          placeholder="Mobile Number"
          value={formData.mobileNumber}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="text"
          name="userId"
          placeholder="User ID"
          value={formData.userId}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          style={styles.input}
        />
        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}
        <button type="submit" style={styles.button}>Sign Up</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '400px',
    margin: '50px auto',
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    fontFamily: 'Arial, sans-serif'
  },
  form: {
    display: 'flex',
    flexDirection: 'column'
  },
  input: {
    marginBottom: '10px',
    padding: '10px',
    fontSize: '16px'
  },
  button: {
    padding: '10px',
    fontSize: '16px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    cursor: 'pointer'
  },
  error: {
    color: 'red'
  },
  success: {
    color: 'green'
  }
};

export default AdminSignIn;