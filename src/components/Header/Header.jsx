import { Container, Logo, LogoutBtn } from '../index'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
    const authStatus = useSelector((state) => state.auth.status)

    const NavItems = [
        {
            name: "Home",
            path: "/",
            active: true,
        },
        {
            name: "All Posts",
            path: "/all-posts",
            active: authStatus,
        },
        {
            name: "Login",
            path: "/login",
            active: !authStatus,
        },
        {
            name: "Signup",
            path: "/signup",
            active: !authStatus,
            isCta: true,
        },
        {
            name: "Add Post",
            path: "/add-post",
            active: authStatus,
            isCta: true,
        },
    ]

    return (
        <header className="bg-cream">
            {/* Top Terracotta Announcement Bar */}
            <div className="bg-terracotta text-cream text-[11px] uppercase tracking-[0.18em] py-1.5 px-4">
                <Container>
                    <div className="flex items-center justify-between gap-4">
                        <span className="hidden sm:inline opacity-90">Journal of Stories &amp; Ideas</span>
                        <span className="mx-auto sm:mx-0 font-medium">Read &bull; Write &bull; Reflect</span>
                        <span className="hidden sm:inline opacity-90">Autumn Edition</span>
                    </div>
                </Container>
            </div>

            {/* Main Navigation */}
            <div className="py-5">
                <Container>
                    <nav className="flex flex-wrap items-center justify-between gap-4">
                        <Link to="/" className="hover:opacity-90 transition-opacity">
                            <Logo />
                        </Link>
                        <ul className="flex flex-wrap items-center gap-1 sm:gap-2">
                            {NavItems.map((item) =>
                                item.active ? (
                                    <li key={item.name}>
                                        <Link
                                            to={item.path}
                                            className={
                                                item.isCta
                                                    ? 'inline-block px-4 py-2 rounded-lg bg-terracotta text-white text-xs font-medium uppercase tracking-[0.14em] hover:bg-terracotta-dark transition-colors duration-200'
                                                    : 'inline-block px-3.5 py-2 rounded-lg text-ink text-xs font-medium uppercase tracking-[0.14em] hover:text-terracotta transition-colors duration-200'
                                            }
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                ) : null
                            )}
                            {authStatus && (
                                <li>
                                    <LogoutBtn />
                                </li>
                            )}
                        </ul>
                    </nav>
                </Container>
            </div>

            {/* Editorial Double Rule Divider */}
            <Container>
                <div className="double-rule w-full" aria-hidden="true" />
            </Container>
        </header>
    )
}

export default Header
