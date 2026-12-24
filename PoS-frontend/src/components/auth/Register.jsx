import React, { useState } from "react";
import { register } from "../../https";
import { useMutation } from "@tanstack/react-query";
import { enqueueSnackbar } from "notistack";

const Register = ({ setIsRegister }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "",
  });

  const [passwordError, setPasswordError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const handleRoleSelection = (selectedRole) => {
    setFormData({ ...formData, role: selectedRole });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "name") {
      if (!/^[A-Za-z\s]*$/.test(value)) {
        return;
      }
    }

    if (name === "phone") {
      if (!/^\d{0,10}$/.test(value)) {
        return;
      }

      if (value.length > 0 && !/^[6-9]/.test(value)) {
        setPhoneError("Mobile number must start with 6, 7, 8, or 9");
      } else if (value.length > 0 && value.length < 10) {
        setPhoneError("Mobile number must be exactly 10 digits");
      } else {
        setPhoneError("");
      }
    }

    setFormData({
      ...formData,
      [name]: value,
    });

    if (name === "password") {
      const passwordRegex =
        /^(?=(?:.*\d){3,})(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

      if (!passwordRegex.test(value)) {
        setPasswordError(
          "Must be 8+ chars with 3 digits & 1 special character"
        );
      } else {
        setPasswordError("");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const indianPhoneRegex = /^[6-9]\d{9}$/;
    if (!indianPhoneRegex.test(formData.phone)) {
      setPhoneError("Enter a valid 10-digit Indian mobile number");
      return;
    }

    if (passwordError) {
      return;
    }

    registerMutation.mutate(formData);
  };

  const registerMutation = useMutation({
    mutationFn: (reqData) => register(reqData),
    onSuccess: (res) => {
      const { data } = res;
      enqueueSnackbar(data.message, { variant: "success" });
      setFormData({
        name: "",
        email: "",
        phone: "",
        password: "",
        role: "",
      });

      setTimeout(() => {
        setIsRegister(false);
      }, 1500);
    },
    onError: (error) => {
      const { response } = error;
      const message = response.data.message;
      enqueueSnackbar(message, { variant: "error" });
    },
  });

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name & Phone side by side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[#ababab] mb-1.5 text-sm font-medium">
              Employee Name
            </label>
            <div className="flex items-center rounded-lg py-3 px-4 bg-[#1f1f1f]/90 border border-white/10 focus-within:border-yellow-400/70 transition-colors">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Full name"
                className="bg-transparent flex-1 text-white text-sm focus:outline-none w-full"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[#ababab] mb-1.5 text-sm font-medium">
              Phone Number
            </label>
            <div className="flex items-center rounded-lg py-3 px-4 bg-[#1f1f1f]/90 border border-white/10 focus-within:border-yellow-400/70 transition-colors">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10-digit number"
                maxLength={10}
                className="bg-transparent flex-1 text-white text-sm focus:outline-none w-full"
                required
              />
            </div>
            {phoneError && (
              <p className="text-red-400 text-xs mt-1">{phoneError}</p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-[#ababab] mb-1.5 text-sm font-medium">
            Employee Email
          </label>
          <div className="flex items-center rounded-lg py-3 px-4 bg-[#1f1f1f]/90 border border-white/10 focus-within:border-yellow-400/70 transition-colors">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter employee email"
              className="bg-transparent flex-1 text-white text-sm focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-[#ababab] mb-1.5 text-sm font-medium">
            Password
          </label>
          <div className="flex items-center rounded-lg py-3 px-4 bg-[#1f1f1f]/90 border border-white/10 focus-within:border-yellow-400/70 transition-colors">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="bg-transparent flex-1 text-white text-sm focus:outline-none"
              required
            />
          </div>
          {passwordError && (
            <p className="text-red-400 text-xs mt-1">{passwordError}</p>
          )}
        </div>

        {/* Role Selection */}
        <div>
          <label className="block text-[#ababab] mb-1.5 text-sm font-medium">
            Choose your role
          </label>
          <div className="grid grid-cols-2 gap-3">
            {["Waiter", "Admin"].map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => handleRoleSelection(role)}
                className={`py-2.5 rounded-lg text-sm font-semibold border transition-all ${
                  formData.role === role
                    ? "bg-yellow-400 text-gray-900 border-yellow-400 shadow-md shadow-yellow-400/20"
                    : "bg-[#1f1f1f]/90 text-[#ababab] border-white/10 hover:border-white/30 hover:text-white"
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg mt-2 py-3 text-base bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold transition-colors shadow-lg shadow-yellow-400/15"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Register;