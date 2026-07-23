import React, { useState } from "react";
import Lottie from "lottie-react";
import acceptCred from "../../public/accept-cred.json";
import axios from "axios";

function AcceptCredential({ setActiveStep, connectionId }) {
  const [form, setForm] = useState({ name: "", studentId: "", email: "", department: "" });
  const [issued, setIssued] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const isValid =
    form.name.trim() && form.studentId.trim() && form.email.trim() && form.department.trim();

  const issueCredential = async () => {
    if (!isValid) {
      setError("All fields are required.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/issue-credential`,
        { connectionId, name: form.name, studentId: form.studentId, email: form.email, department: form.department }
      );
      console.log(response);
      setIssued(true);
    } catch (error) {
      console.log("Error issuing credential:", error.message);
      setError("Failed to issue credential. Please check details and try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full bg-slate-900/60 border border-slate-700 focus:border-indigo-500 outline-none rounded-xl px-4 py-3 text-black placeholder-slate-500 transition-colors";

  return (
    <div className="max-w-5xl mx-auto mt-16 rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-0">
        <div className="lg:col-span-2 flex items-center justify-center p-10 bg-slate-950/40">
          <Lottie animationData={acceptCred} loop autoplay className="w-full h-64" />
        </div>

        <div className="lg:col-span-3 p-10">
          <p className="text-indigo-400 font-semibold tracking-wide uppercase text-sm mb-3">
            You are connected with an issuer
          </p>
          <h2 className="text-3xl font-bold text-white mb-6">
            {issued ? "Credential Sent to Your Wallet" : "Enter Your Details"}
          </h2>

          {!issued ? (
            <div className="flex flex-col gap-4">
              <input className={inputClass} style={{ color: "#000000" }} placeholder="Full Name" name="name" value={form.name} onChange={handleChange} />
              <input className={inputClass} style={{ color: "#000000" }} placeholder="Student ID" name="studentId" value={form.studentId} onChange={handleChange} />
              <input className={inputClass} style={{ color: "#000000" }} placeholder="Department" name="department" value={form.department} onChange={handleChange} />
              <input className={inputClass} style={{ color: "#000000" }} placeholder="Email" name="email" type="email" value={form.email} onChange={handleChange} />
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button
                onClick={issueCredential}
                disabled={loading}
                className="mt-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
              >
                {loading ? "Sending..." : "Send Credential to Wallet"}
              </button>
            </div>
          ) : (
            <>
              <p className="text-slate-300 mb-8 leading-relaxed">
                The issuer has sent a credential to your SSI wallet based on
                the details you provided. Please open your wallet and accept it.
              </p>
              <button
                onClick={() => window.location.href = "/"}
                className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all"
              >
                Back to Home
                <img src="/right.svg" alt="" width="18" height="18" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default AcceptCredential;