function Button({
    children,
    type = "button",
    bgColor = 'bg-terracotta hover:bg-terracotta-dark',
    textColor = 'text-white',
    className = "",
    ...props
}) {
    return (
        <button
            type={type}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium tracking-wider uppercase transition-colors duration-200 cursor-pointer ${bgColor} ${textColor} ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button
