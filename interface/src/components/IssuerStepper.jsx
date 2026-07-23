"use client";
import React from "react";
import EstablishConenction from "./EstablishConenction";
import Congrats from "./Congrats";
import ShareProof from "./ShareProof";
import Failure from "./Failure";
import AcceptCredential from "./AcceptCredential";
import Landing from "./Landing";
import ProgressBar from "./ProgressBar";

export function IssuerStepper() {
  const [activeStep, setActiveStep] = React.useState(-1); // -1 = landing page
  const [connectionId, setConnectionId] = React.useState("");

  return (
    <div className="w-full px-4 lg:px-32 py-8">
      {activeStep === -1 ? (
        <Landing onSignUp={() => setActiveStep(1)} />
      ) : (
        <>
          <ProgressBar total={4} current={activeStep - 1} />
          {activeStep === 1 ? (
            <EstablishConenction
              isVerifier={false}
              setActiveStep={setActiveStep}
              setConnectionId={setConnectionId}
            />
          ) : activeStep === 2 ? (
            <AcceptCredential
              setActiveStep={setActiveStep}
              connectionId={connectionId}
            />
          ) : activeStep === 3 ? (
            <ShareProof
              isVerifier={false}
              setActiveStep={setActiveStep}
              connectionId={connectionId}
            />
          ) : activeStep === 4 ? (
            <Congrats />
          ) : (
            <Failure />
          )}
        </>
      )}
    </div>
  );
}