"use client";

import { useRouter } from "next/navigation";
import authService from "@/lib/authService";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await authService.logout();
    router.push("/");
  };

  return (
    <button
      onClick={handleLogout}
      className="w-full text-center px-4 py-2 bg-red-500 text-white font-semibold hover:bg-red-600"
    >
      Logout
    </button>
  );
}
