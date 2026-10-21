function Logo({width = '100px'}) {
    return (
        <span
            className="inline-flex items-center gap-2 whitespace-nowrap font-bold text-gray-900"
            style={{ width }}
            aria-label="11 Mega Blog"
        >
            <span className="grid size-9 place-items-center rounded-lg bg-blue-600 text-lg text-white" aria-hidden="true">
                M
            </span>
            <span>11 Mega Blog</span>
        </span>
    )
}

export default Logo
