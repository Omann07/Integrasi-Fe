import api from "./api";
import Cookies from "js-cookie";

export interface SignUpData {
  name : string;
  email : string;
  password : string;
}

export interface RegisterResponse {
  message: string;
  user: {
    id: number;
    name: string;
    email: string;
    role: string;
  };
}

export interface ForgotPasswordData{
  email: string;
}

export interface ForgotPasswordResponse{
  status: boolean;
  message: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user?: any;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface EmployeeLoginData {
  employeeCode: string;
  password: string;
}

class AuthService {
  async register(data: SignUpData): Promise<RegisterResponse> {
    const res = await api.post("/auth/register", data);
    return res.data as RegisterResponse;
  }

  async forgotPassword(data: ForgotPasswordData): Promise<ForgotPasswordResponse> {
    const res = await api.post("/auth/forgot-password", data);
    return res.data as ForgotPasswordResponse;
  }

  // ✅ Login Admin sesuai backend
  async loginAdmin(data: LoginData): Promise<LoginResponse> {
    const res = await api.post("/auth/login/admin", data);

    if (res.data.token) {
      Cookies.set("token", res.data.token, { expires: 1 });

      const profile = await this.getAdminProfile();
      Cookies.set("user", JSON.stringify(profile.user), { expires: 1 });

      res.data.user = profile.user;
    }

    return res.data;
  }

  // ✅ Login Employee sesuai backend
  async loginEmployee(data: EmployeeLoginData): Promise<LoginResponse> {
    const res = await api.post("/auth/login/employee", data);

    if (res.data.token) {
      Cookies.set("token", res.data.token, { expires: 1 });
      Cookies.set("user", JSON.stringify(res.data.user), { expires: 1 });
    }    

    return res.data;
  }

  // ✅ Get profile admin / employee
  async getAdminProfile() {
    const res = await api.get("/auth/admin/profile");
    return res.data;
  }

  async getEmployeeProfile() {
    const res = await api.get("/auth/employee/profile");
    return res.data;
  }

  getCurrentUser() {
    const u = Cookies.get("user");
    return u ? JSON.parse(u) : null;
  }

  async logout() {
    await api.post("/auth/logout").catch(() => {});
    Cookies.remove("token");
    Cookies.remove("user");
  }
}

export default new AuthService();
