import api from "./api";

export interface AdminProfile {
  id: number;
  name: string;
  email: string;
  role: string;
  company?: {
    id: number;
    companyName: string;
  } | null;
}

class AdminService {
  // GET ADMIN PROFILE
  async getProfile(): Promise<AdminProfile> {
    const res = await api.get("/auth/admin/profile");
    return res.data.user;  // backend return {status: true, user}
  }

  // UPDATE ADMIN PROFILE
  async updateProfile(payload: {
    name?: string;
    email?: string;
    password?: string;
  }) {
    const res = await api.patch("/auth/admin/profile/update", payload);
    return res.data;
  }

  // CHANGE PASSWORD (ADMIN)
  async changePassword(payload: {
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
  }) {
    const res = await api.patch("/auth/admin/change-password", payload);
    return res.data;
  }
  
}

export default new AdminService();
