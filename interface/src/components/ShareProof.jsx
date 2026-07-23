"use client";
import React, { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import shareProof from "../../public/share-credential.json";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createSession } from "../lib/session";

const ShareProof = ({ isVerifier, setActiveStep, connectionId }) => {
  const [department, setDepartment] = useState("");
  const [studentId, setStudentId] = useState("");
  const [studentName, setStudentName] = useState("");
  const router = useRouter();

  const requestSentRef = useRef(false);

  const proofRequestHandler = async () => {
    console.log("proofRequestHandler");
    if (requestSentRef.current) return; // Prevent duplicate calls in development mode
    requestSentRef.current = true;
    try {
      const proofResp = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/send-proof-request`,
        { proofRequestlabel: "IT Certificate", connectionId, version: "1.0" }
      );
      console.log("Proof response: ", JSON.stringify(proofResp));
      await proofStatusCheck(proofResp.data.id ?? proofResp.data.pres_ex_id);
    } catch (error) {
      console.log(error);
    }
  };

  const proofStatusCheck = async (proofRecordId) => {
    let timeoutId = null;
    console.log('---->>> ProofRecordId: ', proofRecordId);
    const intervalId = setInterval(async () => {
      try {
        if (proofRecordId) {
          const proofData = await axios.get(
            `${process.env.NEXT_PUBLIC_API_URL}/proof-data/${proofRecordId}`
          );
          console.log('------>>> Proof data: ', JSON.stringify(proofData));

          const presentation = proofData.data.presentation?.anoncreds ?? proofData.data.by_format?.pres?.indy ?? undefined;

          console.log('presentation data: ', JSON.stringify(presentation));

          if (presentation) {
            const revealedValues =
              presentation.requested_proof.revealed_attr_groups.name.values;

            console.log("revealed attributes", presentation, revealedValues);

            setDepartment(revealedValues.department.raw);

            // NOTE: verify these keys match your updated proof request /
            // credential definition attribute names exactly.
            setStudentId(revealedValues.studentId?.raw ?? "");
            setStudentName(revealedValues.name?.raw ?? "");

            clearInterval(intervalId);
            clearTimeout(timeoutId);
          }
        }
      } catch (error) {
        console.log('Error: ', error);
        clearInterval(intervalId);
        clearTimeout(timeoutId);
      }
    }, 2000);

    timeoutId = setTimeout(() => {
      clearInterval(intervalId);
    }, 300000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  };

  useEffect(() => {
    proofRequestHandler();
  });

  const fieldClass =
    "w-full bg-slate-900/60 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-500";

  const bothReady = department.length > 0 && studentId.length > 0;

  const handleEnterDashboard = () => {
    createSession({
      name: studentName,
      department,
      studentId,
    });
    router.push("/dashboard");
  };

  return (
    <div className="max-w-5xl mx-auto mt-16 rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-0">
        <div className="lg:col-span-2 flex items-center justify-center p-10 bg-slate-950/40">
          <Lottie
            animationData={shareProof}
            loop
            autoplay
            className="w-full h-64"
          />
        </div>

        <div className="lg:col-span-3 p-10">
          <p className="text-indigo-400 font-semibold tracking-wide uppercase text-sm mb-3">
            You are connected with a {isVerifier ? "verifier" : "issuer"}
          </p>
          <h2 className="text-3xl font-bold text-white mb-4">
            Share Proof of the Credential
          </h2>
          <p className="text-slate-300 mb-8 leading-relaxed">
            The {isVerifier ? "verifier" : "issuer"} has sent you a proof
            request to your Bifold wallet. Please share proof of the
            certificate.
          </p>

          <div className="flex flex-col gap-5 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <label className="text-sm font-semibold text-slate-200">
                  Department
                </label>
                {department.length === 0 && (
                  <Image src="/icons-loading.gif" alt="loading" width={16} height={16} />
                )}
              </div>
              <div className={fieldClass}>
                {department || "Waiting for shared attribute..."}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-2">
                <label className="text-sm font-semibold text-slate-200">
                  Student ID
                </label>
                {studentId.length === 0 && (
                  <Image src="/icons-loading.gif" alt="loading" width={16} height={16} />
                )}
              </div>
              <div className={fieldClass}>
                {studentId || "Waiting for shared attribute..."}
              </div>
            </div>
          </div>

          <button
            onClick={handleEnterDashboard}
            disabled={!bothReady}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold px-6 py-3 rounded-xl transition-all"
          >
            Enter Dashboard
            <img src="/right.svg" alt="" width="18" height="18" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareProof;