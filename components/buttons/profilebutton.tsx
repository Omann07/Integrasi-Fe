"use client";

import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

export default function ProfileButton() {
  const router = useRouter();

  const goToProfile = () => {
    const userData = Cookies.get("user");

    if (!userData) {
      router.push("/profile");
      return;
    }

    const user = JSON.parse(userData);

    if (user.role === "ADMIN") {
      router.push("/profile/admin");
    } else if (user.role === "EMPLOYEE") {
      router.push("/profile/employee");
    } else {
      router.push("/profile");
    }
  };

  return (
    <button
      onClick={goToProfile}
      className="w-full text-center px-4 py-2 bg-gray-100 text-gray-800 hover:bg-gray-200"
    >
      My Profile
    </button>
  );
}
