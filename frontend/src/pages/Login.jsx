import { useState } from "react";
import axios from "axios";

function Login() {
  const [isRegister, setIsRegister] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url = isRegister
        ? "http://localhost:5000/api/auth/register"
        : "http://localhost:5000/api/auth/login";

      const res = await axios.post(url, formData);

      alert(res.data.message);

      console.log(res.data);

    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="container">
      <div className="login-box">

        <h1>{isRegister ? "Register" : "Login"}</h1>

        <form onSubmit={handleSubmit}>

          {isRegister && (
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            onChange={handleChange}
            required
          />

          <button type="submit">
            {isRegister ? "Register" : "Login"}
          </button>

        </form>

        <p onClick={() => setIsRegister(!isRegister)}>

          {isRegister
            ? "Already have account? Login"
            : "Create New Account"}

        </p>

      </div>
    </div>
  );
}

export default Login;