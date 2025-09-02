import { useState } from "react";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa"; 
import logo from "./RGPV_logo.png";  
import bg from "./rgpv_campus_bg.png";  

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative flex justify-center items-center min-h-screen overflow-hidden">
      {/* Background Image without blur */}
<div
  className="absolute inset-0 bg-cover bg-center"
  style={{
    backgroundImage: `url(${bg})`,
  }}
></div>

{/* White overlay with fade effect */}
<div className="absolute inset-0 bg-white opacity-70"></div>


      {/* Sign-in box */}
      <div
        className="relative bg-white shadow-lg p-8 border border-gray-200"
        style={{
          width: "448px",
          height: "676px",
          borderRadius: "8px",
          opacity: 0.89,
        }}
      >
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <img src={logo} alt="Logo" className="w-20 h-20" />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-2">Sign in to your account</h2>
        <p className="text-center text-gray-500 mb-6">
          Welcome back! Please enter your details
        </p>

        {/* Email input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Email Address</label>
          <div className="flex items-center border rounded-md px-3 py-2">
            <FaEnvelope className="text-red-600 mr-2" />
            <input
              type="email"
              placeholder="Enter email address"
              className="flex-1 outline-none"
            />
          </div>
        </div>

        {/* Password input */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <div className="flex items-center border rounded-md px-3 py-2">
            <FaLock className="text-red-600 mr-2" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="flex-1 outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="ml-2 text-gray-600 hover:text-gray-800"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            Enter your password to access your account
          </p>
        </div>

        {/* Options */}
        <div className="flex items-center justify-between mb-4">
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" />
            Remember me
          </label>
          <a href="#" className="text-sm text-red-600 hover:underline">
            Forgot Password ?
          </a>
        </div>

        {/* Sign-in button */}
        <button className="w-full bg-red-700 text-white py-2 rounded-md hover:bg-red-800">
          Sign in
        </button>
      </div>
    </div>
  );
}
 