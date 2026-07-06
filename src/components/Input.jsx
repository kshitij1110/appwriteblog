import React, { useId } from "react"
const Input = React.forwardRef(function Input(
    { label, type = 'text', className = '', ...props }, ref
) {

    const id = useId()
    return (
        <div className=" w-full">
            {label && (
                <label
                    className="block text-sm font-semibold text-slate-350 mb-1.5"
                    htmlFor={id}>
                    {label}
                </label>
            )}
            <input
                type={type}
                className={`px-4 py-2.5 rounded-xl bg-slate-900/60 text-slate-100 placeholder-slate-500 border border-slate-850 focus:border-violet-550/80 focus:ring-1 focus:ring-violet-550/80 outline-none transition-all duration-300 w-full ${className}`}
                ref={ref}
                {...props}
                id={id}
            />
        </div>
    )
})
export default Input