"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCredential } from "../../lib/session";
import LogoutButton from "../../components/LogoutButton";

export default function Dashboard() {
  const [credential, setCredential] = useState(null);

  useEffect(() => {
    setCredential(getCredential());
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 px-8 lg:px-32 py-16">
      <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative p-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between mb-10">
          <p className="text-indigo-400 font-semibold tracking-wide uppercase text-sm">
            Dashboard
          </p>
          <LogoutButton />
        </div>

        <h1 className="relative z-10 text-4xl font-bold text-white mb-4">
          Welcome{credential?.department ? `, ${credential.department} student` : ""}
        </h1>
        <p className="relative z-10 text-slate-300 leading-relaxed mb-8">
          Your identity has been successfully verified using your Self-Sovereign Identity credential. Welcome to your secure student dashboard.
        </p>

        <div className="relative z-10 flex gap-4">
          <Link
            href="/profile"
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all"
          >
            View Profile
          </Link>
        </div>
      </div>
    </div>
  );
}