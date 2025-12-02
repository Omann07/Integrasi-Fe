"use client";

import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function MyCompanyButton() {
  const router = useRouter();

  const goToCompany = () => {
    const userData = Cookies.get("user");
    if (!userData) {
      router.push("/login");
      return;
    }

    const user = JSON.parse(userData);

    if (user.role === "ADMIN") {
      router.push("/company/admin");
    } else {
      router.push("/company/employee"); 
    }
  };

  return (
    <button
      onClick={goToCompany}
      className="w-full text-center px-4 py-2 bg-gray-100 text-gray-800 hover:bg-gray-200"
    >
      My Company
    </button>
  );
}
