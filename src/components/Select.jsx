import React, { useId } from "react"

function Select({ options, label, className = "", ...props }, ref) {
    const id = useId();
    return (
        <div className="w-full">
            {label && (
                <label htmlFor={id} className="block text-sm font-semibold text-slate-355 mb-1.5">{label}</label>
            )}
            <select
                {...props}
                id={id}
                ref={ref}
                className={`${className} px-4 py-2.5 rounded-xl bg-slate-900/60 text-slate-100 border border-slate-850 focus:border-violet-550/80 focus:ring-1 focus:ring-violet-550/80 outline-none transition-all duration-300 w-full`}
            >
                {options?.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </div>
    )
}

export default React.forwardRef(Select)