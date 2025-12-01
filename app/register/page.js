"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  async function handleRegister(e) {
    e.preventDefault();

    // ตรวจสอบรหัสผ่านตรงกันก่อน
    if (password !== confirm) {
      setError("รหัสผ่านไม่ตรงกัน");
      return;
    }

    setError("");
    setSuccess(false);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          username,
          password,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.success) {
        setError(data?.error || "สมัครสมาชิกไม่สำเร็จ");
        return;
      }

      setSuccess(true);
      // สมัครสำเร็จแล้ว redirect ไปหน้า login
      setTimeout(() => router.push("/login"), 1800);
    } catch (err) {
      console.error("REGISTER ERROR:", err);
      setError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    }
  }

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center px-2">
      <div className="w-full max-w-sm bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-xl p-8 mt-14 border border-gray-100 dark:border-gray-800">
        <h2 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400 flex items-center gap-2">
          <span className="text-[1.7rem]">📝</span>
          สมัครสมาชิก
        </h2>
        {success ? (
          <div className="text-green-600 text-center my-8">
            สมัครสมาชิกสำเร็จ!<br/>
            <a href="/login" className="underline text-blue-700 mt-2 inline-block">เข้าสู่ระบบ</a>
          </div>
        ) : (
          <form onSubmit={handleRegister} className="flex flex-col gap-3 mt-2">
            <label className="text-[15px] font-light">Email
              <input
                className="rounded-md mt-1 p-2 w-full border focus:ring-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-[#232326] text-black dark:text-white"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
            <label className="text-[15px] font-light">Username
              <input
                className="rounded-md mt-1 p-2 w-full border focus:ring-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-[#232326] text-black dark:text-white"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="ชื่อผู้ใช้"
                required
                type="text"
              />
            </label>
            <label className="text-[15px] font-light">Password
              <input
                className="rounded-md mt-1 p-2 w-full border focus:ring-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-[#232326] text-black dark:text-white"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                type="password"
              />
            </label>
            <label className="text-[15px] font-light">Confirm Password
              <input
                className="rounded-md mt-1 p-2 w-full border focus:ring-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-[#232326] text-black dark:text-white"
                value={confirm}
                onChange={e => setConfirm(e.target.value)}
                placeholder="ยืนยันรหัสผ่านอีกครั้ง"
                required
                type="password"
              />
            </label>
            {error && <div className="text-red-500 text-center text-sm">{error}</div>}
            <button type="submit" className="mt-2 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg w-full transition">สมัครสมาชิก</button>
          </form>
        )}
        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-700 dark:text-gray-300">มีบัญชีแล้ว?</span>
          <a href="/login" className="text-blue-600 hover:underline font-semibold text-sm">เข้าสู่ระบบ</a>
        </div>
      </div>
    </div>
  );
}
