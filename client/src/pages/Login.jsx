import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEye, FaEyeSlash, FaSpinner } from "react-icons/fa";
import { toast } from "react-toastify";
import "./Login.css";

function Login() {

  const navigate = useNavigate();

const [formData, setFormData] = useState({
  email: "",
  password: "",
});

const [showPassword, setShowPassword] = useState(false);

const [loading, setLoading] = useState(false);

const [rememberMe, setRememberMe] = useState(false);

  // Handle Input Change
  const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

  // Handle Login
const handleSubmit = async (e) => {
  e.preventDefault();

  if (!formData.email || !formData.password) {
    toast.error("Please fill all fields.");
    return;
  }

  try {

    setLoading(true);

    const response = await axios.post(
      "https://findpg-vub8.onrender.com/api/auth/login",
      formData
    );

    const { token, user, message } = response.data;
    console.log(token);
    console.log(user);

    localStorage.setItem("token", token);

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    toast.success(message);

    setTimeout(() => {

      if (user.role === "admin") {

        navigate("/admin");

      } else if (user.role === "owner") {

        navigate("/owner-dashboard");

      } else {

        navigate("/");

      }

    }, 1500);

  } catch (error) {

    if (error.response) {

      toast.error(error.response.data.message);

    } else {

      toast.error("Something went wrong.");

    }

  } finally {

    setLoading(false);

  }
};

  return (

    <div className="login-container">

      <div className="login-card">

        <h1>Welcome Back</h1>

        <p>Login to continue</p>

        

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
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


            <div className="remember">

                <label>

                <input
                type="checkbox"
                checked={rememberMe}
                onChange={() =>
                setRememberMe(!rememberMe)
                }
                />

                Remember Me

                </label>

                <Link to="#">
                Forgot Password?
                </Link>

            </div>

          <button
            type="submit"
            disabled={loading}
            className="login-btn"
            >

            {
            loading

            ?

            <>

            <FaSpinner className="spinner"/>

            &nbsp;

            Logging In...

            </>

            :

            "Login"

            }

            </button>

        </form>

        <p className="register-link">

          Don't have an account?

          <Link to="/register">
            Register
          </Link>

        </p>

      </div>

    </div>

  );

}

export default Login;