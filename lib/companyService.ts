import api from "./api";

class CompanyService {
  getMyCompany() {
    return api.get("/company/show/mycompany");
  }

  createCompany(formData: FormData) {
    return api.post("/company/create", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  }

  updateCompany(formData: FormData) {
    return api.patch("/company/update", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  }

  updateCompanyWithLogo(data: any, file: File) {
    const formData = new FormData();

    formData.append("companyName", data.companyName);
    formData.append("latitude", data.latitude);
    formData.append("longitude", data.longitude);

    formData.append("logo", file);

    return api.patch("/company/update", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  }

  deleteCompany() {
    return api.delete("/company/delete");
  }
}

export default new CompanyService();
