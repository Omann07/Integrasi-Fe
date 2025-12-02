"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import adminService from "@/lib/adminService";

import { 
  CircleArrowLeft, 
  ClipboardList, 
  Building2 
} from "lucide-react";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [form, setForm] = useState({ name: "", email: "" });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  // ============================
  // LOAD ADMIN PROFILE
  // ============================
  useEffect(() => {
    async function loadProfile() {
      try {
        const data = await adminService.getProfile();
        setProfile(data);
        setForm({
          name: data.name || "",
          email: data.email || "",
        });
      } catch (err) {
        console.error("Gagal load profile:", err);
      }
    }
    loadProfile();
  }, []);

  if (!profile) return <p className="p-6">Loading...</p>;

  // ============================
  // FORM INPUT HANDLER
  // ============================
  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handlePasswordChange = (field: string, value: string) => {
    setPasswordForm((prev) => ({ ...prev, [field]: value }));
  };

  // ============================
  // UPDATE PROFILE
  // ============================
  const handleUpdateProfile = async () => {
    try {
      await adminService.updateProfile(form);

      const newData = await adminService.getProfile();
      setProfile(newData);

      alert("Profile updated!");
    } catch (err) {
      console.error("Gagal update profile:", err);
      alert("Failed update profile");
    }
  };

  // ============================
  // CHANGE PASSWORD
  // ============================
  const handleChangePassword = async (e: any) => {
    e.preventDefault();

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert("Password confirmation does not match!");
      return;
    }

    try {
      await adminService.changePassword(passwordForm);

      alert("Password updated!");

      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

    } catch (err) {
      console.error("Gagal ubah password:", err);
      alert("Failed change password");
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-100 overflow-y-auto">

      {/* HEADER */}
      <header className="flex items-center bg-gradient-to-b from-blue-500 to-blue-900 text-white px-6 py-4">
        <Link href="/dashboard/admin" className="flex items-center">
          <CircleArrowLeft className="w-6 h-6 mr-2 text-white" />
        </Link>
        <h1 className="text-xl font-semibold text-white">My Profile</h1>
      </header>

      {/* CONTENT */}
      <div className="p-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* LEFT SECTION */}
          <div className="md:col-span-2 space-y-6">

            {/* EDIT PROFILE */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-red-600 mb-4">Edit Profile</h2>

              <div className="space-y-4">

                {/* Name */}
                <div>
                  <label className="text-sm font-semibold block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-sm font-semibold block mb-1">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Status (readonly) */}
                <div>
                  <label className="text-sm font-semibold block mb-1">Status</label>
                  <input
                    type="text"
                    value="Active"
                    disabled
                    className="w-full border rounded px-3 py-2 bg-gray-200"
                  />
                </div>

                {/* Company (readonly) */}
                <div>
                  <label className="text-sm font-semibold block mb-1">Company</label>
                  <input
                    type="text"
                    value={profile.company?.companyName || "-"}
                    disabled
                    className="w-full border rounded px-3 py-2 bg-gray-200"
                  />
                </div>

              </div>

              <button
                onClick={handleUpdateProfile}
                className="mt-4 w-full bg-gradient-to-r from-blue-700 to-blue-500 text-white py-3 rounded font-semibold hover:opacity-90 transition"
              >
                Save Profile
              </button>
            </div>

            {/* CHANGE PASSWORD */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-red-600 mb-4">Change Password</h2>

              <form className="space-y-4" onSubmit={handleChangePassword}>

                <div>
                  <label className="text-sm font-semibold block mb-1">Current Password *</label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) => handlePasswordChange("currentPassword", e.target.value)}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-1">New Password *</label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) => handlePasswordChange("newPassword", e.target.value)}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-1">Confirm Password *</label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) => handlePasswordChange("confirmPassword", e.target.value)}
                    className="w-full border rounded px-3 py-2"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white py-3 rounded font-semibold hover:opacity-90 transition"
                >
                  Save Password
                </button>

              </form>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="flex flex-col items-center space-y-3">
              <Image
                src="/profile.jpg"
                alt="Admin Profile"
                width={100}
                height={100}
                className="rounded-full object-cover"
              />
              <h3 className="font-semibold text-lg">{profile.name}</h3>
              <p className="text-sm text-gray-600">{profile.email}</p>
              <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full">
                {profile.role}
              </span>
            </div>

            <div className="border-t mt-4 pt-4 text-left space-y-2">

              <div>
                <p className="font-semibold text-sm flex items-center text-gray-800">
                  <ClipboardList className="w-4 h-4 mr-2 text-blue-600" />
                  Status
                </p>
                <p className="text-gray-700 text-sm ml-6">Active</p>
              </div>

              <div>
                <p className="font-semibold text-sm flex items-center text-gray-800">
                  <Building2 className="w-4 h-4 mr-2 text-blue-600" />
                  Company
                </p>
                <p className="text-gray-700 text-sm ml-6">
                  {profile.company?.companyName || "-"}
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
