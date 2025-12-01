"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleLogin(e) {
    e.preventDefault();

    setError("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: email, // สามารถเป็น email หรือ username ก็ได้
          password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.success) {
        setError(data?.error || "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
        return;
      }

      // เข้าสู่ระบบสำเร็จ -> เก็บ user ไว้ใน localStorage สำหรับหน้าโปรไฟล์
      if (typeof window !== "undefined" && data.user) {
        window.localStorage.setItem("user", JSON.stringify(data.user));
      }

      router.push("/profile");
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      setError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    }
  }

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center px-2">
      <div className="w-full max-w-sm bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl p-8 mt-14 border border-gray-100 dark:border-gray-800">
        <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400 flex items-center gap-2">
          <span className="text-[1.7rem]">🔐</span>
          เข้าสู่ระบบ
        </h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-4 mt-2">
          <label className="text-[16px] font-light">Email หรือ Username
            <input
              className="rounded-md mt-1 p-2 w-full border focus:ring-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-[#232326] text-black dark:text-white"
              autoFocus
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              type="text"
            />
          </label>
          <label className="text-[16px] font-light">Password
            <input
              className="rounded-md mt-1 p-2 w-full border focus:ring-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-[#232326] text-black dark:text-white"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              type="password"
            />
          </label>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          <button type="submit" className="mt-2 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg w-full transition">Login</button>
        </form>
        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-700 dark:text-gray-300">ยังไม่มีบัญชี?</span>
          <a href="/register" className="text-blue-600 hover:underline font-semibold text-sm">สมัครสมาชิก</a>
        </div>
      </div>
    </div>
  );
}
