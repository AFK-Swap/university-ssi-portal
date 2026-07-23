"use client";
import { useEffect, useState } from "react";
import { getCredential } from "../../lib/session";
import LogoutButton from "../../components/LogoutButton";

export default function Profile() {
    const [credential, setCredential] = useState(null);

    useEffect(() => {
        setCredential(getCredential());
    }, []);

    const fieldClass =
        "w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-slate-200";

    return (
        <div className="min-h-screen bg-slate-950 px-8 lg:px-32 py-16">
            <div className="max-w-3xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative p-10">
                <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between mb-10">
                    <p className="text-indigo-400 font-semibold tracking-wide uppercase text-sm">
                        Profile
                    </p>
                    <LogoutButton />
                </div>

                <h1 className="relative z-10 text-3xl font-bold text-white mb-8">
                    Verified Credential Details
                </h1>

                <div className="relative z-10 flex flex-col gap-5">
                    <div>
                        <label className="text-sm font-semibold text-slate-200 mb-2 block">Name</label>
                        <div className={fieldClass}>{credential?.name || "—"}</div>
                    </div>
                    <div>
                        <label className="text-sm font-semibold text-slate-200 mb-2 block">Student ID</label>
                        <div className={fieldClass}>{credential?.studentId || "—"}</div>
                    </div>
                    <div>
                        <label className="text-sm font-semibold text-slate-200 mb-2 block">Department</label>
                        <div className={fieldClass}>{credential?.department || "—"}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}