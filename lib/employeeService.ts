import api from "./api";

export interface EmployeeProfile {
  employee_id: string;
  full_name: string;
  email: string;
  phone: string;
  dob: string;
  nik: string;
  gender: string;
  address: string;
  position: string;
  department: string;
  promotion_history: string;
  status: string;
  company: string;
  photo_url: string | null;
}

export interface Employee {
  id: number;
  full_name: string;
  nik: string;
  gender: string;
  mobile_number: string;
  department: string;
  position: string;
  photo_url: string | null;
}

class EmployeeService {

  async getEmployees(params?: any) {
    const res = await api.get("/employee/show/my-employees", { params });
    return res.data;
  }

  async getEmployeeProfile(): Promise<EmployeeProfile> {
    const res = await api.get("/employee/profile");
    return res.data.data;
  }

  async updateSelf(formData: FormData) {
    const res = await api.patch(
      "/employee/profile/update",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return res.data;
  }

  async changePassword(payload: {
    currentPassword: string;
    newPassword: string;
  }) {
    const res = await api.patch(
      "/auth/employee/change-password",
      payload
    );
    return res.data;
  }

  async updateEmployee(id: number, payload: any) {
    return api.patch(`/employee/update/${id}`, payload);
  }

  async deleteEmployee(id: number) {
    return api.delete(`/employee/delete/${id}`);
  }
}

export default new EmployeeService();
