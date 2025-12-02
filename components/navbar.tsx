"use client";

import { useState, useEffect } from "react";
import { Bell, Search, ChevronDown } from "lucide-react";
import LogoutButton from "@/components/buttons/logoutbutton";
import ProfileButton from "@/components/buttons/profilebutton";
import MyCompanyButton from "@/components/buttons/companybutton";
import employeeService from "@/lib/employeeService";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await employeeService.getEmployeeProfile();
        setProfile(res);
      } catch (err) {
        console.error("Navbar load profile error:", err);
      }
    }
    loadProfile();
  }, []);

  return (
    <div className="flex items-center justify-between px-6 py-2 bg-white shadow border-b">
      <h2 className="text-xl font-bold text-red-600">Dashboard</h2>

      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-sm">
          <input
            type="text"
            placeholder="Search"
            className="w-full border rounded-full pl-8 pr-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <Search className="absolute right-3 top-2 w-4 text-gray-400" />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <Bell className="w-6 h-6 text-gray-600 cursor-pointer" />

        <div className="relative">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center space-x-1 focus:outline-none"
          >
            <img
              src={
                profile?.photo_url
                  ? `http://localhost:8000${profile.photo_url}`
                  : "/profile.png"
              }
              alt="Admin"
              className="w-9 h-9 rounded-full border-2 border-white shadow object-cover"
            />
            <ChevronDown className="w-4 h-4 text-gray-600" />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg border overflow-hidden z-50">
              <ul className="flex flex-col">
                <li>
                  <ProfileButton />
                </li>
                <li>
                  <MyCompanyButton />
                </li>
                <li>
                  <LogoutButton />
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
