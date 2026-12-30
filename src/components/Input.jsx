import React, { useId } from 'react'

const Input = React.forwardRef(function Input({
    label, type = 'text', className = '', ...props
}, ref) {
    const id = useId()
    return (
        <div className="w-full">
            {label && (
                <label
                    className="inline-block mb-1.5 pl-0.5 text-xs font-medium uppercase tracking-[0.12em] text-muted"
                    htmlFor={id}
                >
                    {label}
                </label>
            )}
            <input
                type={type}
                className={`px-3.5 py-2.5 rounded-lg bg-surface text-ink placeholder:text-muted/60 outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta duration-200 border border-border-warm w-full ${className}`}
                ref={ref}
                {...props}
                id={id}
            />
        </div>
    )
})

export default Input
