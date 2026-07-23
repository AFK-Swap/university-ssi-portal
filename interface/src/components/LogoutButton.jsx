"use client";
import { useRouter } from "next/navigation";
import { endSession } from "@/lib/session";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = () => {
    endSession();
    window.location.href = "/"; // full reload clears IssuerStepper/VerifierStepper state too
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-all"
    >
      Log Out
    </button>
  );
}