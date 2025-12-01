"use client";
import { useEffect } from "react";

export default function LogoutPage() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("user");
    }
  }, []);

  return (
    <div className="min-h-[60vh] flex justify-center items-center text-xl text-green-600">
      ออกจากระบบเรียบร้อย
    </div>
  );
}
