import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { login } from "../../https/index";
import { enqueueSnackbar } from "notistack";
import { useDispatch } from "react-redux";
import { setUser } from "../../redux/slices/userSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handlechange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate(formData);
  };

  const loginMutation = useMutation({
    mutationFn: (reqData) => login(reqData),
    onSuccess: (res) => {
      const { data } = res;
      console.log(data);
      const { _id, name, email, phone, role } = data.data;
      dispatch(setUser({ _id, name, email, phone, role }));
      navigate("/");
    },
    onError: (error) => {
      const { response } = error;
      enqueueSnackbar(response.data.message, { variant: "error" });
    },
  });

  return (
    <div>
      <form onSubmit={handlesubmit}>
        <div>
          <label className="block text-[#ababab] mb-2 mt-2 text-lg font-medium">
            Employee Email:
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]/90 border border-white/10">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handlechange}
              placeholder="Enter Employee Email"
              className="bg-transparent flex-1 text-white focus:outline-none"
              required
            />
          </div>
        </div>
        <div>
          <label className="block text-[#ababab] mb-2 mt-3 text-lg font-medium">
            Password:
          </label>
          <div className="flex items-center rounded-lg p-5 px-4 bg-[#1f1f1f]/90 border border-white/10">
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handlechange}
              placeholder="Enter password"
              className="bg-transparent flex-1 text-white focus:outline-none"
              required
            />
          </div>
        </div>

        {/* Forgot Password Button (UI only) */}
        <div className="flex justify-end mt-2">
          <button
            type="button"
            className="text-sm text-yellow-400 hover:text-yellow-300 font-medium transition-colors"
          >
            Forgot Password?
          </button>
        </div>

        <button
          type="submit"
          className="w-full rounded-lg mt-4 py-3 text-lg bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold transition-colors"
        >
          Sign In
        </button>
      </form>
    </div>
  );
};

export default Login;