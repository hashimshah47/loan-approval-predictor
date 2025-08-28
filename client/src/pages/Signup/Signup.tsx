import React, { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import Button from "../../components/Button/Button";

export const signupSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email({ message: "Invalid email address" }),
    password: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" }),
    confirmpassword: z
      .string()
      .min(8, { message: "Password must be at least 8 characters" }),
  })
  .refine((data) => data.password === data.confirmpassword, {
    path: ["confirmpassword"],
    message: "Passwords do not match",
  });

type SignupData = z.infer<typeof signupSchema>;

export default function SignupForm() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupData>({ resolver: zodResolver(signupSchema) });

  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const onSubmit = async (data: SignupData) => {
    setLoading(true);
    setServerError(null);
    try {
      const payload = {
        full_name: data.name,
        email: data.email,
        password: data.password,
      };

      const response = await axios.post(import.meta.env.VITE_BACKEND_URL+"api/register/", payload);
      if (response.status === 200) {
        alert("Login successful");
        // Handle redirect or auth here
      }
    } catch (err: any) {
      const msg = err.response?.data?.message || "Login failed";
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen w-full md:p-10 bg-[#5757c2]">
      {/* Left: Landing Section */}
      <div className="hidden w-[50%] lg:w-[50%] bg-[#efeffe] lg:rounded-l-2xl lg:flex flex-col justify-center px-6 sm:px-10 lg:px-16 py-10"></div>

      {/* Right: Login Form */}
      <div className=" h-[100vh] md:h-auto px-5 sm:px-0 w-full lg:w-[50%] bg-[#dbdbf1] flex items-center  lg:rounded-r-3xl font-roboto-slab text-gray-500 font-medium py-10 sm:py-0">
        <div className="sm:ml-50 lg:ml-[-30%]  ml-0 w-full max-w-md flex flex-col  bg-white px-6 sm:px-8 py-8 sm:py-10 shadow-2xl rounded-3xl">
          <h2 className="mb-1 text-lg sm:text-xl">Welcome to APLAP! 👋</h2>
          <p className="text-xs sm:text-sm mb-6">
            Please create an account to get started!
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}

            <div>
              <label htmlFor="name" className="block text-sm">
                Name
              </label>
              <input
                id="name"
                type="name"
                autoComplete="username"
                {...register("name")}
                className={`mt-1 w-full rounded border p-2 focus:outline-none focus:ring-2 ${
                  errors.name
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-blue-400"
                }`}
                disabled={loading}
              />
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="username"
                {...register("email")}
                className={`mt-1 w-full rounded border p-2 focus:outline-none focus:ring-2 ${
                  errors.email
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-blue-400"
                }`}
                disabled={loading}
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="flex text-sm justify-between"
              >
                <span>Password</span>
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                {...register("password")}
                className={`mt-1 w-full rounded border p-2 focus:outline-none focus:ring-2 ${
                  errors.password
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-blue-400"
                }`}
                disabled={loading}
              />
              {errors.password && (
                <p className="text-sm text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="confirmpassword"
                className="flex text-sm justify-between"
              >
                <span>Confirm Password</span>
              </label>
              <input
                id="confirmpassword"
                type="password"
                autoComplete="current-password"
                {...register("confirmpassword")}
                className={`mt-1 w-full rounded border p-2 focus:outline-none focus:ring-2 ${
                  errors.confirmpassword
                    ? "border-red-500 focus:ring-red-200"
                    : "border-gray-300 focus:ring-blue-400"
                }`}
                disabled={loading}
              />
              {errors.confirmpassword && (
                <p className="text-sm text-red-600">
                  {errors.confirmpassword.message}
                </p>
              )}
            </div>

            {/* Submit */}
            <Button
              loading={loading}
              loading_text={"Creating Account..."}
              text={"Sign Up"}
              color={"#5757c2"}
            />

            {/* Server error */}
            {serverError && (
              <p className="text-center text-sm text-red-600">{serverError}</p>
            )}
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Already a member?{" "}
            <a href="/" className="text-[#5757c2] hover:underline">
              Login here!
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
