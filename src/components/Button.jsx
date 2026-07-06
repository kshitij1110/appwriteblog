import React from "react";
function Button({
    children,
    type = "button",
    bgColor = "bg-violet-600 hover:bg-violet-500 active:scale-[0.98] transition-all duration-300 hover:shadow-[0_0_15px_rgba(139,92,246,0.25)] cursor-pointer",
    textColor = "text-white",
    className = "",
    ...props
}) {
    return (
        <button type={type} className={`px-5 py-2.5 rounded-xl font-medium ${bgColor} ${textColor} ${className}`} {...props}>
            {children}
        </button>
    );
}

export default Button;