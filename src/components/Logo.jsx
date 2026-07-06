
import React from 'react'

function Logo({ width = "auto" }) {
    return (
        <div className="flex items-center gap-2.5 select-none shrink-0" style={{ width: width === "100%" ? "100%" : "auto" }}>
            <svg
                width="34"
                height="34"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0 drop-shadow-[0_0_10px_rgba(139,92,246,0.35)] rounded-xl"
            >
                <rect width="32" height="32" rx="10" fill="url(#logo_grad)" />
                <path
                    d="M9 10H23V12H9V10ZM9 15H23V17H9V15ZM9 20H17V22H9V20Z"
                    fill="white"
                    stroke="white"
                    strokeWidth="0.5"
                />
                <defs>
                    <linearGradient
                        id="logo_grad"
                        x1="0"
                        y1="0"
                        x2="32"
                        y2="32"
                        gradientUnits="userSpaceOnUse"
                    >
                        <stop stopColor="#8B5CF6" />
                        <stop offset="1" stopColor="#D946EF" />
                    </linearGradient>
                </defs>
            </svg>
            <span className="text-xl font-black tracking-tight text-white">
                Mega<span className="text-violet-400">Blog</span>
            </span>
        </div>
    )
}

export default Logo