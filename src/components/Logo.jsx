function Logo({ width = 'auto' }) {
    return (
        <span
            className="inline-flex items-center gap-2.5 whitespace-nowrap text-ink"
            style={{ width }}
            aria-label="11 Mega Blog"
        >
            <svg
                className="size-8 shrink-0"
                viewBox="0 0 36 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <path
                    d="M18 30C18 30 9 23.5 9 14.5C9 9.5 13 6 18 6C23 6 27 9.5 27 14.5C27 23.5 18 30 18 30Z"
                    fill="#5C6E58"
                    fillOpacity="0.16"
                    stroke="#5C6E58"
                    strokeWidth="1.5"
                />
                <path
                    d="M18 29V11"
                    stroke="#C46D4E"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                />
                <path
                    d="M18 19L13.5 15.5M18 15.5L22.5 12.5M18 22.5L22 19.5"
                    stroke="#C46D4E"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                />
            </svg>
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-ink uppercase">
                11 Mega Blog
            </span>
        </span>
    )
}

export default Logo
