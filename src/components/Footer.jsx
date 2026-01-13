import React from "react";

const Footer = () => {
  return (
    <footer className="p-6 bg-slate-900 text-center text-slate-400 text-sm">
      <p>
        &copy; {new Date().getFullYear()} sahendra.Dev Portfolio. All rights
        reserved.
      </p>
    </footer>
  );
};

export default Footer;
