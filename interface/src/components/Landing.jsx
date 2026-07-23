"use client";
import React from "react";
import { Button, Typography } from "@material-tailwind/react";
import Lottie from "lottie-react";
import getStarted from "../../public/get-started.json";
import Link from "next/link";

export default function Landing({ onSignUp }) {
    return (
        <div className="min-h-[85vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl overflow-hidden relative">
            {/* subtle glow accents */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-5xl w-full mx-auto px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="w-full max-w-md mx-auto">
                    <Lottie animationData={getStarted} loop autoplay className="w-full h-72" />
                </div>

                <div className="text-center lg:text-left">
                    <p className="text-indigo-400 font-semibold tracking-wide uppercase text-sm mb-3">
                        SSI Trust Triangle
                    </p>
                    <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                        BRAC University,{" "}
                        <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                            Student Log In Portal
                        </span>
                    </h1>
                    <p className="text-slate-300 mb-8 text-base leading-relaxed">
                        Experience the next generation of campus authentication with Self-Sovereign Identity. Store your verified Student ID securely in your Bifold wallet and sign in without passwords while preserving your privacy.
                    </p>

                    <a
                        href="https://play.google.com/store/search?q=BC%20wallet&c=apps"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mb-8"
                    >
                        <Button
                            variant="outlined"
                            className="flex items-center gap-2 text-white border-slate-500 hover:bg-slate-800"
                        >
                            Download SSI Wallet
                            <img src="/download.svg" alt="" width="18" height="18" />
                        </Button>
                    </a>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Link href="/verifier" className="w-full sm:w-auto">
                            <Button className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 font-semibold px-8 py-3 rounded-xl normal-case text-base">
                                Log In
                            </Button>
                        </Link>
                        <Button
                            onClick={onSignUp}
                            className="w-full sm:w-auto bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 font-semibold px-8 py-3 rounded-xl normal-case text-base"
                        >
                            Sign Up
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}