"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export default function SearchInput({ initialValue = "" }) {
  const router = useRouter();
  const [value, setValue] = useState(initialValue);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e) => {
    e.preventDefault();
    startTransition(() => {
      router.push(`/search?q=${encodeURIComponent(value.trim())}`);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search by title or author…"
        className="flex-1 px-4 py-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-white"
        autoFocus
      />
      <button
        type="submit"
        disabled={isPending}
        className="px-5 py-3 bg-amber-500 text-white rounded-xl text-sm font-medium hover:bg-amber-600 transition-colors disabled:opacity-60"
      >
        {isPending ? "…" : "Search"}
      </button>
    </form>
  );
}