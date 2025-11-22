// SignupForm.js
import  { useState } from "react";
import "./Signup.css"; // external CSS
import { useNavigate } from "react-router-dom";


import handleSubmitService from "../../services/SignupService";




 function SignupForm() {
  const [userData, setuserData] = useState({
    username: "",
    address: "",
    email: "",
    password: "",
    phone: "",
  });
const navigate = useNavigate()
  function handleChange(e){
setuserData({
  ...userData,
  [e.target.name]:e.target.value
})
  }

  async function handleSubmit(e) {
      e.preventDefault();
      await handleSubmitService(userData,navigate)
    
  }

  return (
    <div className="signup-container">
      <h3>Signup Form</h3>

      <form onSubmit={handleSubmit} >
        <label>Username</label>
        <input
          type="text"
          name="username"
          placeholder="Enter username"
         value={userData.username}
        onChange={handleChange}
          required
        />

        <label>Address</label>
        <input
          type="text"
          name="address"
          placeholder="Enter address"
         value={userData.address}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
         value={userData.email}
               onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={userData.password}
                onChange={handleChange}
          required
        />

        <label>Phone</label>
        <input
          type="number"
          name="phone"
          placeholder="Enter phone number"
        value={userData.phone}
              onChange={handleChange}
          required
        />

        <button type="submit">Signup</button>
      </form>
    </div>
  );
}

export default SignupForm;