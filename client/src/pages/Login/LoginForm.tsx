import React, { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Button from "../../components/Button/Button";
import { useNavigate } from "react-router-dom";
import { useStore } from "zustand";
import { useUserStore } from "../../store/store";
import Input from "../../components/Input/Input";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(8, { message: "Password must be at least 8 characters" }),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const setUser = useUserStore((state)=>state.setUser);
  const setAuthenticated = useUserStore((state) => state.setAuthenticated)
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });

  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);


  // TEMP ONLY
  const navigate = useNavigate();

  const onSubmit = async (data: LoginFormData) => {
    setLoading(true);
    setServerError(null);
    try {
      const response = await axios.post(import.meta.env.VITE_BACKEND_URL+"/api/login/", data);
      if (response.status === 200) {
        // console.log(response.data.user.full_name)
        setUser(response.data.user.full_name)
        setAuthenticated(true);
        // Handle redirect or auth here
        navigate("/dashboard")
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || "Incorrect Username or Password";
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
   <div className="flex flex-col lg:flex-row min-h-screen w-full md:p-10 bg-[#5757c2]">
  {/* Left: Landing Section */}
  <div className="hidden w-full lg:w-[75%] bg-[#efeffe] lg:rounded-l-2xl sm:flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10">
    <h1 className=" hidden md:block text-4xl sm:text-5xl font-bold text-[#45456e] leading-tight mb-6 sm:mb-10">
      Unlock Your Financial Future
    </h1>
    <h2 className="hidden md:block text-2xl sm:text-4xl font-bold text-[#45456e] leading-tight mb-6 sm:mb-10">
      Smart AI-Powered Loan Approval Prediction
    </h2>
    {/* <div className="hidden md:block mt-10 sm:mt-20 text-base sm:text-xl font-bold text-[#45456e]">
      Razor API
    </div> */}
  </div>

  {/* Right: Login Form */}
  <div className=" h-[100vh] md:h-auto px-5 sm:px-0 w-full lg:w-[25%] bg-[#dbdbf1] flex items-center justify-center lg:rounded-r-3xl font-roboto-slab text-gray-500 font-medium py-10 sm:py-0">
    <div className="sm:ml-50 lg:ml-[-30%]  ml-0 w-full max-w-md flex flex-col  bg-white px-6 sm:px-8 py-8 sm:py-10 shadow-2xl rounded-3xl">
      <h2 className="mb-1 text-lg sm:text-xl">Welcome to APLAP! 👋</h2>
      <p className="text-xs sm:text-sm mb-6">Please sign in to your account to get started!</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Email */}

          <Input register={register} errors={errors} type={"string"} id="email" label={"Email"} serverError={serverError}/>
        {/* Password */}
        <div className=" mt-8">
          <label htmlFor="password" className="flex text-sm justify-between">
            <span>Password</span>
            <span className="text-[#5757c2] cursor-pointer hover:underline text-xs sm:text-sm">
              Forgot Password?
            </span>
          </label>
          <input
            id="loginpassword"
            type="password"
            autoComplete="current-password"
            {...register("password")}
            className={
              `${serverError ? "border-red-500" : "border-gray-300"}
              mt-1 w-full rounded border p-2 focus:outline-none focus:ring-2 ${
              errors.password
                ? "border-red-500 focus:ring-red-200"
                : "border-gray-300 focus:ring-blue-400"
            }`}
            disabled={loading}
          />
          {errors.password && <p className="text-sm text-red-600">{errors.password.message}</p>}
        </div>

        {/* Remember Me */}
        <div className="flex items-center my-8">
          <input type="checkbox" id="remember" className="mr-2" />
          <label htmlFor="remember" className="text-sm">Remember Me</label>
        </div>

        {/* Submit */}
          <Button 
          loading={loading} 
          loading_text={ "Logging in..."} 
          text={"Log In"}
          color={"#5757c2"}
          />


        {/* Server error */}
        {serverError && <p className="text-center text-md mt-3 text-red-600 ">{serverError}</p>}
      </form>

      <div className="mt-6 text-center text-sm text-gray-600">
        New here?{" "}
        <a href="/signup" className="text-[#5757c2] hover:underline">
          Create an account!
        </a>
      </div>
    </div>
  </div>
</div>

  );
}
