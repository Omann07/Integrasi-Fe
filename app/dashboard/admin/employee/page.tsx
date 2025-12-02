"use client";

import Navbar from "@/components/navbar";
import Sidebar from "@/components/sidebaradmin";
import { Eye, Edit, Trash, CirclePlus, CircleArrowLeft, Pencil } from "lucide-react";
import { useState, useEffect } from "react";
import EmployeeService from "@/lib/employeeService";
import type { Employee } from "@/lib/employeeService";
import Image from "next/image";

export default function EmployeePage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [editEmployee, setEditEmployee] = useState<Employee | null>(null);
  const [deleteEmployee, setDeleteEmployee] = useState<Employee | null>(null);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    const res = await EmployeeService.getEmployees();

    const mapped = res.data.map((e: any) => ({
      id: e.id,
      full_name: e.fullName,
      nik: e.nik,
      gender: e.gender,
      mobile_number: e.mobileNumber,
      department: e.department,
      position: e.position,
      photo_url: e.photo ? `/uploads/photoEmployee/${e.photo}` : null
    }));

    setEmployees(mapped);
  };

  const handleDelete = async () => {
    try {
      await EmployeeService.deleteEmployee(deleteEmployee!.id);
      setEmployees(prev => prev.filter(e => e.id !== deleteEmployee!.id));
      setDeleteEmployee(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveChanges = async () => {
    try {
      const payload = {
        fullName: editEmployee!.full_name,
        nik: editEmployee!.nik,
        gender: editEmployee!.gender,
        mobileNumber: editEmployee!.mobile_number,
        department: editEmployee!.department,
        position: editEmployee!.position,
      };

      await EmployeeService.updateEmployee(editEmployee!.id, payload);

      setEmployees(prev =>
        prev.map(e => (e.id === editEmployee!.id ? editEmployee! : e))
      );

      setEditEmployee(null);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <div className="p-6 overflow-y-auto">
          <div className="bg-white border rounded-lg shadow-md">

            <div className="flex justify-between items-center px-5 py-4 border-b">
              <h2 className="text-lg font-semibold">All Employee Information</h2>
              <button className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-md">
                <CirclePlus className="mr-2 w-4 h-4" /> Add Data
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-[#123E73] text-white text-center font-semibold">
                    <th className="p-3 border">No.</th>
                    <th className="p-3 border">Full Name</th>
                    <th className="p-3 border">NIK</th>
                    <th className="p-3 border">Gender</th>
                    <th className="p-3 border">Mobile Number</th>
                    <th className="p-3 border">Department</th>
                    <th className="p-3 border">Position</th>
                    <th className="p-3 border">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {employees.map((emp, index) => (
                    <tr key={emp.id} className="border text-center">
                      <td className="p-3 border">{index + 1}</td>
                      <td className="p-3 border">{emp.full_name}</td>
                      <td className="p-3 border">{emp.nik}</td>
                      <td className="p-3 border">{emp.gender}</td>
                      <td className="p-3 border">{emp.mobile_number}</td>
                      <td className="p-3 border">{emp.department}</td>
                      <td className="p-3 border">{emp.position}</td>
                      <td className="p-3 flex justify-center gap-2 border">
                        <button
                          onClick={() => setSelectedEmployee(emp)}
                          className="bg-sky-500 p-2 rounded text-white"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditEmployee(emp)}
                          className="bg-green-600 p-2 rounded text-white"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteEmployee(emp)}
                          className="bg-red-600 p-2 rounded text-white"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </div>
        </div>

        {/* VIEW MODAL */}
        {selectedEmployee && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto relative">
              <div className="relative mb-4 flex justify-center items-center">
                <button
                  onClick={() => setSelectedEmployee(null)}
                  className="absolute left-0 text-gray-700 hover:text-gray-900"
                >
                  <CircleArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-lg font-semibold text-gray-900 text-center">
                  View Profile
                </h2>
              </div>

              <div className="flex justify-center mb-5">
                <Image
                  src={selectedEmployee.photo_url ? `http://localhost:8000${selectedEmployee.photo_url}`
                  : "/profile.jpg"}
                  alt="Profile Picture"
                  width={90}
                  height={90}
                  className="rounded-full border border-gray-300 object-cover"
                />
              </div>

              <div className="space-y-4">
                {[
                  { label: "Full Name", value: selectedEmployee.full_name },
                  { label: "NIK", value: selectedEmployee.nik },
                  { label: "Gender", value: selectedEmployee.gender },
                  { label: "Mobile Number", value: selectedEmployee.mobile_number },
                  { label: "Department", value: selectedEmployee.department },
                  { label: "Position", value: selectedEmployee.position },
                ].map((item, idx) => (
                  <div key={idx}>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">
                      {item.label}
                    </label>
                    <input
                      type="text"
                      value={item.value}
                      readOnly
                      className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* EDIT MODAL */}
        {editEmployee && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto relative">
              <div className="relative mb-4 flex justify-center items-center">
                <button
                  onClick={() => setEditEmployee(null)}
                  className="absolute left-0 text-gray-700 hover:text-gray-900"
                >
                  <CircleArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-lg font-semibold text-gray-900 text-center">
                  Edit Profile
                </h2>
              </div>

              <div className="flex justify-center mb-5">
              <Image
                src={
                  editEmployee.photo_url
                    ? `http://localhost:8000${editEmployee.photo_url}`
                    : "/avatar.png"
                }
                alt="Profile Picture"
                width={90}
                height={90}
                className="rounded-full border object-cover"
              />
              </div>

              <div className="space-y-4">
                {[
                  { key: "full_name", label: "Full Name" },
                  { key: "nik", label: "NIK" },
                  { key: "gender", label: "Gender" },
                  { key: "mobile_number", label: "Mobile Number" },
                  { key: "department", label: "Department" },
                  { key: "position", label: "Position" },
                ].map((item, idx) => (
                  <div key={idx}>
                    <label className="block text-sm font-semibold mb-1">
                      {item.label}
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={editEmployee[item.key] ?? ""}
                        onChange={(e) =>
                          setEditEmployee({
                            ...editEmployee,
                            [item.key]: e.target.value,
                          })
                        }
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm pr-8"
                      />
                      <Pencil className="w-4 h-4 text-gray-400 absolute right-3 top-3" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end mt-6">
                <button
                  onClick={handleSaveChanges}
                  className="px-5 py-2 bg-[#123E73] text-white rounded-md font-semibold"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* DELETE MODAL */}
        {deleteEmployee && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-xl w-[350px] p-6 text-center">
              <h3 className="text-lg font-semibold mb-6 text-gray-900">
                Delete This Data?
              </h3>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => setDeleteEmployee(null)}
                  className="px-5 py-2 border rounded-md text-gray-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDelete}
                  className="px-5 py-2 bg-red-600 text-white rounded-md font-semibold"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
