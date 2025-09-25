import React from "react";

const Footer = () => (
  <footer className="bg-gray-900 text-gray-300 py-4 px-8 mt-12 text-center shadow-inner">
    <div>
      &copy; {new Date().getFullYear()} Agri Intelligence Dashboard. All rights
      reserved.
    </div>
    <div className="mt-2 text-sm">
      <a href="#" className="hover:text-white transition">
        Privacy Policy
      </a>{" "}
      |{" "}
      <a href="#" className="hover:text-white transition">
        Terms of Service
      </a>
    </div>
  </footer>
);

export default Footer;
