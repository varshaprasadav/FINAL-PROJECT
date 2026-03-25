import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import thread from "../assets/images/thread.jpeg";
import { useAuth } from "../context/AuthContext";

const Login = () => {

  const navigate = useNavigate();
  const { login } = useAuth();   

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const user = await login(email, password);

      if (user.role === "admin") {
        navigate("/admin/dashboard");
        return;
      }

      const profileRes = await fetch(`http://localhost:5000/api/profile/${user.userName}`);
      const profileData = await profileRes.json();

if (!profileRes.ok || !profileData) {

  navigate("/createprofile");

} else {

  navigate("/plans");

}
    } catch (err) {
      console.error(err);
      setError(err.message || "Server error");
    }
  };

  return (
    <div className="flex min-h-screen bg-black">

      <div className="w-1/2 flex flex-col justify-center px-28">

        <h1 className="text-white text-6xl font-bold">
          Welcome <br/> Back!
        </h1>

        <p className="text-gray-300 mt-4">
          Please login to your account.
        </p>

        <form onSubmit={handleLogin}>

          <div className="mt-10">
            <label className="text-white text-sm font-semibold">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Email"
              className="w-full mt-2 h-9 rounded-md bg-gray-300 px-3 text-sm outline-none"
              required
            />
          </div>

          <div className="mt-6">
            <label className="text-white text-sm font-semibold">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              className="w-full mt-2 h-9 rounded-md bg-gray-300 px-3 text-sm outline-none"
              required
            /> 
          </div>

          {error && (
            <p className="text-red-500 mt-3">{error}</p>
          )}

          <button className="bg-blue-600 mt-6 h-10 w-full text-white rounded-md">
            Login
          </button>

        </form>

        <p className="text-white mt-4 text-center">
          Don't have an account?
          <Link to="/signup" className="text-green-500 ml-2">
            Register
          </Link>
        </p>

      </div>

      <img src={thread} className="w-1/2 object-cover"/>

    </div>
  );
};

export default Login;