"use client";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        // ถ้า parse ไม่ได้ก็ไม่ต้องทำอะไร
      }
    }
  }, []);

  const displayName = user?.name || "ผู้ใช้";
  const displayEmail = user?.email || "-";

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center px-2">
      <div className="w-full max-w-sm bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl p-8 mt-14 border border-gray-100 dark:border-gray-800 flex flex-col gap-4 items-center">
        <span className="text-4xl mb-2">👤</span>
        <h2 className="text-xl font-bold text-center">
          สวัสดีคุณ <span className="text-blue-600">{displayName}</span>
        </h2>
        <div className="text-gray-700 dark:text-gray-300 mb-3 text-center text-sm">
          อีเมล: <span className="font-medium">{displayEmail}</span>
        </div>
        <div className="flex gap-3 mt-4 w-full justify-center">
          <a href="/logout" className="rounded-md px-5 py-2 bg-red-600 hover:bg-red-700 text-white font-medium shadow">
            Logout
          </a>
          <a href="/" className="rounded-md px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium shadow">
            Shop
          </a>
        </div>
      </div>
    </div>
  );
}
