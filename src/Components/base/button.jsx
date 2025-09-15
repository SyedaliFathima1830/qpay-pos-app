import React from "react";
import clsx from "clsx";

export default function Button({ children, className = "", variant = "primary",icon, ...props }) {
  const baseStyles = "mt-3 px-2 py-2 font-semibold rounded-lg transition-colors duration-200";

  const variants = {
    primary: "bg-[#42794A] text-white hover:bg-green-800",
    secondary: "bg-white text-[#42794A] border border-green-700 hover:bg-gray-100",
    outline: "bg-gray-100 p-5 w-[135px] text-[#252525] border border-[#EEEEEE] "
  };

  return (
    <button
      className={clsx(baseStyles, variants[variant], className)}
      {...props}
    >
        <div className="flex items-center justify-center space-x-2">
        {icon && <span>{icon}</span>}
        <span>{children}</span>
      </div>
    </button>
  );
}
