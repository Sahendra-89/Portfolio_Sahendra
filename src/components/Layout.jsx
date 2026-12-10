import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-[#030712] dark:text-white relative transition-colors duration-300">
      {/* Subtle Ambient Background Effects */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-45 dark:opacity-80" />
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-[#2563EB]/[0.05] dark:bg-[#2563EB]/14 blur-[130px]" />
        <div className="absolute top-[35%] -right-32 w-[480px] h-[480px] rounded-full bg-[#2563EB]/[0.04] dark:bg-[#7C3AED]/14 blur-[140px]" />
        <div className="absolute -bottom-40 left-[25%] w-[520px] h-[520px] rounded-full bg-[#06B6D4]/[0.04] dark:bg-[#7C3AED]/10 blur-[140px]" />
      </div>

      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
