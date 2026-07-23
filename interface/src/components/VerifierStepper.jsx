"use client";
import React from "react";
import EstablishConenction from "./EstablishConenction";
import ShareProof from "./ShareProof";

export function VerifierStepper() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [connectionId, setConnectionId] = React.useState("");

  return (
    <div className="w-full min-h-screen bg-slate-950 px-8 lg:px-32 py-16">
      {activeStep === 0 ? (
        <EstablishConenction
          isVerifier={true}
          setActiveStep={setActiveStep}
          setConnectionId={setConnectionId}
        />
      ) : (
        <ShareProof
          isVerifier={true}
          setActiveStep={setActiveStep}
          connectionId={connectionId}
        />
      )}
    </div>
  );
}