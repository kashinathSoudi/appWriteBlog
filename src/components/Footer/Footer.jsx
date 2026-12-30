import { Link } from "react-router-dom"
import Logo from '../Logo'

function Footer() {
    return (
        <footer className="relative overflow-hidden py-12 bg-parchment border-t border-border-warm mt-16">
            <div className="relative z-10 mx-auto max-w-7xl px-4">
                <div className="-m-6 flex flex-wrap">
                    <div className="w-full p-6 md:w-1/2 lg:w-5/12">
                        <div className="flex h-full flex-col justify-between gap-4">
                            <div>
                                <div className="mb-3 inline-flex items-center">
                                    <Logo />
                                </div>
                                <p className="text-sm text-body max-w-xs leading-relaxed">
                                    An editorial space for thoughtful essays, quiet reflections, and stories worth keeping.
                                </p>
                            </div>
                            <p className="text-xs text-muted tracking-wide">
                                &copy; {new Date().getFullYear()} 11 Mega Blog. All rights reserved.
                            </p>
                        </div>
                    </div>
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <div className="h-full">
                            <h3 className="font-sans tracking-[0.16em] mb-5 text-xs font-semibold uppercase text-muted">
                                Company
                            </h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Features
                                    </Link>
                                </li>
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Pricing
                                    </Link>
                                </li>
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Affiliate Program
                                    </Link>
                                </li>
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Press Kit
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full p-6 md:w-1/2 lg:w-2/12">
                        <div className="h-full">
                            <h3 className="font-sans tracking-[0.16em] mb-5 text-xs font-semibold uppercase text-muted">
                                Support
                            </h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Account
                                    </Link>
                                </li>
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Help
                                    </Link>
                                </li>
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Contact Us
                                    </Link>
                                </li>
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Customer Support
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="w-full p-6 md:w-1/2 lg:w-3/12">
                        <div className="h-full">
                            <h3 className="font-sans tracking-[0.16em] mb-5 text-xs font-semibold uppercase text-muted">
                                Legals
                            </h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Terms &amp; Conditions
                                    </Link>
                                </li>
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link className="text-sm font-medium text-ink hover:text-terracotta transition-colors" to="/">
                                        Licensing
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
