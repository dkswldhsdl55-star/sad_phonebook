"use client";

import { useEffect, useState } from "react";
import type { PhonebookEntry } from "@/lib/supabase";

export default function Home() {
  const [entries, setEntries] = useState<PhonebookEntry[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchEntries() {
    const res = await fetch("/api/phonebook");
    const data = await res.json();
    setEntries(data);
  }

  useEffect(() => {
    fetchEntries();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await fetch("/api/phonebook", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error);
      return;
    }

    setName("");
    setPhone("");
    fetchEntries();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/phonebook/${id}`, { method: "DELETE" });
    fetchEntries();
  }

  function formatDate(iso: string) {
    return new Date(iso).toLocaleString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-8">전화번호부</h1>

      {/* 입력 폼 */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8"
      >
        <h2 className="text-base font-semibold text-gray-700 mb-4">
          새 연락처 추가
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="전화번호 (예: 010-1234-5678)"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/[^\d\-]/g, ""))
            }
            required
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
          >
            {loading ? "등록 중..." : "등록"}
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
      </form>

      {/* 목록 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        {entries.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-12">
            등록된 연락처가 없습니다.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="flex items-center justify-between px-6 py-4"
              >
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    {entry.name}
                  </p>
                  <p className="text-sm text-gray-500">{entry.phone}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {formatDate(entry.created_at)}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(entry.id)}
                  className="text-xs text-red-500 hover:text-red-700 border border-red-200 hover:border-red-400 px-3 py-1 rounded-md transition-colors"
                >
                  삭제
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
