import React, { useId } from 'react'

function SelectBtn({
    options,
    label,
    className = '',
    ...props
}, ref) {
    const id = useId()
    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="inline-block mb-1.5 pl-0.5 text-xs font-medium uppercase tracking-[0.12em] text-muted"
                >
                    {label}
                </label>
            )}
            <select
                {...props}
                id={id}
                className={`px-3.5 py-2.5 rounded-lg bg-surface text-ink outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta duration-200 border border-border-warm w-full ${className}`}
                ref={ref}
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

export default React.forwardRef(SelectBtn)
