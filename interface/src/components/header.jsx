"use client";
import React from "react";
import { Navbar, Typography } from "@material-tailwind/react";
import { usePathname } from "next/navigation";

export function Header() {
  return null;
  // const [openNav, setOpenNav] = React.useState(false);
  // const pathName = usePathname();

  // let agentType;
  // if (pathName == "/") agentType = "issuer";
  // else if (pathName == "/verifier") agentType = "verifier";

  // React.useEffect(() => {
  //   window.addEventListener(
  //     "resize",
  //     () => window.innerWidth >= 960 && setOpenNav(false)
  //   );
  // }, []);

  // if (pathName === "/") return null; // Landing page has its own nav/branding

  // return (
  //   <div className="w-full">
  //     <Navbar className="fixed top-0 left-0 right-0 z-50 h-max max-w-full rounded-none px-4 py-2 lg:px-8 lg:py-4 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
  //       <div className="flex items-center justify-between">
  //         <Typography
  //           as="a"
  //           href="/"
  //           className="mr-4 cursor-pointer py-1.5 font-bold text-[22px] bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent"
  //         >
  //           SSI Trust Triangle
  //         </Typography>
  //         {agentType == "issuer" && (
  //           <Typography
  //             as="a"
  //             href="/verifier"
  //             className="mr-4 cursor-pointer py-2 font-semibold text-[15px] rounded-xl px-5 text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all"
  //           >
  //             Use Verifier
  //           </Typography>
  //         )}
  //         {agentType == "verifier" && (
  //           <Typography
  //             as="a"
  //             href="/"
  //             className="mr-4 cursor-pointer py-2 font-semibold text-[15px] rounded-xl px-5 text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all"
  //           >
  //             Use Issuer
  //           </Typography>
  //         )}
  //       </div>
  //     </Navbar>
  //     <div className="h-[64px] lg:h-[80px]" />
  //   </div>
  // );
}