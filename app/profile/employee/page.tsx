"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import employeeService from "@/lib/employeeService";

import {
  Phone,
  Building2,
  CircleArrowLeft,
  Upload,
  IdCardLanyard,
  CalendarDays,
  Mars,
  House,
  SquareUser,
  Building,
  FileBadge2,
  ClipboardList,
  FileText,
} from "lucide-react";

export default function EmployeeProfilePage() {
  const [formData, setFormData] = useState<any>(null);
  const [initialData, setInitialData] = useState<any>(null);

  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [selectedPhotoName, setSelectedPhotoName] = useState("");

  const [passwordData, setPasswordData] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  // Load data from API
  useEffect(() => {
    async function fetchProfile() {
      try {
        const data = await employeeService.getEmployeeProfile();

        setFormData(data);
        setInitialData(data);
      } catch (err) {
        console.error("Gagal load profile:", err);
      }
    }

    fetchProfile();
  }, []);

  // Loading state
  if (!formData) {
    return <p className="p-6">Loading profile...</p>;
  }

  // Handle input change
  const handleChange = (field: string, value: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Handle Password Form Update
  const handlePasswordChange = (field: string, value: string) => {
    setPasswordData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ==== SAVE PROFILE (CARA 1) ====
  const handleSaveProfile = async () => {
    if (!formData || !initialData) return;

    const changes: any = {};

    // Detect text changes
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== initialData[key]) {
        changes[key] = formData[key];
      }
    });

    // Tambah file jika ada
    if (selectedPhoto) {
      changes.photo = selectedPhoto;
    }

    if (Object.keys(changes).length === 0) {
      alert("Tidak ada perubahan pada profile.");
      return;
    }

    try {
      await employeeService.updateSelf(changes);

      // Cara 1 → Fetch ulang profile agar foto baru langsung muncul
      const updatedProfile = await employeeService.getEmployeeProfile();
      setFormData(updatedProfile);
      setInitialData(updatedProfile);

      alert("Profile updated!");
    } catch (err) {
      console.error("Error update profile:", err);
      alert("Gagal update profile.");
    }
  };

  const handleChangePassword = async (e: any) => {
    e.preventDefault();
  
    const { current, new: newPass, confirm } = passwordData;
  
    if (!current || !newPass || !confirm) {
      alert("Semua field harus diisi.");
      return;
    }
  
    if (newPass !== confirm) {
      alert("Konfirmasi password tidak sesuai.");
      return;
    }
  
    try {
      await employeeService.changePassword({
        currentPassword: current,
        newPassword: newPass,
      });
  
      alert("Password updated!");
      setPasswordData({ current: "", new: "", confirm: "" });
    } catch (err) {
      console.error("Password change error:", err);
      alert("Gagal mengubah password.");
    }
  };
  

  return (
    <div className="flex flex-col h-full bg-gray-100 overflow-y-auto">
      {/* Header */}
      <header className="flex items-center bg-gradient-to-b from-blue-500 to-blue-900 text-white px-6 py-4">
        <Link href="/dashboard/employee" className="flex items-center">
          <CircleArrowLeft className="w-6 h-6 mr-2 text-white" />
        </Link>
        <h1 className="text-xl font-semibold text-white">My Profile</h1>
      </header>

      {/* Content */}
      <div className="p-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* LEFT SECTION */}
          <div className="md:col-span-2 space-y-6">
            {/* Edit Profile */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-red-600 mb-4">
                Edit Profile
              </h2>

              <div className="space-y-4">
                {[
                  { label: "Employee ID", key: "employee_id" },
                  { label: "Full Name", key: "full_name" },
                  { label: "Email", key: "email" },
                  { label: "Phone Number", key: "phone" },
                  { label: "Date of Birth", key: "dob" },
                  { label: "NIK", key: "nik" },
                  { label: "Gender", key: "gender" },
                  { label: "Address", key: "address" },
                  { label: "Position", key: "position" },
                  { label: "Department", key: "department" },
                  { label: "Promotion History", key: "promotion_history" },
                  { label: "Status", key: "status" },
                  { label: "Company", key: "company" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="text-sm font-semibold block mb-1">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={formData[field.key] ?? ""}
                      onChange={(e) =>
                        handleChange(field.key, e.target.value)
                      }
                      className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                ))}

                {/* Upload Photo */}
                <div>
                  <label className="text-sm font-semibold block mb-1">
                    Profile Photo
                  </label>

                  {selectedPhotoName && (
                    <p className="text-sm mb-1 text-gray-700">
                      File: <b>{selectedPhotoName}</b>
                    </p>
                  )}

                  <label
                    htmlFor="photo-upload"
                    className="flex items-center space-x-2 bg-blue-600 text-white text-sm px-3 py-2 rounded cursor-pointer hover:bg-blue-700 transition w-fit"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Photo</span>
                  </label>

                  <input
                    id="photo-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        setSelectedPhoto(file);
                        setSelectedPhotoName(file.name);
                      }
                    }}
                  />
                </div>
              </div>

              {/* Save Changes Button */}
              <button
                type="button"
                onClick={handleSaveProfile}
                className="mt-4 w-full bg-gradient-to-r from-blue-700 to-blue-500 text-white py-3 rounded font-semibold hover:opacity-90 transition"
              >
                Save Profile
              </button>
            </div>

            {/* Change Password */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-red-600 mb-4">
                Change Password
              </h2>

              <form className="space-y-4" onSubmit={handleChangePassword}>
                <div>
                  <label className="text-sm font-semibold block mb-1">
                    Current Password <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordData.current}
                    onChange={(e) =>
                      handlePasswordChange("current", e.target.value)
                    }
                    className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-1">
                    New Password <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordData.new}
                    onChange={(e) =>
                      handlePasswordChange("new", e.target.value)
                    }
                    className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold block mb-1">
                    Confirm Password <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordData.confirm}
                    onChange={(e) =>
                      handlePasswordChange("confirm", e.target.value)
                    }
                    className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
              src={
                formData?.photo_url
                  ? `http://localhost:8000${formData.photo_url}`
                  : "/profile.jpg"
              }
              alt="Employee Photo"
              width={100}
              height={100}
              className="rounded-full object-cover"
            />
              <h3 className="font-semibold text-lg">{formData.full_name}</h3>
              <p className="text-sm text-gray-600">{formData.email}</p>
              <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-3 py-1 rounded-full">
                EMPLOYEE
              </span>
            </div>

            <div className="border-t mt-4 pt-4 text-left space-y-2">
              {[
                {
                  icon: (
                    <IdCardLanyard className="w-4 h-4 mr-2 text-blue-600" />
                  ),
                  label: "Employee ID",
                  key: "employee_id",
                },
                {
                  icon: <Phone className="w-4 h-4 mr-2 text-blue-600" />,
                  label: "Phone Number",
                  key: "phone",
                },
                {
                  icon: (
                    <CalendarDays className="w-4 h-4 mr-2 text-blue-600" />
                  ),
                  label: "Date of Birth",
                  key: "dob",
                },
                {
                  icon: <FileText className="w-4 h-4 mr-2 text-blue-600" />,
                  label: "NIK",
                  key: "nik",
                },
                {
                  icon: <Mars className="w-4 h-4 mr-2 text-blue-600" />,
                  label: "Gender",
                  key: "gender",
                },
                {
                  icon: <House className="w-4 h-4 mr-2 text-blue-600" />,
                  label: "Address",
                  key: "address",
                },
                {
                  icon: <SquareUser className="w-4 h-4 mr-2 text-blue-600" />,
                  label: "Position",
                  key: "position",
                },
                {
                  icon: <Building className="w-4 h-4 mr-2 text-blue-600" />,
                  label: "Department",
                  key: "department",
                },
                {
                  icon: (
                    <FileBadge2 className="w-4 h-4 mr-2 text-blue-600" />
                  ),
                  label: "Promotion History",
                  key: "promotion_history",
                },
                {
                  icon: (
                    <ClipboardList className="w-4 h-4 mr-2 text-blue-600" />
                  ),
                  label: "Status",
                  key: "status",
                },
                {
                  icon: <Building2 className="w-4 h-4 mr-2 text-blue-600" />,
                  label: "Company",
                  key: "company",
                },
              ].map((item) => (
                <div key={item.key}>
                  <p className="font-semibold text-sm flex items-center text-gray-800">
                    {item.icon}
                    {item.label}
                  </p>
                  <p className="text-gray-700 text-sm ml-6">
                    {formData[item.key] || "-"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
