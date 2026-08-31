import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash, FaSpinner } from "react-icons/fa";
import { toast } from "react-toastify";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

 

const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  role: "user",
});

const [loading, setLoading] = useState(false);

const [showPassword, setShowPassword] = useState(false);

const [showConfirmPassword, setShowConfirmPassword] =
  useState(false);

  const [message, setMessage] = useState("");

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
 const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.name ||
    !formData.email ||
    !formData.phone ||
    !formData.password ||
    !formData.confirmPassword
  ) {
    toast.error("Please fill all fields");
    return;
  }

  if (formData.password.length < 6) {
    toast.error("Password must contain at least 6 characters");
    return;
  }

  if (formData.password !== formData.confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  try {

    setLoading(true);

    const response = await axios.post(
      "https://findpg-vub8.onrender.com/api/auth/register",
      {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: formData.role,
      }
    );

    toast.success(response.data.message);

    setFormData({
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "user",
    });

    setTimeout(() => {
      navigate("/login");
    }, 1500);

  } catch (error) {

    if (error.response) {
      toast.error(error.response.data.message);
    } else {
      toast.error("Something went wrong");
    }

  } finally {

    setLoading(false);

  }
};

  return (
    <div className="register-container">

      <div className="register-card">

        <h1>Create Account</h1>

        <p>Register to continue using PG Finder</p>

        

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="text"
            placeholder="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />

          <div className="password-box">

<input
type={showPassword ? "text" : "password"}
placeholder="Password"
name="password"
value={formData.password}
onChange={handleChange}
/>

<span
className="password-icon"
onClick={() =>
setShowPassword(!showPassword)
}
>

{showPassword ?

<FaEyeSlash />

:

<FaEye />

}

</span>

</div>
<div className="password-box">

<input
type={showConfirmPassword ? "text" : "password"}
placeholder="Confirm Password"
name="confirmPassword"
value={formData.confirmPassword}
onChange={handleChange}
/>

<span
className="password-icon"
onClick={() =>
setShowConfirmPassword(
!showConfirmPassword
)
}
>

{showConfirmPassword ?

<FaEyeSlash />

:

<FaEye />

}

</span>

</div>

          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="user">User</option>
            <option value="owner">Owner</option>
          </select>

          <button
type="submit"
className="register-btn"
disabled={loading}
>

{loading ?

<>

<FaSpinner className="spinner"/>

&nbsp;

Registering...

</>

:

"Register"

}

</button>

        </form>

        <p className="login-link">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

      </div>

    </div>
  );
}

export default Register;