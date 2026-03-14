"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ArchiveButton({ customerId }: { customerId: number }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);

  async function archive() {
    setLoading(true);
    await fetch(`/api/customers/${customerId}`, { method: "DELETE" });
    router.push("/");
    router.refresh();
  }

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Archive this customer?</span>
        <button
          onClick={archive}
          disabled={loading}
          className="text-sm font-medium px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-60 transition-colors"
        >
          {loading ? "..." : "Yes, archive"}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="text-sm px-3 py-2 border border-gray-300 rounded-lg hover:border-gray-400 text-gray-600 transition-colors"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-sm px-4 py-2 border border-gray-300 rounded-lg hover:border-red-300 text-gray-600 hover:text-red-600 transition-colors"
    >
      Archive
    </button>
  );
}
