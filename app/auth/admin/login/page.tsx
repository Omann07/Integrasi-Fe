"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import authService from "@/lib/authService";

export default function AdminLoginPage() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
    setError("");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await authService.loginAdmin({
        email: formData.email,
        password: formData.password,
      });

      const user = response.user;
      if (!user) {
        setError("User not found");
        return;
      }

      console.log("✅ Login Success:", user.role);

      if (user.role === "SUPERADMIN") {
        router.push("/dashboard/superadmin");
      } else if (user.role === "ADMIN") {
        router.push("/dashboard/admin");
      } else {
        router.push("/dashboard/employee");
      }

    } catch (err: any) {
      console.error("❌ Login Error:", err);
      setError(err.response?.data?.message || "Login failed!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-b from-blue-500 to-blue-900 items-center justify-center"></div>

      {/* Right side */}
      <div className="flex flex-col w-full md:w-1/2 p-8 md:p-16 bg-white relative">
        
        {/* Logo */}
        <div className="mb-6 flex items-center space-x-2">
          <Image src="/logo.png" alt="HRIS Logo" width={80} height={80} />
        </div>

        {/* Title */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-red-700 mb-2">Sign In</h2>
          <p className="text-gray-600 mb-6">
            Welcome back to HRIS cmlabs!
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="admin@example.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              required
              className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter Your Password"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
              required
              className="w-full p-3 border rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Remember Me + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                disabled={loading}
                className="h-4 w-4"
              />
              <span>Remember Me</span>
            </label>
            <Link
              href="/auth/admin/forgot-password"
              className="text-red-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold ${
              loading ? "opacity-50 cursor-not-allowed" : "hover:opacity-90"
            }`}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        {/* Sign Up link */}
        <p className="mt-4 text-center text-sm">
          Don't have an account?{" "}
          <Link
            href="/auth/admin/signup"
            className="text-blue-600 hover:underline"
          >
            Sign Up here
          </Link>
        </p>
      </div>
    </div>
  );
}
