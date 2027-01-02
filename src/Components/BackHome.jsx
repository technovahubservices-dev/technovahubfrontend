import React from "react";

const BackHome = () => {
  return (
    <div className="w-full bg-white p-3">
      <a
        href="https://technovahub.in/"
        className="inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-gradient-to-r from-white to-gray-50 px-3.5 py-2 text-xs font-semibold text-gray-800 shadow-[0_10px_30px_rgba(15,23,42,0.22)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(15,23,42,0.28)]"
      >
        <span aria-hidden="true">&larr;</span>
        <span>Back Home</span>
      </a>
    </div>
  );
};

export default BackHome;